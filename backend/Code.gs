function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([new Date(), data.temp, data.hum]);
    return ContentService.createTextOutput("Success");
  } catch(error) {
    return ContentService.createTextOutput("Error: " + error.toString());
  }
}