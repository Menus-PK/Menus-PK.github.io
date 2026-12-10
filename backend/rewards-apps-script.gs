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

// Column order. Later steps (reminders, redemption, referral) use the
// blank columns on the right, so please don't reorder them.
var HEADERS = [
  "Signed Up",        // A  date and time of sign-up
  "Restaurant",       // B  restaurant id, e.g. shahi-dastarkhwan
  "Name",             // C
  "WhatsApp",         // D  +923001234567
  "Email",            // E  optional
  "Birth Day",        // F  1-31
  "Birth Month",      // G  1-12
  "Consent",          // H  YES = agreed to WhatsApp/SMS offers
  "Reward Code",      // I  e.g. SD-7K3Q
  "Reward",           // J  what the code is for
  "Code Expires",     // K
  "Code Status",      // L  ISSUED / REDEEMED / EXPIRED   (step 6)
  "Redeemed At",      // M                                 (step 6)
  "Visits",           // N  number of visits               (step 5/6)
  "Last Visit",       // O                                 (step 5/6)
  "Last Reminder",    // P  date of last message sent      (step 5)
  "Referral Code",    // Q  customer's own share code      (step 7)
  "Referred By",      // R  code of the friend who referred them (step 7)
  "Review Clicked",   // S                                 (step 4)
  "Notes"             // T  free text for the owner
];
var COL = {}; HEADERS.forEach(function (h, i) { COL[h] = i; });

/** Run this once from the editor: creates the tab and headers. */
function setup() {
  var sh = getSheet_();
  SpreadsheetApp.getActive().toast("Customers sheet is ready.");
  return sh.getName();
}

function getSheet_() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
      .setFontWeight("bold").setBackground("#ede9fe");
    sh.setFrozenRows(1);
    // keep phone numbers and codes as plain text (no "9.23E+11")
    ["WhatsApp", "Reward Code", "Referral Code", "Referred By"].forEach(function (h) {
      sh.getRange(1, COL[h] + 1, sh.getMaxRows(), 1).setNumberFormat("@");
    });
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

    var restaurant = clean_(d.restaurant, 60).toLowerCase().replace(/[^a-z0-9-]/g, "");
    var name = clean_(d.name, 60);
    var phone = normPhone_(d.whatsapp);
    var email = clean_(d.email, 100).toLowerCase();
    var day = parseInt(d.day, 10), month = parseInt(d.month, 10);
    var prefix = clean_(d.prefix, 4).toUpperCase().replace(/[^A-Z]/g, "") || "RW";

    if (!restaurant) return fail_("Missing restaurant.");
    if (name.length < 2) return fail_("Please enter your name.");
    if (!phone) return fail_("Please enter a valid Pakistani mobile number.");
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail_("Please check your email.");
    if (!(day >= 1 && day <= 31 && month >= 1 && month <= 12)) return fail_("Please choose your birthday.");
    if (!d.consent) return fail_("Please tick the box to receive your reward.");

    var sh = getSheet_();
    var rows = sh.getDataRange().getValues();

    // Same number at same restaurant: give back their existing code (one reward per person)
    for (var i = 1; i < rows.length; i++) {
      if (rows[i][COL["Restaurant"]] === restaurant && String(rows[i][COL["WhatsApp"]]) === phone) {
        return json_({ ok: true, existing: true, code: rows[i][COL["Reward Code"]],
                       reward: rows[i][COL["Reward"]], expires: fmtDate_(rows[i][COL["Code Expires"]]),
                       status: rows[i][COL["Code Status"]] });
      }
    }

    var used = {};
    rows.forEach(function (r) { used[r[COL["Reward Code"]]] = 1; });
    var code;
    do { code = prefix + "-" + randomCode_(4); } while (used[code]);

    var now = new Date();
    var expires = new Date(now.getTime() + VALID_DAYS * 864e5);
    var row = HEADERS.map(function () { return ""; });
    row[COL["Signed Up"]] = now;
    row[COL["Restaurant"]] = restaurant;
    row[COL["Name"]] = name;
    row[COL["WhatsApp"]] = phone;
    row[COL["Email"]] = email;
    row[COL["Birth Day"]] = day;
    row[COL["Birth Month"]] = month;
    row[COL["Consent"]] = "YES";
    row[COL["Reward Code"]] = code;
    row[COL["Reward"]] = clean_(d.reward, 120);
    row[COL["Code Expires"]] = expires;
    row[COL["Code Status"]] = "ISSUED";
    row[COL["Visits"]] = 1;
    row[COL["Last Visit"]] = now;
    row[COL["Referred By"]] = clean_(d.ref, 20).toUpperCase();
    sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setValues([row]);

    return json_({ ok: true, code: code, reward: row[COL["Reward"]], expires: fmtDate_(expires) });
  } catch (err) {
    return fail_("Server busy, please try again.");
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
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
