const test = require('node:test');
const assert = require('node:assert/strict');
const ExcelJS = require('exceljs');
const createReadingsWorkbook = require('./readingsWorkbook');

test('exports ownership and rental sheets with completed trip mileage gaps', async () => {
  const report = createReadingsWorkbook();
  const base = {
    vehicleId: 'KV-5239', ownership: 'pool', driverName: 'Ranjith',
    submittedByName: 'Ranjith', reason: 'Site visit', isRental: false
  };

  // The export API supplies readings in descending order and in batches.
  report.appendReadings([{
    ...base, _id: 'return-1', meterType: 'in',
    readingDate: '2026-11-30T04:39:27.000Z', extractedMileage: 120,
    beforeMileage: 100, mileageGap: 20, previousReadingId: 'start-1',
    previousReadingDate: '2026-11-30T04:33:52.000Z'
  }]);
  report.appendReadings([
    { ...base, _id: 'start-1', meterType: 'out', readingDate: '2026-11-30T04:33:52.000Z', extractedMileage: 100 },
    { ...base, _id: 'start-2', meterType: 'out', readingDate: '2026-11-29T04:33:52.000Z', extractedMileage: 90 },
    { ...base, _id: 'rental-return', isRental: true, meterType: 'in', driverName: '', submittedByName: 'Senindie', previousSubmittedByName: 'Akindu', previousReason: 'Rental pickup', readingDate: '2026-11-25T10:00:00.000Z', extractedMileage: 210, beforeMileage: 200, mileageGap: 10, previousReadingId: 'rental-start', previousReadingDate: '2026-11-25T09:00:00.000Z' },
    { ...base, _id: 'rental-start', isRental: true, meterType: 'out', driverName: '', submittedByName: 'Akindu', readingDate: '2026-11-25T09:00:00.000Z', extractedMileage: 200 },
    { vehicleId: 'CB-2000', ownership: 'company', isRental: true, _id: 'other-rental-start', meterType: 'out', submittedByName: 'Pasana', readingDate: '2026-11-24T09:00:00.000Z', extractedMileage: 300 },
    { vehicleId: 'CA-1000', ownership: 'personal', submittedByName: 'Akindu', readingDate: '2026-11-30T04:00:00.000Z', extractedMileage: 500, beforeMileage: 450, mileageGap: 50 },
    { vehicleId: 'CB-2000', ownership: 'company', submittedByName: 'Senindie', readingDate: '2026-11-30T04:00:00.000Z', extractedMileage: 900, beforeMileage: 870, mileageGap: 30 }
  ]);

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(await report.writeBuffer());
  assert.deepEqual(workbook.worksheets.map(sheet => sheet.name), [
    'Pool Vehicles', 'Personal Vehicles', 'Company Vehicles', 'Rental Vehicles'
  ]);

  const pool = workbook.getWorksheet('Pool Vehicles');
  assert.equal(pool.rowCount, 3);
  assert.equal(pool.getCell('H1').value, 'Mileage Gap (km)');
  assert.equal(pool.getCell('C2').value.toISOString(), '2026-11-30T10:03:52.000Z');
  assert.equal(pool.getCell('D2').value.toISOString(), '2026-11-30T10:09:27.000Z');
  assert.equal(pool.getCell('F2').value, 100);
  assert.equal(pool.getCell('G2').value, 120);
  assert.equal(pool.getCell('H2').value, 20);
  assert.equal(pool.getCell('I2').value, 'Completed');
  assert.equal(pool.getCell('I3').value, 'Start in selection');
  assert.equal(pool.getCell('G3').value, null);

  const rental = workbook.getWorksheet('Rental Vehicles');
  assert.equal(rental.rowCount, 3);
  assert.equal(rental.getCell('B2').value, 'Akindu');
  assert.equal(rental.getCell('E2').value, 'Rental pickup');
  assert.equal(rental.getCell('F2').value, 200);
  assert.equal(rental.getCell('G2').value, 210);
  assert.equal(rental.getCell('H2').value, 10);
  assert.equal(rental.getCell('J2').value, 'Senindie');
  assert.equal(rental.getCell('I3').value, 'Checkout in selection');
  assert.equal(rental.getCell('B3').value, 'Pasana');

  const personal = workbook.getWorksheet('Personal Vehicles');
  const company = workbook.getWorksheet('Company Vehicles');
  assert.equal(personal.rowCount, 2);
  assert.equal(company.rowCount, 2);
  assert.equal(personal.getCell('G2').value, 50);
  assert.equal(company.getCell('G2').value, 30);
  assert.equal(pool.getCell('A1').value, 'Vehicle');
  assert.equal(personal.getCell('A1').value, 'Date / Time (Sri Lanka)');
});
