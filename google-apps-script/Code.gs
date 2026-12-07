/**
 * Bonatech AI waitlist → Google Sheet.
 * Saves landing-page sign-ups to the "Waitlist" tab and survey answers to the "Survey" tab.
 * Setup: see SETUP.md (Extensions → Apps Script → paste this → Deploy as Web app).
 *
 * Dashboard: reload the sheet, then use the menu  Bonatech AI → Set up dashboard
 * (or run setupDashboard once from the Apps Script editor). It adds the
 * "Dashboard" and "Outreach log" tabs. Running it again rebuilds the Dashboard
 * and never touches the rows in Waitlist, Survey or Outreach log.
 */
var HEAD = {
  Waitlist: ['Time', 'ID', 'Name', 'Email', 'Company', 'Role', 'City', 'WhatsApp', 'Consent', 'Language', 'UTM source', 'UTM medium', 'UTM campaign', 'Referrer', 'Page'],
  Survey: ['Time', 'ID', 'Email', 'Q1 What slows projects', 'Q2 Likely to use (1-5)', 'Q3 Escrow payments', 'Open to a call', 'Language'],
  'Outreach log': ['Date', 'Firm', 'Contact', 'Segment', 'City', 'Channel', 'Message', 'Status', 'Notes']
};

// Answer options, exactly as the website sends them (src/components/Waitlist.tsx).
var Q1 = ['Rework from code (SBC) comments', 'BOQ and pricing accuracy', 'Late or disputed payments', 'Coordination with factories and suppliers'];
var Q3 = ['Yes, on all projects', 'Yes, on some projects', 'Not sure yet', 'No'];

// Outreach log dropdowns. Status = the furthest step reached with that firm.
var SEGMENTS = ['Engineering office', 'Contractor or fit-out', 'Factory or manufacturer', 'Developer or owner', 'Other'];
var CHANNELS = ['WhatsApp', 'Email', 'LinkedIn', 'Phone call', 'In person', 'Other'];
var MESSAGES = ['First message', 'Follow-up day 3', 'Follow-up day 7', 'Call invitation', 'LOI request'];
var STATUSES = ['Not contacted', 'Sent', 'Replied', 'Joined', 'Call booked', 'Call done', 'LOI signed', 'Not interested'];

// The Arabic page (/ar) sends its answers in Arabic. They are saved in English so the
// Dashboard counts both pages together; the Language column still shows "ar".
var AR_TO_EN = {
  'مكتب هندسي': 'Engineering office', 'مقاول أو تشطيبات': 'Contractor or fit-out',
  'مصنع أو مصنّع': 'Factory or manufacturer', 'مطور أو مالك': 'Developer or owner', 'أخرى': 'Other',
  'الرياض': 'Riyadh', 'جدة': 'Jeddah', 'الدمام والخبر': 'Dammam and Khobar', 'مكة المكرمة': 'Makkah', 'المدينة المنورة': 'Madinah',
  'إعادة عمل بسبب ملاحظات الكود (SBC)': Q1[0], 'دقة جداول الكميات والتسعير': Q1[1],
  'تأخر أو نزاع على المدفوعات': Q1[2], 'التنسيق مع المصانع والموردين': Q1[3],
  'نعم، في جميع المشاريع': Q3[0], 'نعم، في بعض المشاريع': Q3[1], 'لست متأكدًا بعد': Q3[2], 'لا': Q3[3]
};
function en(v) { return AR_TO_EN.hasOwnProperty(v) ? AR_TO_EN[v] : v; }

var NAVY = '#1B2A41', GOLD = '#B08D57', IVORY = '#FBF8F1', LINE = '#E8DFCC';

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return out({ ok: true }); // spam trap
    var tab = d.type === 'survey' ? 'Survey' : 'Waitlist';
    var sh = sheet(tab);
    var row = tab === 'Survey'
      ? [d.id, d.email, (d.q1 || []).map(en).join(' | '), d.q2, en(d.q3), d.call ? 'Yes' : 'No', d.lang]
      : [d.id, d.name, d.email, d.company, en(d.role), en(d.city), d.whatsapp, d.consent ? 'Yes' : 'No', d.lang, d.utm_source, d.utm_medium, d.utm_campaign, d.referrer, d.page];
    row = row.map(clean);
    if (tab === 'Survey') { var n = Number(d.q2); row[3] = n >= 1 && n <= 5 ? n : ''; } // keep the 1-5 score a number
    sh.appendRow([new Date()].concat(row));
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out({ ok: true, service: 'Bonatech AI waitlist' }); }

// Adds the "Bonatech AI" menu to the sheet.
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Bonatech AI').addItem('Set up dashboard', 'setupDashboard').addToUi();
}

// Gets a tab, creating it with bold, frozen headers if it is missing or empty.
function sheet(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEAD[name]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD[name].length).setFontWeight('bold').setBackground(IVORY).setFontColor(NAVY);
  }
  return sh;
}

function setupDashboard() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  sheet('Waitlist');
  sheet('Survey');
  setupOutreachLog(sheet('Outreach log'));

  var db = ss.getSheetByName('Dashboard') || ss.insertSheet('Dashboard', 0);
  db.clear();
  db.getCharts().forEach(function (c) { db.removeChart(c); });
  db.setHiddenGridlines(true);
  db.getRange('A:I').setFontFamily('Arial').setFontColor(NAVY).setVerticalAlignment('middle');
  db.setColumnWidth(1, 300); db.setColumnWidth(2, 110); db.setColumnWidth(3, 24);
  db.setColumnWidth(4, 300); db.setColumnWidth(5, 110); db.setColumnWidth(6, 24);
  db.setColumnWidth(7, 260); db.setColumnWidth(8, 110); db.setColumnWidth(9, 24);

  db.getRange('A1').setValue('Bonatech AI · Pre-launch dashboard').setFontSize(18).setFontWeight('bold');
  db.getRange('A2').setFormula('="Updated live from the Waitlist, Survey and Outreach log tabs · first sign-up: "&IF(COUNT(Waitlist!A2:A)=0,"none yet",TEXT(MIN(Waitlist!A2:A),"d mmm yyyy"))')
    .setFontColor('#6B7280');

  // Headline numbers
  var W = 'Waitlist!B2:B', S = 'Survey!B2:B', O = "'Outreach log'!H2:H";
  var reached = 'COUNTIF(' + O + ',"Replied")+COUNTIF(' + O + ',"Joined")+COUNTIF(' + O + ',"Call booked")+COUNTIF(' + O + ',"Call done")+COUNTIF(' + O + ',"LOI signed")';
  var contacted = '(COUNTA(' + O + ')-COUNTIF(' + O + ',"Not contacted"))';
  block(db, 4, 1, 'Headline numbers', [
    ['Waitlist sign-ups', '=COUNTA(' + W + ')', '0'],
    ['Sign-ups in the last 7 days', '=COUNTIF(Waitlist!A2:A,">="&(TODAY()-7))', '0'],
    ['Survey answers', '=COUNTA(' + S + ')', '0'],
    ['Average likely to use (1-5)', '=IFERROR(AVERAGE(Survey!E2:E),"–")', '0.0'],
    ['Open to escrow payments', '=IFERROR((COUNTIF(Survey!F2:F,"' + Q3[0] + '")+COUNTIF(Survey!F2:F,"' + Q3[1] + '"))/COUNTA(Survey!F2:F),"–")', '0%'],
    ['Open to a feedback call', '=COUNTIF(Survey!G2:G,"Yes")', '0'],
    ['Firms contacted', '=' + contacted, '0'],
    ['Reply rate', '=IFERROR((' + reached + ')/' + contacted + ',"–")', '0%'],
    ['Feedback calls done', '=COUNTIF(' + O + ',"Call done")+COUNTIF(' + O + ',"LOI signed")', '0'],
    ['Letters of interest signed', '=COUNTIF(' + O + ',"LOI signed")', '0']
  ]);

  // Survey answers
  block(db, 17, 1, 'Q1 · What slows projects most (people can pick more than one)',
    Q1.map(function (o) { return [o, '=COUNTIF(Survey!D2:D,"*' + o.replace(/[*?~]/g, '~$&') + '*")', '0']; }));
  block(db, 24, 1, 'Q3 · Would you pay and get paid through escrow?',
    Q3.map(function (o) { return [o, '=COUNTIF(Survey!F2:F,"' + o + '")', '0']; }));
  block(db, 31, 1, 'Outreach status (furthest step per firm)',
    STATUSES.map(function (o) { return [o, '=COUNTIF(' + O + ',"' + o + '")', '0']; }));

  // Sign-up breakdowns (QUERY tables grow on their own)
  queryBlock(db, 4, 4, 'Sign-ups by role', 'F', 'Role');
  queryBlock(db, 17, 4, 'Sign-ups by city', 'G', 'City');
  queryBlock(db, 4, 7, 'Sign-ups by channel (UTM source)', 'K', 'Source');
  queryBlock(db, 17, 7, 'Sign-ups by campaign', 'M', 'Campaign');
  queryBlock(db, 28, 7, 'Sign-ups by language', 'J', 'Language');

  // Daily sign-ups for the chart
  db.getRange('D31').setValue('Sign-ups per day').setFontWeight('bold').setFontColor(GOLD);
  db.getRange('D32').setFormula('=IFERROR(QUERY(ARRAYFORMULA(IF(Waitlist!B2:B="",,{TEXT(Waitlist!A2:A,"yyyy-mm-dd"),Waitlist!B2:B})),' +
    '"select Col1, count(Col2) where Col2 is not null group by Col1 order by Col1 label Col1 \'Day\', count(Col2) \'Sign-ups\'",0),"No sign-ups yet")');
  db.insertChart(db.newChart().asColumnChart()
    .addRange(db.getRange('D32:E80'))
    .setNumHeaders(1)
    .setOption('title', 'Sign-ups per day')
    .setOption('legend', { position: 'none' })
    .setOption('colors', [GOLD])
    .setOption('backgroundColor', IVORY)
    .setPosition(4, 10, 0, 0)
    .setOption('width', 700).setOption('height', 300)
    .build());

  db.setFrozenRows(2);
  ss.setActiveSheet(db);
  safeToast(ss, 'Dashboard ready. It updates by itself as rows arrive.');
}

// A titled two-column table: label | formula, with a number format.
function block(sh, r, c, title, rows) {
  sh.getRange(r, c).setValue(title).setFontWeight('bold').setFontColor(GOLD);
  rows.forEach(function (x, i) {
    sh.getRange(r + 1 + i, c).setValue(x[0]);
    sh.getRange(r + 1 + i, c + 1).setFormula(x[1]).setNumberFormat(x[2]).setFontWeight('bold').setHorizontalAlignment('right');
  });
  sh.getRange(r + 1, c, rows.length, 2).setBorder(null, null, true, null, null, true, LINE, SpreadsheetApp.BorderStyle.SOLID);
}

// A QUERY table counting Waitlist sign-ups grouped by one column; blanks show as "(not given)".
function queryBlock(sh, r, c, title, col, label) {
  sh.getRange(r, c).setValue(title).setFontWeight('bold').setFontColor(GOLD);
  sh.getRange(r + 1, c).setFormula('=IFERROR(QUERY(ARRAYFORMULA(IF(Waitlist!B2:B="",,{IF(Waitlist!' + col + '2:' + col + '="","(not given)",Waitlist!' + col + '2:' + col + '),Waitlist!B2:B})),' +
    '"select Col1, count(Col2) where Col2 is not null group by Col1 order by count(Col2) desc label Col1 \'' + label + '\', count(Col2) \'Sign-ups\'",0),"No sign-ups yet")');
  sh.getRange(r + 1, c, 1, 2).setFontWeight('bold').setBackground(IVORY);
}

function setupOutreachLog(sh) {
  var rows = Math.max(sh.getMaxRows(), 500);
  if (sh.getMaxRows() < rows) sh.insertRowsAfter(sh.getMaxRows(), rows - sh.getMaxRows());
  var list = function (values) { return SpreadsheetApp.newDataValidation().requireValueInList(values, true).setAllowInvalid(true).build(); };
  sh.getRange(2, 1, rows - 1, 1).setNumberFormat('d mmm yyyy')
    .setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(true).build());
  sh.getRange(2, 4, rows - 1, 1).setDataValidation(list(SEGMENTS));
  sh.getRange(2, 6, rows - 1, 1).setDataValidation(list(CHANNELS));
  sh.getRange(2, 7, rows - 1, 1).setDataValidation(list(MESSAGES));
  sh.getRange(2, 8, rows - 1, 1).setDataValidation(list(STATUSES));
  [110, 200, 160, 170, 120, 110, 150, 120, 320].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });

  // Colour the Status cell so progress is easy to see.
  var rng = sh.getRange(2, 8, rows - 1, 1);
  var colour = { 'Replied': '#FDF3DC', 'Joined': '#F3E6C8', 'Call booked': '#E7F0E1', 'Call done': '#D5E8CC', 'LOI signed': '#B9DBA8', 'Not interested': '#EFEFEF' };
  var rules = sh.getConditionalFormatRules().filter(function (r) {
    return !r.getRanges().some(function (x) { return x.getColumn() === 8; });
  });
  Object.keys(colour).forEach(function (k) {
    rules.push(SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(k).setBackground(colour[k]).setRanges([rng]).build());
  });
  sh.setConditionalFormatRules(rules);
}

function safeToast(ss, msg) { try { ss.toast(msg, 'Bonatech AI', 6); } catch (e) {} }

// Keeps text short and stops spreadsheet formulas being injected through the form.
function clean(v) {
  var s = String(v === undefined || v === null ? '' : v).slice(0, 300);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
