const ExcelJS = require('exceljs');

const POOL_COLUMNS = [
  ['Vehicle', 16],
  ['User', 27],
  ['Start Date / Time (Sri Lanka)', 28],
  ['End Date / Time (Sri Lanka)', 28],
  ['Reason', 44],
  ['Start Mileage (km)', 23],
  ['End Mileage (km)', 23],
  ['Mileage Gap (km)', 20],
  ['Trip Status', 22],
  ['Submitted By', 26]
];
const RENTAL_COLUMNS = [
  ['Vehicle', 16],
  ['User', 27],
  ['Checkout Date / Time (Sri Lanka)', 28],
  ['Return Date / Time (Sri Lanka)', 28],
  ['Reason', 44],
  ['Checkout Mileage (km)', 23],
  ['Return Mileage (km)', 23],
  ['Mileage Gap (km)', 20],
  ['Rental Status', 22],
  ['Return Recorded By', 26]
];
const READING_COLUMNS = [
  ['Date / Time (Sri Lanka)', 28],
  ['Vehicle', 16],
  ['User', 27],
  ['Reason', 44],
  ['Previous Mileage (km)', 23],
  ['Mileage (km)', 18],
  ['Mileage Gap (km)', 20],
  ['Submitted By', 26]
];
const headerRowNumber = 1;
const reasonColumnWidth = 42;
const colomboDateTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Colombo',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
});

const solidFill = argb => ({ type: 'pattern', pattern: 'solid', fgColor: { argb } });

const toColomboExcelDate = value => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return null;

  // Excel dates store a wall-clock time without a time zone.
  const parts = Object.fromEntries(colomboDateTime.formatToParts(date)
    .filter(part => part.type !== 'literal')
    .map(part => [part.type, Number(part.value)]));
  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second));
};

const displayUser = reading => reading.driverName
  ? `${reading.driverName} (Driver)`
  : reading.submittedByName || reading.submittedBy || 'Unknown User';

const createSheet = (workbook, name, columns, tabColor) => {
  const sheet = workbook.addWorksheet(name, {
    properties: { tabColor: { argb: tabColor } },
    views: [{ state: 'frozen', ySplit: headerRowNumber, showGridLines: false }]
  });
  sheet.columns = columns.map(([, width]) => ({ width }));
  const header = sheet.getRow(headerRowNumber);
  header.values = columns.map(([label]) => label);
  header.height = 32;
  header.eachCell(cell => {
    cell.fill = solidFill('FF17365D');
    cell.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
    cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
    cell.border = { right: { style: 'thin', color: { argb: 'FF7087A1' } } };
  });
  return sheet;
};

const addStyledRow = (sheet, values, { reasonColumn, dateColumns, mileageColumns, gapColumn }) => {
  const row = sheet.addRow(values);
  const reason = String(values[reasonColumn - 1] || '');
  const lines = reason.split(/\r\n|\r|\n/).reduce(
    (count, line) => count + Math.max(1, Math.ceil(line.length / reasonColumnWidth)), 0
  );
  row.height = Math.max(21, 6 + 14 * lines);
  const fill = solidFill((row.number - headerRowNumber) % 2 === 0 ? 'FFF1F5F9' : 'FFFFFFFF');
  row.eachCell({ includeEmpty: true }, (cell, index) => {
    cell.fill = fill;
    cell.font = {
      name: 'Arial', size: 10, bold: index === gapColumn,
      color: { argb: index === gapColumn ? 'FF17365D' : 'FF334155' }
    };
    cell.alignment = {
      vertical: 'middle',
      horizontal: mileageColumns.includes(index) ? 'right' : 'left',
      indent: 1,
      wrapText: index === reasonColumn
    };
  });
  for (const index of dateColumns) row.getCell(index).numFmt = 'dd mmm yyyy hh:mm:ss';
  for (const index of mileageColumns) {
    const cell = row.getCell(index);
    cell.numFmt = typeof cell.value === 'number' && !Number.isInteger(cell.value)
      ? '#,##0.0#######' : '#,##0';
  }
};

const appendStandardReading = (sheet, reading) => addStyledRow(sheet, [
  toColomboExcelDate(reading.readingDate),
  reading.vehicleId,
  displayUser(reading),
  reading.reason || null,
  reading.beforeMileage ?? null,
  reading.extractedMileage ?? null,
  reading.mileageGap ?? null,
  reading.submittedByName || 'Unknown User'
], { reasonColumn: 4, dateColumns: [1], mileageColumns: [5, 6, 7], gapColumn: 7 });

const appendTripReading = (sheet, reading, rental) => {
  const completed = reading.meterType === 'in' && reading.previousReadingId != null;
  const startOnly = reading.meterType === 'out';
  let status = 'Reading only';
  if (completed) status = 'Completed';
  else if (startOnly) status = rental ? 'Checkout in selection' : 'Start in selection';
  else if (reading.meterType === 'in') status = rental ? 'Return only' : 'End only';
  addStyledRow(sheet, [
    reading.vehicleId,
    rental && completed
      ? reading.previousDriverName
        ? `${reading.previousDriverName} (Driver)`
        : reading.previousSubmittedByName || 'Unknown User'
      : displayUser(reading),
    toColomboExcelDate(completed ? reading.previousReadingDate : startOnly ? reading.readingDate : null),
    toColomboExcelDate(startOnly ? null : reading.readingDate),
    rental && completed ? reading.previousReason || reading.reason || null : reading.reason || null,
    completed ? reading.beforeMileage : startOnly ? reading.extractedMileage : null,
    startOnly ? null : reading.extractedMileage,
    completed ? reading.mileageGap : null,
    status,
    reading.submittedByName || 'Unknown User'
  ], { reasonColumn: 5, dateColumns: [3, 4], mileageColumns: [6, 7, 8], gapColumn: 8 });
};

const appendTrips = (sheet, readings, rental) => {
  const pairedOutIds = new Set(readings
    .filter(reading => reading.meterType === 'in' && reading.previousReadingId != null)
    .map(reading => reading.previousReadingId));
  for (const reading of readings) {
    if (reading.meterType === 'out' && pairedOutIds.has(String(reading._id))) continue;
    appendTripReading(sheet, reading, rental);
  }
};

const createReadingsWorkbook = () => {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'AutoInsights';
  const sheets = {
    pool: createSheet(workbook, 'Pool Vehicles', POOL_COLUMNS, 'FF2563EB'),
    personal: createSheet(workbook, 'Personal Vehicles', READING_COLUMNS, 'FF16A34A'),
    company: createSheet(workbook, 'Company Vehicles', READING_COLUMNS, 'FFF59E0B'),
    rental: createSheet(workbook, 'Rental Vehicles', RENTAL_COLUMNS, 'FF9333EA')
  };
  const poolReadings = [];
  const rentalReadings = [];
  let unclassifiedSheet;

  const appendReadings = readings => {
    for (const reading of readings) {
      if (reading.isRental === true) {
        rentalReadings.push(reading);
      } else if (reading.ownership === 'pool') {
        poolReadings.push(reading);
      } else if (sheets[reading.ownership]) {
        appendStandardReading(sheets[reading.ownership], reading);
      } else {
        // Keep readings whose vehicle was deleted or cannot be classified.
        unclassifiedSheet ||= createSheet(workbook, 'Unclassified', READING_COLUMNS, 'FF64748B');
        appendStandardReading(unclassifiedSheet, reading);
      }
    }
  };

  const writeBuffer = () => {
    appendTrips(sheets.pool, poolReadings, false);
    appendTrips(sheets.rental, rentalReadings, true);
    for (const sheet of workbook.worksheets) {
      sheet.autoFilter = {
        from: { row: headerRowNumber, column: 1 },
        to: { row: Math.max(headerRowNumber, sheet.rowCount), column: sheet.columnCount }
      };
    }
    return workbook.xlsx.writeBuffer();
  };

  return { appendReadings, writeBuffer };
};

module.exports = createReadingsWorkbook;
