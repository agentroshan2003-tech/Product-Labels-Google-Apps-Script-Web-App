# 🏷️ Product Labels — Google Apps Script Web App

A Google Apps Script web application that reads product data from a **Google Sheet** and generates print-ready labels for **Labellife A4 adhesive label sheets**. Supports live preview, PDF generation (zero margins), and direct browser printing.

---

## 📸 Screenshots

### Web App — 21 labels / sheet (70 × 41 mm)
![Web App Overview](Screenshot%20001.jpg)

### 4 labels / sheet (105 × 148 mm)
![4 labels per sheet](Screenshot%202026-05-10%20172808.jpg)

### 27 labels / sheet (70 × 32 mm)
![27 labels per sheet](Screenshot%202026-05-10%20172832.jpg)

---

## ✨ Features

- 📋 **Reads live from Google Sheets** — any edit to the sheet reflects immediately after clicking Refresh
- 🗂️ **Sr. No. dropdown** — select any single product to fill the entire sheet with that label
- 📐 **16 real Labellife A4 label sizes** — from 2 labels/sheet (210×148 mm) up to 40 labels/sheet (52.5×29.7 mm)
- 🔁 **Full sheet fill** — selected label size automatically repeats the product to fill every slot on the sheet
- 📄 **Generate PDF** — pure vector jsPDF output, exact label dimensions, zero margins on all 4 sides
- 🖨️ **Print Label** — direct browser print with clean `@media print` stylesheet
- 🔲 **QR code** — auto-generated per label from the product's URL column
- 🏢 **Company info** — website, address, and mobile number on every label
- ⚡ **Live status bar** — shows last sync time

---

## 📁 File Structure

```
product-labels/
├── code.gs          # Google Apps Script backend (server-side)
├── index.html       # Frontend web app (HTML + CSS + JS)
└── README.md        # This file
```

---

## 🗃️ Google Sheet Structure

Your sheet must be named **`ProductList`** with these columns:

| Column | Header | Example |
|--------|--------|---------|
| A | Sr.No. | 1 |
| B | Product Name | MDH T-Plus Masala 35g |
| C | Description | Semințe de fenicul, ghimbir... |
| D | Use | Mod de utilizare: Fierbeți apa... |
| E | Product URL for QR | https://www.indiamart.ro/ro/produs/... |

> Row 1 = headers. Data starts from Row 2.

---

## ⚙️ Configuration

Edit the `CONFIG` block at the top of **`code.gs`** before deploying:

```javascript
const CONFIG = {
  SHEET_NAME:   "ProductList",   // ← Your sheet tab name

  // Column positions (A=1, B=2, C=3, D=4, E=5)
  COL_SRNO:        1,
  COL_NAME:        2,
  COL_DESCRIPTION: 3,
  COL_USE:         4,
  COL_URL:         5,
  FIRST_DATA_ROW:  2,

  // Company info on every label
  COMPANY_ADDRESS: "Arad, Romania",
  COMPANY_MOBILE:  "+40 727 181 135",
  COMPANY_WEBSITE: "indiamart.ro",
};
```

---

## 🚀 Deployment Guide

### Step 1 — Open Apps Script

1. Open your **Google Sheet**
2. Click **Extensions → Apps Script**
3. The Apps Script editor opens

---

### Step 2 — Add `code.gs`

1. In the editor, you'll see a default file called `Code.gs`
2. **Delete all existing code** in it
3. **Paste** the full contents of `code.gs` from this repo
4. Press **Ctrl+S** (or Cmd+S on Mac) to save

---

### Step 3 — Add `index.html`

1. In the left sidebar, click the **+** button next to "Files"
2. Choose **HTML**
3. Name it exactly **`index`** (no `.html` extension needed — Apps Script adds it)
4. **Delete all existing code** in the new file
5. **Paste** the full contents of `index.html` from this repo
6. Press **Ctrl+S** to save

---

### Step 4 — Deploy as Web App

1. Click **Deploy** (top right) → **New deployment**
2. Click the ⚙️ gear icon next to "Type" → select **Web app**
3. Fill in the settings:
   - **Description**: `Product Labels v1`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone` *(or "Anyone in your organisation" for private)*
4. Click **Deploy**
5. Click **Authorize access** → choose your Google account → Allow
6. Copy the **Web app URL** — this is your app link ✅

> 🔁 **To update after code changes:** Go to Deploy → **Manage deployments** → click ✏️ Edit → set version to "New version" → Deploy

---

### Step 5 — Open the App

Paste the Web App URL into any browser. You should see the label generator load with your products.

---

## 🏷️ Supported Label Sizes (Labellife A4)

| Labels / Sheet | Size (mm) | Columns |
|:--------------:|-----------|:-------:|
| 2 | 210 × 148 | 1 |
| 4 | 192 × 62 | 1 |
| 4 | 105 × 148 | 2 |
| 8 | 105 × 74 | 2 |
| 4 | 105 × 70 | 2 |
| 10 | 105 × 57 | 2 |
| 12 | 105 × 48 | 2 |
| 14 | 99 × 38 | 2 |
| 16 | 99 × 34 | 2 |
| 18 | 70 × 48 | 3 |
| **21 ✦** | **70 × 41** | **3** |
| 24 | 66 × 34 | 3 |
| 27 | 70 × 32 | 3 |
| 30 | 70 × 29.6 | 3 |
| 33 | 70 × 25.4 | 3 |
| 40 | 52.5 × 29.7 | 4 |

✦ Default size

---

## 🖱️ How to Use

1. **Select Sr. No.** — choose which product to print
2. **Select Label Size** — choose your physical label sheet type
3. **Click ▶ Generate** — fills the entire sheet with that product repeated
4. **Click ⬇ Generate PDF** — downloads a PDF sized exactly to the label sheet, zero margins
5. **Click 🖨 Print Label** — opens browser print dialog with labels only (no UI chrome)

---

## 🧑‍💻 Tech Stack

| Part | Technology |
|------|-----------|
| Backend | Google Apps Script (V8 runtime) |
| Frontend | Vanilla HTML + CSS + JavaScript |
| PDF | [jsPDF 2.5.1](https://github.com/parallax/jsPDF) |
| QR Codes | [goqr.me API](https://api.qrserver.com) |
| Fonts | Google Fonts — DM Sans + DM Serif Display |

---

## 📝 License

MIT — free to use, modify, and distribute.
