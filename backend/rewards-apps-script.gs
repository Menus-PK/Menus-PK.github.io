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

// Kept short on purpose so restaurant owners can read it at a glance.
// Later steps add their own columns to the right when they need them.
var HEADERS = ["Date", "Name", "WhatsApp", "Email", "Birthday", "Reward Code", "Valid Until", "Status"];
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
  return sh;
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
