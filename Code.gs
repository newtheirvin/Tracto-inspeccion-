const SHEET_NAME = 'BASE DE DATOS';

function getHeaderInfo_(sheet) {
  const maxScanRows = Math.min(10, sheet.getLastRow() || 10);
  const lastCol = sheet.getLastColumn() || 41;
  const values = sheet.getRange(1, 1, maxScanRows, lastCol).getValues();

  for (let r = 0; r < values.length; r++) {
    const rowStr = values[r].map(c => String(c || '').trim().toUpperCase());
    if (rowStr.some(h => h.includes('FOLIO')) && rowStr.some(h => h.includes('FECHA'))) {
      return { headerRow: r + 1, headers: values[r].map(c => String(c || '').trim()) };
    }
  }
  const fallbackRow = 3;
  return {
    headerRow: fallbackRow,
    headers: sheet.getRange(fallbackRow, 1, 1, lastCol).getValues()[0].map(c => String(c || '').trim())
  };
}

function doGet() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse_({ ok: false, error: 'No existe la pestaña: ' + SHEET_NAME });
    }

    const { headerRow, headers } = getHeaderInfo_(sheet);
    const lastRow = sheet.getLastRow();
    if (lastRow <= headerRow) {
      return jsonResponse_({ ok: true, headers, records: [] });
    }

    const data = sheet.getRange(headerRow + 1, 1, lastRow - headerRow, headers.length).getValues();
    const records = data
      .filter(row => row.some(cell => cell !== '' && cell !== null))
      .map(row => {
        const obj = {};
        headers.forEach((h, i) => {
          if (h) obj[h] = row[i];
        });
        return obj;
      });

    return jsonResponse_({ ok: true, headerRow, headers, records });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse_({ ok: false, error: 'No existe la pestaña: ' + SHEET_NAME });
    }

    const { headerRow, headers } = getHeaderInfo_(sheet);

    const newRow = headers.map(header => {
      if (!header) return '';
      if (Object.prototype.hasOwnProperty.call(payload, header)) {
        return payload[header];
      }
      const norm = normalize_(header);
      for (const key in payload) {
        if (normalize_(key) === norm) return payload[key];
      }
      return '';
    });

    const targetRow = Math.max(sheet.getLastRow() + 1, headerRow + 1);
    sheet.getRange(targetRow, 1, 1, newRow.length).setValues([newRow]);

    return jsonResponse_({ ok: true, row: targetRow });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  }
}

function normalize_(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
