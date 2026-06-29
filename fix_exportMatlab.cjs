const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/src/lib/exportMatlab.ts';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /const plants = project === 'SNTL400' \? \['plant1', 'plant2'\] : \['plant1', 'plant2', 'plant3'\];/,
  "const isBessProject = typeof project === 'string' && (project.startsWith('SNTB') || project.startsWith('SNTV') || project.startsWith('SNTD') || project.startsWith('SNTZ') || project.startsWith('MSGP'));\n  const plants = isBessProject ? ['plant1'] : project === 'SNTL400' ? ['plant1', 'plant2'] : ['plant1', 'plant2', 'plant3'];"
);

fs.writeFileSync(file, code);
console.log('Fixed exportMatlab.ts');
