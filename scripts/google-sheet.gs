// Saves website enquiries in this spreadsheet. Setup steps are in README.md under "Enquiries".
const SECRET = "PASTE_THE_GOOGLE_SHEET_SECRET_HERE";

const SHEET = "Enquiries";
const COLUMNS = ["Received", "Status", "Name", "Company", "Email", "Phone", "Category", "Requirement", "Page"];
const STATUSES = ["New", "Contacted", "Quoted", "Won", "Closed"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return reply({ error: "Wrong secret" });

    // The quote mark makes Sheets keep the text as it is, so nobody can send in a formula
    const text = (value) => (value ? "'" + value : "");
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      getSheet().appendRow([
        new Date(), "New", text(data.name), text(data.company), text(data.email),
        text(data.phone), text(data.category), text(data.details), text(data.page),
      ]);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    notify(data);
    return reply({ ok: true });
  } catch (error) {
    return reply({ error: String(error) });
  }
}

// The enquiry is already saved here, so a failed email must not look like a failed enquiry
function notify(data) {
  try {
    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      replyTo: data.email,
      subject: "New website enquiry from " + data.name,
      body: [data.name, data.company, data.email, data.phone, data.category, "", data.details, "",
        SpreadsheetApp.getActive().getUrl()].join("\n"),
    });
  } catch (error) {
    console.error(error);
  }
}

// Run this once from the editor: it asks for permission and prepares the sheet
function setup() {
  getSheet();
  MailApp.getRemainingDailyQuota();
}

function getSheet() {
  const file = SpreadsheetApp.getActive();
  const existing = file.getSheetByName(SHEET);
  if (existing) return existing;

  const sheet = file.insertSheet(SHEET, 0);
  sheet.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS])
    .setFontWeight("bold").setFontColor("#FFFFFF").setBackground("#0C4047");
  sheet.setFrozenRows(1);
  sheet.getRange("A2:A").setNumberFormat("dd mmm yyyy, hh:mm");
  sheet.getRange("B2:B").setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  sheet.getRange("H2:H").setWrap(true);
  [150, 110, 160, 180, 220, 140, 190, 420, 200].forEach((width, i) => sheet.setColumnWidth(i + 1, width));
  sheet.getRange(1, 1, sheet.getMaxRows(), COLUMNS.length).setVerticalAlignment("top").createFilter();
  return sheet;
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
