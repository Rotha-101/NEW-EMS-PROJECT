const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/src/components/DailyEvaluationGraph.tsx';
let code = fs.readFileSync(file, 'utf8');

const debugCode = `
      <div style={{ position: 'fixed', top: 100, left: 20, zIndex: 9999, background: 'rgba(0,0,0,0.8)', color: 'lime', padding: '10px', fontFamily: 'monospace' }}>
        <div>P Total Valid: {evalData.pTotal.plant1 && evalData.pTotal.plant1.some(v => !isNaN(v)) ? 'YES' : 'NO'}</div>
        <div>P Total length: {evalData.pTotal.plant1 ? evalData.pTotal.plant1.length : 'undefined'}</div>
        <div>isNoData: {String(evalData.isNoData)}</div>
        <div>Project: {project}</div>
        <div>Q Total Valid: {evalData.qTotal.plant1 && evalData.qTotal.plant1.some(v => !isNaN(v)) ? 'YES' : 'NO'}</div>
        <div>First non-zero P: {evalData.pTotal.plant1 ? evalData.pTotal.plant1.find(v => !isNaN(v) && v !== 0) : 'none'}</div>
      </div>
`;

code = code.replace(/<div className="daily-evaluation-graph relative">/, '<div className="daily-evaluation-graph relative">' + debugCode);
fs.writeFileSync(file, code);
console.log("Done");
