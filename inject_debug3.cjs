const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/src/components/DailyEvaluationGraph.tsx';
let code = fs.readFileSync(file, 'utf8');

const debugCode = `
      <div style={{ position: 'fixed', top: 100, left: 20, zIndex: 9999, background: 'rgba(0,0,0,0.8)', color: 'lime', padding: '10px', fontFamily: 'monospace', maxWidth: '400px', wordWrap: 'break-word' }}>
        <div>P Total Valid: {evalData.pTotal.plant1 && evalData.pTotal.plant1.some(v => !isNaN(v)) ? 'YES' : 'NO'}</div>
        <div>P Total Length: {evalData.pTotal.plant1 ? evalData.pTotal.plant1.length : 'undefined'}</div>
        <div>Processed Files: {evalData.processedFiles ? evalData.processedFiles.join(', ') : 'none'}</div>
      </div>
`;

code = code.replace(/<div className="daily-evaluation-graph relative">/, '<div className="daily-evaluation-graph relative">' + debugCode);

code = code.replace(/const parsedData: any = \{/g, 'const parsedData: any = { processedFiles: [],');
code = code.replace(/const isPQ\s*=\s*pTotalIdx !== -1/g, 'parsedData.processedFiles.push(fname);\n          const isPQ  = pTotalIdx !== -1');

fs.writeFileSync(file, code);
console.log("Done");
