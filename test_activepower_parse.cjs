const fs = require('fs');
const path = require('path');
const XLSX = require('C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/node_modules/xlsx');

const dir = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/Data/SNTB 30MWH/21-June-2026_unzipped/21-June-2026';
const files = fs.readdirSync(dir).filter(f => f.includes('ActivePower_ReactivePower')).map(f => ({
  file: { name: f, arrayBuffer: async () => fs.readFileSync(path.join(dir, f)) },
  path: f
}));

async function testParse() {
  const file = files[0];
  const buf = await file.file.arrayBuffer();
  const wb = XLSX.read(buf, { type: 'buffer', cellDates: false, raw: true });
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const aoa = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: true, defval: null });
  
  let headerRowIdx = -1;
  let headerRow = [];
  for (let ri = 0; ri < Math.min(8, aoa.length); ri++) {
    const row = aoa[ri];
    if (!row) continue;
    const rowStrs = row.map(c => c == null ? '' : String(c).trim());
    if (rowStrs.some(s => /^(time|datetime|date\/time|start time)$/i.test(s.replace(/\s+/g, '')))) {
      headerRowIdx = ri;
      headerRow = rowStrs;
      break;
    }
  }

  const pTotalIdx = headerRow.findIndex(h => { 
    const lower = h.toLowerCase().replace(/[^a-z0-9]/g, ''); 
    return lower.includes('activepower') || lower.includes('ptotal') || (lower.includes('active') && lower.includes('power') && !lower.includes('remote') && !lower.includes('command') && !lower.includes('limit')); 
  });
  
  const qTotalIdx = headerRow.findIndex(h => { 
    const lower = h.toLowerCase().replace(/[^a-z0-9]/g, ''); 
    return lower.includes('reactivepower') || lower.includes('qtotal') || (lower.includes('reactive') && lower.includes('power') && !lower.includes('remote') && !lower.includes('command') && !lower.includes('limit')); 
  });

  const isPQ = file.file.name.includes('p_q') || file.file.name.includes('-p_q-') || file.file.name.toLowerCase().includes('activepower_reactivepower') || pTotalIdx !== -1;

  console.log("File:", file.file.name);
  console.log("Header Row Index:", headerRowIdx);
  console.log("Header Row:", headerRow);
  console.log("pTotalIdx:", pTotalIdx, "(expected: 1)");
  console.log("qTotalIdx:", qTotalIdx, "(expected: 2)");
  console.log("isPQ:", isPQ);

  console.log("--- First 5 rows of data ---");
  for (let i = headerRowIdx + 1; i < headerRowIdx + 6; i++) {
    console.log("Raw Row", i, ":", aoa[i]);
    const p = aoa[i][pTotalIdx];
    const safeP = (p == null || p === '' || p === '--') ? NaN : parseFloat(p) * 0.001;
    console.log("  => Extracted P Total (MW):", safeP);
  }
}

testParse();
