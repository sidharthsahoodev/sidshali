/**
 * @OnlyCurrentDoc
 * (Limits this script's Google permission to this one spreadsheet.)
 */

/**
 * RSVP receiver for sidshali.love
 *
 * Paste this into the Apps Script editor of your RSVP Google Sheet
 * (Extensions → Apps Script), then deploy it as a Web app.
 * Full steps: rsvp/README.md
 */

var SHEET_NAME = 'RSVPs';
var HEADERS = ['Submitted at', 'Name', 'Side', 'Response', 'Message & blessings'];
var SIDES = {
  groom: "Groom's side (Sidharth)",
  bride: "Bride's side (Vaishali)",
  both: 'Both sides'
};
var LABELS = {
  attending: "I'll be there",
  attending_family: "We'll be there, with family",
  blessings: 'Sending love & blessings'
};

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Hidden field only bots fill in.
  if (p.website) return reply_({ ok: true });

  var name = clean_(p.name, 120);
  var side = SIDES[p.side] || '';
  var response = LABELS[p.response];
  var message = clean_(p.message, 1000);
  if (!name || !response) return reply_({ ok: false, error: 'missing fields' });

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    sheet.appendRow([new Date(), name, side, response, message]);
  } finally {
    lock.releaseLock();
  }
  return reply_({ ok: true });
}

// Opening the web app URL in a browser just shows this.
function doGet() {
  return reply_({ ok: true, service: 'sidshali.love RSVP' });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setColumnWidth(1, 170);
    sheet.setColumnWidth(2, 220);
    sheet.setColumnWidth(3, 200);
    sheet.setColumnWidth(4, 220);
    sheet.setColumnWidth(5, 420);
  } else {
    // Keep the header row in step if columns were added later.
    var header = sheet.getRange(1, 1, 1, HEADERS.length);
    if (header.getValues()[0].join('|') !== HEADERS.join('|')) {
      header.setValues([HEADERS]).setFontWeight('bold');
    }
  }
  return sheet;
}

// Trim, cap length, and stop text like "=SUM(...)" from becoming a formula.
function clean_(value, max) {
  var s = String(value || '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the editor to check everything works (adds a test row).
function testInsert() {
  doPost({ parameter: { name: 'Test Guest', side: 'groom', response: 'attending', message: 'Testing the RSVP sheet' } });
}
