const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/src/components/DailyEvaluationGraph.tsx';
let code = fs.readFileSync(file, 'utf8');

const replacement = `        const plants: ('plant1' | 'plant2' | 'plant3')[] = ['plant1', 'plant2', 'plant3'];
        for (const p of plants) {
          forwardFillArray(parsedData.pTotal[p]);
          forwardFillArray(parsedData.qTotal[p]);
          forwardFillArray(parsedData.soc[p]);
          forwardFillArray(parsedData.freq[p]);
        }

        // Warning if P Total is completely missing
        const hasPTotal = plants.some(p => parsedData.pTotal[p].some(v => !isNaN(v)));
        if (!hasPTotal) {
          setErrorMessage("Warning: No Active Power (P Total) data found! Please ensure you upload the 'ActivePower_ReactivePower' file so P Total can be calculated.");
        } else {
          setErrorMessage("");
        }`;

code = code.replace(
  /        const plants: \('plant1' \| 'plant2' \| 'plant3'\)\[\] = \['plant1', 'plant2', 'plant3'\];\n        for \(const p of plants\) \{\n          forwardFillArray\(parsedData\.pTotal\[p\]\);\n          forwardFillArray\(parsedData\.qTotal\[p\]\);\n          forwardFillArray\(parsedData\.soc\[p\]\);\n          forwardFillArray\(parsedData\.freq\[p\]\);\n        \}/,
  replacement
);

fs.writeFileSync(file, code);
