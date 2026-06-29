const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/src/components/SmartReport.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /<option value="plant2" className="bg-surface text-foreground">Plant 2<\/option>/,
  "{!(selectedProjectTemplate.startsWith('SNTB') || selectedProjectTemplate.startsWith('SNTV') || selectedProjectTemplate.startsWith('SNTZ') || selectedProjectTemplate.startsWith('SNTD') || selectedProjectTemplate.startsWith('MSGP')) && <option value=\"plant2\" className=\"bg-surface text-foreground\">Plant 2</option>}"
);

code = code.replace(
  /\{project !== 'SNTL 400' && \(/,
  "{project !== 'SNTL 400' && !(selectedProjectTemplate.startsWith('SNTB') || selectedProjectTemplate.startsWith('SNTV') || selectedProjectTemplate.startsWith('SNTZ') || selectedProjectTemplate.startsWith('SNTD') || selectedProjectTemplate.startsWith('MSGP')) && ("
);

fs.writeFileSync(file, code);
console.log('Fixed SmartReport.tsx plants dropdown');
