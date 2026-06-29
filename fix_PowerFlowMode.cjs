const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/src/powerflow/PowerFlowMode.tsx';
let code = fs.readFileSync(file, 'utf8');

const replacement = `        if (isBessProject) {
          const pName = typeof project === 'string' ? project : '';
          const numSacu = pName.startsWith('SNTB') ? 13 : pName.startsWith('SNTV') ? 8 : pName.startsWith('SNTD') ? 8 : pName.startsWith('MSGP') ? 4 : pName.startsWith('SNTZ') ? 2 : 10;
          SPPC1_SACU = Array.from({length: numSacu}, (_, i) => i + 1);
        } else if (project === 'SNTL400') {`;

code = code.replace(/if \(project === 'SNTL400'\) \{/, replacement);

fs.writeFileSync(file, code);
console.log('Fixed PowerFlowMode.tsx');
