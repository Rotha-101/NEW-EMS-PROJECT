const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/src/lib/mock-data.ts';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /const pTotal3 = project === 'SNTL400' \? Array\(numPoints\)\.fill\(0\) : makeP\(1, 0\.62\);/,
  "const pTotal3 = ((typeof project === 'string' && (project.startsWith('SNTB') || project.startsWith('SNTV') || project.startsWith('SNTD') || project.startsWith('SNTZ') || project.startsWith('MSGP'))) || project === 'SNTL400') ? Array(numPoints).fill(0) : makeP(1, 0.62);"
);

fs.writeFileSync(file, code);
console.log('Fixed mock-data.ts');
