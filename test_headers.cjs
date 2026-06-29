const xlsx = require('C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/node_modules/xlsx');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/Data/temp_sntb/21-June-2026/21-June-2026/ActivePower_ReactivePower_2026-06-21_20260622001254.xlsx';
const wb = xlsx.readFile(file);
const sheet = wb.Sheets[wb.SheetNames[0]];
const aoa = xlsx.utils.sheet_to_json(sheet, { header: 1, raw: true, defval: null });

for (let i = 0; i < 5; i++) {
  console.log('Row ' + i + ':', aoa[i]);
}
