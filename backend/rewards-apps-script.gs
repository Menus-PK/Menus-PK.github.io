/**
 * MENUS-PK  REWARD SIGN-UP  (Google Apps Script, free)
 * ------------------------------------------------------------------
 * One Google Sheet per restaurant (each restaurant's data stays separate).
 * Paste this whole file into Extensions > Apps Script of that sheet,
 * run "setup" once, then Deploy > New deployment > Web app.
 * Full click-by-click steps: backend/SETUP.md
 */

var SHEET_NAME = "Customers";
var VALID_DAYS = 30;              // how long a reward code stays valid

// OWNER PIN: the secret the restaurant owner types on the "Reminders" page.
// Type your own PIN between the quote marks (at least 6 letters/numbers), e.g. "lahore786".
var OWNER_PIN = "";

// Kept short on purpose so restaurant owners can read it at a glance.
// Later steps add their own columns to the right when they need them.
var HEADERS = ["Date", "Name", "WhatsApp", "Email", "Birthday", "Reward Code", "Valid Until", "Status",
               // step 4 (reminders): filled in automatically
               "Visits", "Last Visit", "Birthday Wish Sent", "Come-Back Msg Sent"];
var COL = {}; HEADERS.forEach(function (h, i) { COL[h] = i; });
var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

/** Run this once from the editor: creates the tab and headings. */
function setup() {
  var sh = getSheet_();
  SpreadsheetApp.getActive().toast("Customers sheet is ready.");
  return sh.getName();
}

function getSheet_() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  var first = sh.getLastRow() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].join("|") : "";
  // Empty tab, or only old headings with no customers yet: (re)write the headings
  if (sh.getLastRow() <= 1 && first !== HEADERS.join("|")) {
    sh.clear();
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
      .setFontWeight("bold").setBackground("#ede9fe");
    sh.setFrozenRows(1);
    if (sh.getMaxColumns() > HEADERS.length) sh.deleteColumns(HEADERS.length + 1, sh.getMaxColumns() - HEADERS.length);
    var rows = sh.getMaxRows();
    // keep phone numbers and codes as plain text (no "9.23E+11")
    sh.getRange(1, COL["WhatsApp"] + 1, rows, 1).setNumberFormat("@");
    sh.getRange(1, COL["Birthday"] + 1, rows, 1).setNumberFormat("@");
    sh.getRange(1, COL["Reward Code"] + 1, rows, 1).setNumberFormat("@");
    sh.getRange(2, COL["Date"] + 1, rows - 1, 1).setNumberFormat("d mmm yyyy, h:mm am/pm");
    sh.getRange(2, COL["Valid Until"] + 1, rows - 1, 1).setNumberFormat("d mmm yyyy");
    sh.setColumnWidths(1, HEADERS.length, 140);
  }
  addMissingColumns_(sh);
  return sh;
}

// Older sheets: add the newer headings (Visits, Last Visit, ...) to the right. Existing data is not touched.
function addMissingColumns_(sh) {
  var have = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0];
  for (var i = 0; i < HEADERS.length; i++) {
    if (have[i] === HEADERS[i]) continue;
    if (have[i]) return;                 // unexpected heading here: leave the sheet alone
    if (sh.getMaxColumns() < i + 1) sh.insertColumnsAfter(sh.getMaxColumns(), i + 1 - sh.getMaxColumns());
    sh.getRange(1, i + 1).setValue(HEADERS[i]).setFontWeight("bold").setBackground("#ede9fe");
    if (HEADERS[i] !== "Visits") sh.getRange(2, i + 1, sh.getMaxRows() - 1, 1).setNumberFormat("d mmm yyyy");
    sh.setColumnWidth(i + 1, 140);
  }
}

/** Health check: open the web app link in a browser to see {"ok":true}. */
function doGet() {
  return json_({ ok: true, service: "menus-pk rewards" });
}

/** Called by the sign-up form on the menu page. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d.website) return json_({ ok: true, code: "THANKS" });   // spam bot trap
    if (d.type === "feedback") return saveFeedback_(d);           // "How was your meal?" rating
    if (d.type === "visit") return saveVisit_(d);                 // a signed-up diner opened the menu again
    if (d.type === "reminders") return listReminders_(d);         // owner's Reminders page (needs PIN)
    if (d.type === "sent") return markSent_(d);                   // owner tapped "Send on WhatsApp" (needs PIN)

    var name = clean_(d.name, 60);
    var phone = normPhone_(d.whatsapp);
    var email = clean_(d.email, 100).toLowerCase();
    var day = parseInt(d.day, 10), month = parseInt(d.month, 10);
    var prefix = clean_(d.prefix, 4).toUpperCase().replace(/[^A-Z]/g, "") || "RW";

    if (name.length < 2) return fail_("Please enter your name.");
    if (!phone) return fail_("Please enter a valid Pakistani mobile number.");
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail_("Please check your email.");
    if (!(day >= 1 && day <= 31 && month >= 1 && month <= 12)) return fail_("Please choose your birthday.");
    if (!d.consent) return fail_("Please tick the box to receive your reward.");

    var sh = getSheet_();
    var rows = sh.getDataRange().getValues();

    // Same number already signed up: give back their existing code (one reward per person)
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][COL["WhatsApp"]]) === phone) {
        return json_({ ok: true, existing: true, code: rows[i][COL["Reward Code"]],
                       expires: fmtDate_(rows[i][COL["Valid Until"]]), status: rows[i][COL["Status"]] });
      }
    }

    var used = {};
    rows.forEach(function (r) { used[r[COL["Reward Code"]]] = 1; });
    var code;
    do { code = prefix + "-" + randomCode_(4); } while (used[code]);

    var now = new Date();
    var expires = new Date(now.getTime() + VALID_DAYS * 864e5);
    var row = HEADERS.map(function () { return ""; });
    row[COL["Date"]] = now;
    row[COL["Name"]] = name;
    row[COL["WhatsApp"]] = phone;
    row[COL["Email"]] = email;
    row[COL["Birthday"]] = day + " " + MONTHS[month - 1];
    row[COL["Reward Code"]] = code;
    row[COL["Valid Until"]] = expires;
    row[COL["Status"]] = "Not used";
    row[COL["Visits"]] = 1;
    row[COL["Last Visit"]] = now;
    sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setValues([row]);

    return json_({ ok: true, code: code, expires: fmtDate_(expires) });
  } catch (err) {
    return fail_("Server busy, please try again.");
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// ---------- "How was your meal?" ratings -> "Feedback" tab ----------
var FB_SHEET = "Feedback";
var FB_HEADERS = ["Date", "Stars", "Comment", "Name", "WhatsApp"];

function saveFeedback_(d) {
  var stars = parseInt(d.stars, 10);
  if (!(stars >= 1 && stars <= 5)) return fail_("Please choose 1 to 5 stars.");
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(FB_SHEET);
  if (!sh) {
    sh = ss.insertSheet(FB_SHEET);
    sh.getRange(1, 1, 1, FB_HEADERS.length).setValues([FB_HEADERS]).setFontWeight("bold").setBackground("#fef3c7");
    sh.setFrozenRows(1);
    sh.getRange(1, 5, sh.getMaxRows(), 1).setNumberFormat("@");
    sh.getRange(2, 1, sh.getMaxRows() - 1, 1).setNumberFormat("d mmm yyyy, h:mm am/pm");
    sh.setColumnWidth(1, 150); sh.setColumnWidth(2, 70); sh.setColumnWidth(3, 380);
  }
  var row = [new Date(), stars + " " + new Array(stars + 1).join("\u2B50"), clean_(d.comment, 500), clean_(d.name, 60), normPhone_(d.whatsapp)];
  sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setValues([row]);
  if (stars <= 3) sh.getRange(sh.getLastRow(), 1, 1, row.length).setBackground("#fee2e2");   // unhappy diners stand out in red
  return json_({ ok: true });
}

// ---------- Step 4: visits and reminders ----------
var VISIT_GAP_HOURS = 6;     // opening the menu again within 6 hours is the same visit

function findRow_(sh, phone) {
  var phones = sh.getRange(1, COL["WhatsApp"] + 1, sh.getLastRow(), 1).getValues();
  for (var i = 1; i < phones.length; i++) if (String(phones[i][0]) === phone) return i + 1;
  return 0;
}

function saveVisit_(d) {
  var phone = normPhone_(d.whatsapp);
  if (!phone) return json_({ ok: true });
  var sh = getSheet_(), r = findRow_(sh, phone);
  if (!r) return json_({ ok: true });
  var now = new Date();
  var last = sh.getRange(r, COL["Last Visit"] + 1).getValue() || sh.getRange(r, COL["Date"] + 1).getValue();
  if (last instanceof Date && now - last < VISIT_GAP_HOURS * 3600e3) return json_({ ok: true, same: true });
  var visits = parseInt(sh.getRange(r, COL["Visits"] + 1).getValue(), 10) || 1;
  sh.getRange(r, COL["Visits"] + 1, 1, 2).setValues([[visits + 1, now]]);
  return json_({ ok: true });
}

/** Wrong PINs: after 10 tries the page is locked for 15 minutes. */
function pinOk_(pin) {
  if (!OWNER_PIN || OWNER_PIN.length < 6) throw new Error("NOPIN");
  var cache = CacheService.getScriptCache(), tries = parseInt(cache.get("badpin") || "0", 10);
  if (tries >= 10) throw new Error("LOCKED");
  if (String(pin || "") === OWNER_PIN) return true;
  cache.put("badpin", String(tries + 1), 900);
  return false;
}
function pinError_(d) {
  try { return pinOk_(d.pin) ? null : fail_("Wrong PIN."); }
  catch (e) {
    return fail_(e.message === "LOCKED" ? "Too many wrong PINs. Try again in 15 minutes."
                                        : "Owner PIN is not set yet. Type it at the top of the script (OWNER_PIN), then redeploy.");
  }
}

function pkToday_() {   // today's date in Pakistan, at midnight
  var p = Utilities.formatDate(new Date(), "Asia/Karachi", "yyyy-M-d").split("-");
  return new Date(+p[0], +p[1] - 1, +p[2]);
}
function pkDay_(d) {    // a saved date/time, as a Pakistan calendar day
  var p = Utilities.formatDate(d, "Asia/Karachi", "yyyy-M-d").split("-");
  return new Date(+p[0], +p[1] - 1, +p[2]);
}
function daysBetween_(a, b) { return Math.round((b - a) / 864e5); }

/** Who to message today: birthdays in the next 7 days, and diners who have not come back for N days. */
function listReminders_(d) {
  var bad = pinError_(d); if (bad) return bad;
  var awayDays = Math.min(Math.max(parseInt(d.days, 10) || 7, 3), 60);
  var sh = getSheet_(), rows = sh.getDataRange().getValues();
  var today = pkToday_(), out = [], total = 0, thisWeek = 0;

  for (var i = 1; i < rows.length; i++) {
    var r = rows[i], phone = String(r[COL["WhatsApp"]] || "");
    if (!phone) continue;
    total++;
    var joined = r[COL["Date"]] instanceof Date ? r[COL["Date"]] : null;
    var lastVisit = r[COL["Last Visit"]] instanceof Date ? r[COL["Last Visit"]] : joined;
    var away = lastVisit ? daysBetween_(pkDay_(lastVisit), today) : 0;
    if (lastVisit && away < 7) thisWeek++;
    var bw = r[COL["Birthday Wish Sent"]] instanceof Date ? r[COL["Birthday Wish Sent"]] : null;
    var cb = r[COL["Come-Back Msg Sent"]] instanceof Date ? r[COL["Come-Back Msg Sent"]] : null;
    var validUntil = r[COL["Valid Until"]] instanceof Date ? r[COL["Valid Until"]] : null;
    var item = { row: i + 1, name: r[COL["Name"]], phone: phone, birthday: r[COL["Birthday"]], visits: parseInt(r[COL["Visits"]], 10) || 1,
                 away: away, code: r[COL["Reward Code"]],
                 codeOpen: String(r[COL["Status"]]).toLowerCase() === "not used" && validUntil && pkDay_(validUntil) >= today,
                 validUntil: validUntil ? fmtDate_(validUntil) : "" };

    // Birthday in the next 7 days, and no birthday wish sent in the last 60 days
    var inDays = birthdayIn_(r[COL["Birthday"]], today);
    if (inDays >= 0 && inDays <= 6 && !(bw && daysBetween_(pkDay_(bw), today) < 60)) {
      item.kind = "birthday"; item.inDays = inDays; out.push(item); continue;
    }
    // Not seen for N days, and no message sent since their last visit (one nudge per absence, never spam)
    var lastMsg = bw && cb ? (bw > cb ? bw : cb) : (bw || cb);
    if (lastVisit && away >= awayDays && !(lastMsg && lastMsg > lastVisit)) {
      item.kind = "comeback"; out.push(item);
    }
  }
  out.sort(function (a, b) { return a.kind === b.kind ? (a.kind === "birthday" ? a.inDays - b.inDays : a.away - b.away) : (a.kind === "birthday" ? -1 : 1); });
  return json_({ ok: true, today: fmtDate_(new Date()), total: total, thisWeek: thisWeek, list: out });
}

/** "5 March" -> days until the next birthday (0 = today). -1 if unreadable. */
function birthdayIn_(text, today) {
  var m = String(text || "").match(/^(\d{1,2})\s+([A-Za-z]+)/);
  if (!m) return -1;
  var month = -1;
  for (var k = 0; k < 12; k++) if (MONTHS[k].toLowerCase().indexOf(m[2].toLowerCase().slice(0, 3)) === 0) month = k;
  if (month < 0) return -1;
  var day = +m[1];
  for (var add = 0; add < 7; add++) {
    var t = new Date(today.getFullYear(), today.getMonth(), today.getDate() + add);
    var leapless = day === 29 && month === 1 && new Date(t.getFullYear(), 1, 29).getMonth() !== 1;   // 29 Feb in a normal year: wish on 28 Feb
    if (t.getMonth() === month && (t.getDate() === day || (leapless && t.getDate() === 28))) return add;
  }
  return 99;
}

/** Owner tapped "Send on WhatsApp": remember it so the same person isn't messaged twice. undo = clear it again. */
function markSent_(d) {
  var bad = pinError_(d); if (bad) return bad;
  var phone = normPhone_(d.whatsapp);
  var col = d.kind === "birthday" ? "Birthday Wish Sent" : d.kind === "comeback" ? "Come-Back Msg Sent" : "";
  if (!phone || !col) return fail_("Missing details.");
  var sh = getSheet_(), r = findRow_(sh, phone);
  if (!r) return fail_("Customer not found.");
  sh.getRange(r, COL[col] + 1).setValue(d.undo ? "" : new Date());
  return json_({ ok: true });
}

// ---------- helpers ----------
function normPhone_(p) {
  var s = String(p || "").replace(/[^0-9]/g, "");
  if (s.indexOf("0092") === 0) s = s.slice(4);
  else if (s.indexOf("92") === 0) s = s.slice(2);
  else if (s.indexOf("0") === 0) s = s.slice(1);
  return /^3\d{9}$/.test(s) ? "+92" + s : "";
}
function clean_(v, max) {
  // strip leading = + - @ so nothing is treated as a spreadsheet formula
  return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().replace(/^[=+\-@]+/, "").slice(0, max);
}
function randomCode_(n) {
  var abc = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", s = "";
  for (var i = 0; i < n; i++) s += abc.charAt(Math.floor(Math.random() * abc.length));
  return s;
}
function fmtDate_(d) {
  return d instanceof Date ? Utilities.formatDate(d, "Asia/Karachi", "d MMM yyyy") : String(d || "");
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function fail_(msg) { return json_({ ok: false, error: msg }); }
