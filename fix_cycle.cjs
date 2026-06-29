const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/src/lib/cycle-utils.ts';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /Average_Total_Plant_Cycle:\s*proj\s*===\s*'SNTL400'\s*\?\s*\(p1\s*\+\s*p2\)\s*\/\s*2\s*:\s*\(p1\s*\+\s*p2\s*\+\s*p3\)\s*\/\s*3,/,
  "Average_Total_Plant_Cycle: (typeof proj === 'string' && (proj.startsWith('SNTB') || proj.startsWith('SNTV') || proj.startsWith('SNTD') || proj.startsWith('SNTZ') || proj.startsWith('MSGP'))) ? p1 : (proj === 'SNTL400' ? (p1 + p2) / 2 : (p1 + p2 + p3) / 3),"
);

code = code.replace(
  /Average_Daily_Cycle:\s*i\s*>\s*0\s*\?\s*\(proj\s*===\s*'SNTL400'\s*\?\s*\(0\.42\s*\+\s*0\.38\)\s*\/\s*2\s*:\s*\(0\.42\s*\+\s*0\.38\s*\+\s*0\.48\)\s*\/\s*3\)\s*:\s*null,/,
  "Average_Daily_Cycle: i > 0 ? ((typeof proj === 'string' && (proj.startsWith('SNTB') || proj.startsWith('SNTV') || proj.startsWith('SNTD') || proj.startsWith('SNTZ') || proj.startsWith('MSGP'))) ? 0.42 : (proj === 'SNTL400' ? (0.42 + 0.38) / 2 : (0.42 + 0.38 + 0.48) / 3)) : null,"
);

fs.writeFileSync(file, code);
console.log('Fixed cycle-utils.ts');
