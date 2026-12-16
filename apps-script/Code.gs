/**
 * Receives applications from the site's /apply form,
 * adds a row to the Google Sheet this script is attached to,
 * and emails you a copy.
 */

// Leave empty to get emails at the Gmail that owns this script,
// or put another address in quotes: 'you@gmail.com'
const NOTIFY_EMAIL = '';

const SHEET_NAME = 'Applications';

// [key sent by the form, column title]
const FIELDS = [
  ['name', 'Name'],
  ['email', 'Email'],
  ['linkedin', 'LinkedIn'],
  ['company', 'Company / website'],
  ['role', 'I am a'],
  ['offer', 'What they sell, and to whom'],
  ['outreach', 'Outreach today'],
  ['goal', 'Goal in 3 months'],
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const clean = {};
    FIELDS.forEach(function (f) {
      clean[f[0]] = String(data[f[0]] || '').trim().slice(0, 3000);
    });

    if (!clean.name || !/^\S+@\S+\.\S+$/.test(clean.email)) {
      throw new Error('Name and a valid email are required');
    }

    saveRow(clean);
    sendEmail(clean);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function saveRow(clean) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(['Received'].concat(FIELDS.map(function (f) { return f[1]; })));
      sheet.setFrozenRows(1);
    }
    const row = [new Date()].concat(FIELDS.map(function (f) { return safeCell(clean[f[0]]); }));
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }
}

function sendEmail(clean) {
  const to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
  const body = FIELDS.map(function (f) {
    return f[1] + ':\n' + (clean[f[0]] || '—');
  }).join('\n\n');

  MailApp.sendEmail({
    to: to,
    replyTo: clean.email,
    subject: 'New application: ' + clean.name,
    body: body,
  });
}

// Stops values starting with = + - @ from being run as spreadsheet formulas
function safeCell(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the editor to grant the permissions (see instructions)
function authorize() {
  SpreadsheetApp.getActiveSpreadsheet();
  MailApp.getRemainingDailyQuota();
}
