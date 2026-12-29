// Deploy as a Google Apps Script Web App. Set WEBHOOK_SECRET in Script Properties.
const HEADERS = ['Submitted at','Name','Email','WhatsApp','Preferred contact','Destinations','Travel month','Trip length','Adults','Children','Budget band','Notes','Estimated budget','Source page','Landing page','UTM source','UTM medium','UTM campaign','UTM term','UTM content','Referrer','Consent','Status','Operator 1','Operator 2'];
function doPost(e) {
  const props=PropertiesService.getScriptProperties();
  const secret=props.getProperty('WEBHOOK_SECRET');
  const data=JSON.parse(e.postData.contents||'{}');
  if (secret && data.secret !== secret) return ContentService.createTextOutput('Unauthorized').setMimeType(ContentService.MimeType.TEXT);
  const sheet=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads')||SpreadsheetApp.getActiveSpreadsheet().insertSheet('Leads');
  if(sheet.getLastRow()===0) sheet.appendRow(HEADERS);
  const row=[data.submittedAt,data.name,data.email,data.whatsapp,data.preferredContact,data.destinations,data.travelMonth,data.tripLength,data.adults,data.children,data.budgetBand,data.notes,data.estimatedBudget,data.sourcePage,data.landingPage,data.utmSource,data.utmMedium,data.utmCampaign,data.utmTerm,data.utmContent,data.referrer,data.consent,data.status,data.operator1,data.operator2];
  sheet.appendRow(row);
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
