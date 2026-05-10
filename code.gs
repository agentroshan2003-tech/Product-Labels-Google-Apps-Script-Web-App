// ============================================================
//  CONFIGURATION — Edit these values to match your setup
// ============================================================
const CONFIG = {
  SHEET_NAME:   "ProductList",   // ← Your sheet tab name

  // Column numbers (A=1, B=2, C=3, D=4, E=5)
  COL_SRNO:        1,   // A - Sr.No.
  COL_NAME:        2,   // B - Product Name
  COL_DESCRIPTION: 3,   // C - Description
  COL_USE:         4,   // D - Use
  COL_URL:         5,   // E - Product URL for QR

  FIRST_DATA_ROW:  2,   // Row 2 (row 1 is header)

  // ── Company info printed on every label ──────────────────
  COMPANY_ADDRESS: "Arad, Romania",
  COMPANY_MOBILE:  "+40 727 181 135",
  COMPANY_WEBSITE: "indiamart.ro",
};
// ============================================================


/**
 * Serves the web app — returns index.html
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile("index")
    .setTitle("Product Labels")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}


/**
 * Called by the frontend to fetch all products.
 * Returns an array of product objects + company config.
 */
function getProducts() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    return { error: `Sheet "${CONFIG.SHEET_NAME}" not found.` };
  }

  const lastRow = sheet.getLastRow();
  if (lastRow < CONFIG.FIRST_DATA_ROW) {
    return { products: [], config: getCompanyConfig() };
  }

  const numRows = lastRow - CONFIG.FIRST_DATA_ROW + 1;
  const maxCol  = Math.max(CONFIG.COL_SRNO, CONFIG.COL_NAME, CONFIG.COL_DESCRIPTION, CONFIG.COL_USE, CONFIG.COL_URL);
  const data    = sheet.getRange(CONFIG.FIRST_DATA_ROW, 1, numRows, maxCol).getValues();

  const products = data
    .filter(row => row[CONFIG.COL_NAME - 1].toString().trim() !== "")
    .map(row => ({
      srno:        row[CONFIG.COL_SRNO        - 1] || "",
      name:        row[CONFIG.COL_NAME        - 1] || "",
      description: row[CONFIG.COL_DESCRIPTION - 1] || "",
      use:         row[CONFIG.COL_USE         - 1] || "",
      url:         row[CONFIG.COL_URL         - 1] || "",
    }));

  return { products: products, config: getCompanyConfig() };
}


/**
 * Returns company config to the frontend.
 */
function getCompanyConfig() {
  return {
    address: CONFIG.COMPANY_ADDRESS,
    mobile:  CONFIG.COMPANY_MOBILE,
    website: CONFIG.COMPANY_WEBSITE,
  };
}
