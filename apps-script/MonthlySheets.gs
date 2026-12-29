/**
 * Copies every transaction on the website into one tab per month,
 * named like "DEC 2026". The website is the master copy: edits made
 * in these tabs are replaced at the next sync.
 */
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const MONTH_HEADERS = ["Date", "Merchant", "Type", "Amount", "Category", "Account",
  "Payment Method", "Reference", "Source", "Status", "Notes"];

function syncMonthlySheets() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return;

  try {
    const response = UrlFetchApp.fetch(POLARBEAR_API.WEBHOOK_URL, {
      headers: { Authorization: "Bearer " + POLARBEAR_API.WEBHOOK_SECRET },
      muteHttpExceptions: true
    });
    if (response.getResponseCode() !== 200) {
      throw new Error("Could not read from the website (" + response.getResponseCode() + ")");
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const groups = {};

    // the current month always gets a tab, even before its first payment
    groups[monthName(new Date())] = [];

    // stops text such as "=..." from running as a formula
    const safe = value => /^[=+\-@]/.test(String(value || "")) ? "'" + value : (value || "");

    JSON.parse(response.getContentText()).transactions.forEach(t => {
      const date = new Date(t.transaction_date);
      const name = monthName(date);
      (groups[name] = groups[name] || []).push([
        date,
        safe(t.merchant),
        t.type === "income" ? "Credit" : "Expense",
        Number(t.amount),
        safe(t.categories && t.categories.name),
        safe(t.payment_accounts && t.payment_accounts.name),
        safe(t.payment_method),
        safe(t.reference),
        t.source,
        t.status,
        safe(t.notes)
      ]);
    });

    // empty a month tab whose transactions were all deleted on the website
    ss.getSheets().forEach(sheet => {
      const name = sheet.getName();
      if (/^(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC) \d{4}$/.test(name)) {
        groups[name] = groups[name] || [];
      }
    });

    Object.keys(groups).forEach(name => {
      const rows = groups[name];
      const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
      const values = [MONTH_HEADERS].concat(rows);

      sheet.clearContents();
      sheet.getRange(1, 8, values.length, 1).setNumberFormat("@"); // keep references as text
      sheet.getRange(1, 1, values.length, MONTH_HEADERS.length).setValues(values);
      sheet.getRange(1, 1, 1, MONTH_HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);

      if (rows.length) {
        sheet.getRange(2, 1, rows.length, 1).setNumberFormat("dd-mmm-yyyy");
        sheet.getRange(2, 4, rows.length, 1).setNumberFormat("₹#,##0.00");
      }
    });
  } finally {
    SpreadsheetApp.flush();
    lock.releaseLock();
  }
}

function monthName(date) {
  const [year, month] = Utilities.formatDate(date, "Asia/Kolkata", "yyyy-MM").split("-");
  return MONTHS[Number(month) - 1] + " " + year;
}

/** Run once. */
function installSheetSyncTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "syncMonthlySheets")
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("syncMonthlySheets").timeBased().everyMinutes(5).create();
  syncMonthlySheets();
}
