/**
 * Google Apps Script for Khwaish Foundation Callback Requests
 * 
 * SETUP INSTRUCTIONS:
 * 1. Open Google Sheets (https://sheets.google.com) and create a new blank spreadsheet.
 * 2. Name the sheet: "Khwaish Foundation - Callback Leads".
 * 3. In the top menu, click Extensions > Apps Script.
 * 4. Delete any existing code in the editor and paste this entire file.
 * 5. Click the "Save" icon (or Ctrl + S).
 * 6. Click the blue "Deploy" button (top right) > "New deployment".
 * 7. Click the gear icon next to "Select type" and choose "Web app".
 * 8. Configure the deployment:
 *    - Description: "Khwaish Callback Intake Webhook"
 *    - Execute as: "Me" (your Google account)
 *    - Who has access: "Anyone" (important so the server can post to it without OAuth popup)
 * 9. Click "Deploy". Authorize permissions when prompted by Google.
 * 10. Copy the generated "Web app URL" (starts with https://script.google.com/macros/s/.../exec).
 * 11. Paste this URL into your .env file as:
 *     GOOGLE_SCRIPT_WEBHOOK_URL="https://script.google.com/macros/s/.../exec"
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Auto-initialize header row if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Full Name",
        "Contact Number",
        "Support Requested",
        "Email Address",
        "Message",
        "Request ID",
        "Status"
      ]);
      
      // Style header row
      var headerRange = sheet.getRange(1, 1, 1, 8);
      headerRange.setBackground("#1e3a8a");
      headerRange.setFontColor("#ffffff");
      headerRange.setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var timestamp = data.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    var fullName = data.fullName || "";
    var phone = data.phone ? "'" + data.phone : ""; // Leading apostrophe preserves phone digits
    var support = data.support || "";
    var email = data.email || "";
    var message = data.message || "";
    var requestId = data.id || "";
    var status = "New Callback Needed";

    sheet.appendRow([
      timestamp,
      fullName,
      phone,
      support,
      email,
      message,
      requestId,
      status
    ]);

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Callback row added successfully"
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "active",
    service: "Khwaish Foundation Google Sheet Webhook"
  })).setMimeType(ContentService.MimeType.JSON);
}
