/**
 * Bonyan AI waitlist → Google Sheet.
 * Saves landing-page sign-ups to the "Waitlist" tab and survey answers to the "Survey" tab.
 * Setup: see SETUP.md (Extensions → Apps Script → paste this → Deploy as Web app).
 */
var HEAD = {
  Waitlist: ['Time', 'ID', 'Name', 'Email', 'Company', 'Role', 'City', 'WhatsApp', 'Consent', 'Language', 'UTM source', 'UTM medium', 'UTM campaign', 'Referrer', 'Page'],
  Survey: ['Time', 'ID', 'Email', 'Q1 What slows projects', 'Q2 Likely to use (1-5)', 'Q3 Escrow payments', 'Open to a call', 'Language']
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return out({ ok: true }); // spam trap
    var tab = d.type === 'survey' ? 'Survey' : 'Waitlist';
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(tab) || ss.insertSheet(tab);
    if (sh.getLastRow() === 0) { sh.appendRow(HEAD[tab]); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HEAD[tab].length).setFontWeight('bold'); }
    var row = tab === 'Survey'
      ? [d.id, d.email, (d.q1 || []).join(' | '), d.q2, d.q3, d.call ? 'Yes' : 'No', d.lang]
      : [d.id, d.name, d.email, d.company, d.role, d.city, d.whatsapp, d.consent ? 'Yes' : 'No', d.lang, d.utm_source, d.utm_medium, d.utm_campaign, d.referrer, d.page];
    sh.appendRow([new Date()].concat(row.map(clean)));
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out({ ok: true, service: 'Bonyan AI waitlist' }); }

// Keeps text short and stops spreadsheet formulas being injected through the form.
function clean(v) {
  var s = String(v === undefined || v === null ? '' : v).slice(0, 300);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
