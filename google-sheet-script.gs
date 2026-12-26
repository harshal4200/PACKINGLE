const TABS = {
  customer: ['Customer Enquiries', ['Reference ID','Product','Name','Company','Mobile','Email','Quantity','Delivery Location','Specifications','Message','Source']],
  supplier: ['Supplier Enquiries', ['Reference ID','Company','Contact person','Categories','Location','Phone','Email']]
};
function doPost(e) {
  const d = e.parameter;
  const tab = TABS[d.type];
  if (!tab || !d['Reference ID']) return ContentService.createTextOutput('ignored');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = book.getSheetByName(tab[0]);
    if (!sheet) {
      sheet = book.insertSheet(tab[0]);
      sheet.appendRow(['Date and time'].concat(tab[1], ['Status']));
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, tab[1].length + 2).setFontWeight('bold').setBackground('#0b2a5b').setFontColor('#ffffff');
    }
    // a leading apostrophe keeps visitor input as plain text, never a formula
    const clean = v => { v = String(v || '').slice(0, 1000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
    sheet.appendRow([new Date()].concat(tab[1].map(h => clean(d[h])), ['New']));
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}
