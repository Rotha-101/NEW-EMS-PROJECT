const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/src/components/SmartReport.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /<option value="SNTL400">SNTL400<\/option>/,
  '<option value="SNTL400">SNTL400</option>\n                  <option value="SNTB">SNTB 30MWH</option>\n                  <option value="SNTV">SNTV 12MWH</option>\n                  <option value="SNTZ">SNTZ 3MWH</option>\n                  <option value="SNTD_DMF">SNTD-DMF 18MWH</option>\n                  <option value="MSGP">MSGP 14MWH</option>'
);

fs.writeFileSync(file, code);
console.log('Fixed SmartReport.tsx dropdown');
