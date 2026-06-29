const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/src/components/DailyEvaluationGraph.tsx';
let code = fs.readFileSync(file, 'utf8');

// 1. Fix the Regex
code = code.replace(
  /const pTotalIdx\s*=\s*headerRow\.findIndex\(\(h: string\) => h\.toLowerCase\(\)\.includes\('plant_system'\) &&\s*h\.toLowerCase\(\)\.includes\('active'\)\);/,
  "const pTotalIdx  = headerRow.findIndex((h: string) => { const lower = h.toLowerCase().replace(/[^a-z0-9]/g, ''); return lower.includes('activepower') || lower.includes('ptotal') || (lower.includes('active') && lower.includes('power') && !lower.includes('remote') && !lower.includes('command') && !lower.includes('limit')); });"
);

code = code.replace(
  /const qTotalIdx\s*=\s*headerRow\.findIndex\(\(h: string\) => h\.toLowerCase\(\)\.includes\('plant_system'\) &&\s*h\.toLowerCase\(\)\.includes\('reactive'\)\);/,
  "const qTotalIdx  = headerRow.findIndex((h: string) => { const lower = h.toLowerCase().replace(/[^a-z0-9]/g, ''); return lower.includes('reactivepower') || lower.includes('qtotal') || (lower.includes('reactive') && lower.includes('power') && !lower.includes('remote') && !lower.includes('command') && !lower.includes('limit')); });"
);

// 2. Add processedFiles array
code = code.replace(/const parsedData: any = \{/, 'const parsedData: any = { processedFiles: [],');

// 3. Push processed files
code = code.replace(/const isPQ\s*=\s*pTotalIdx !== -1/g, 'parsedData.processedFiles.push(fname);\n          const isPQ  = pTotalIdx !== -1');

// 4. Inject debug overlay safely at the very start of the return statement
const debugHtml = `
      <div style={{ position: 'fixed', top: 100, left: 20, zIndex: 9999, background: 'rgba(0,0,0,0.8)', color: 'lime', padding: '10px', fontFamily: 'monospace', maxWidth: '400px', wordWrap: 'break-word', pointerEvents: 'none' }}>
        <div>P Total Valid: {evalData?.pTotal?.plant1?.some(v => !isNaN(v)) ? 'YES' : 'NO'}</div>
        <div>P Total Length: {evalData?.pTotal?.plant1?.length}</div>
        <div>Processed Files: {evalData?.processedFiles?.join(', ') || 'none'}</div>
      </div>
`;
code = code.replace(
  /<section className="flex-1 min-h-0 bg-panel border border-border-v rounded-sm flex flex-col relative\s*overflow-hidden">/,
  '<section className="flex-1 min-h-0 bg-panel border border-border-v rounded-sm flex flex-col relative overflow-hidden">\n' + debugHtml
);

fs.writeFileSync(file, code);
console.log("Fix applied");
