const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/src/components/DailyEvaluationGraph.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /const isPQ\s*=\s*fname\.includes\('p_q'\) \|\| fname\.includes\('-p_q-'\) \|\| fname\.includes\('activepower-reactivepower'\);/,
  "parsedData.processedFiles.push(fname);\n          const isPQ   = fname.includes('p_q') || fname.includes('-p_q-') || fname.includes('activepower_reactivepower') || pTotalIdx !== -1;"
);

fs.writeFileSync(file, code);
console.log("Fixed isPQ");
