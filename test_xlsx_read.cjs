const fs = require('fs');
const XLSX = require('C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/node_modules/xlsx');

const buf = fs.readFileSync('C:/Users/USER/Desktop/0. CHEA Rotha/All Project/Data/SNTB 30MWH/21-June-2026_unzipped/21-June-2026/ActivePower_ReactivePower_2026-06-21_20260622001254.xlsx');

try {
  const wb = XLSX.read(buf, { type: 'buffer', cellDates: false, raw: true });
  console.log("SUCCESS! Sheet count: " + wb.SheetNames.length);
} catch (e) {
  console.error("XLSX READ ERROR:", e);
}
