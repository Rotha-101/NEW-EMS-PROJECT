const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/src/components/DailyEvaluationGraph.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /<div style={{ position: 'fixed', top: 100, left: 20, zIndex: 9999, background: 'rgba\(0,0,0,0\.8\)', color: 'lime', padding: '10px', fontFamily: 'monospace', maxWidth: '400px', wordWrap: 'break-word', pointerEvents: 'none' }}>[\s\S]*?<\/div>\s*<\/div>/,
  ""
);

fs.writeFileSync(file, code);
console.log("Removed debug overlay");
