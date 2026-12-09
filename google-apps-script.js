/**
 * Google Apps Script for CCN "Join Our Team" Form
 *
 * Setup (Standalone Script - works even if you are an Editor, not Owner):
 * 1. Go to https://script.google.com/ (use the Google account with Editor access,
 *    or an incognito window if you have multiple Google accounts signed in).
 * 2. Click "New project", paste this entire file into Code.gs, and save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Execute as: Me | Who has access: Anyone.
 * 5. Copy the Web App URL and set it as VITE_APPLY_SCRIPT_URL in your .env file
 *    (or paste it into siteConfig.applyScriptUrl in src/data/content.ts).
 */

const SPREADSHEET_ID = '1IPj7aIZ8fD9Bvs5nNlf23GVClJgR0Df3ySW_cKO3l3o';

const HEADERS = [
  'Timestamp',
  'Full Name',
  'Email',
  'Grade',
  'School',
  'Experience',
  'Why Join',
];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const tabName = data.sheetName || 'applications-web';

    let sheet = ss.getSheetByName(tabName);
    if (!sheet) {
      sheet = ss.insertSheet(tabName);
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    } else if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }

    sheet.appendRow([
      new Date(),
      data.fullName || '',
      data.email || '',
      data.grade || '',
      data.school || '',
      data.experience || '',
      data.whyJoin || '',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'ok', sheet: tabName })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
