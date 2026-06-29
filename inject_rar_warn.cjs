const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/src/lib/audit-engine.js';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /if \(!f\.extraction\) continue;/g,
  'if (!f.extraction) { console.warn("EXTRACTION FAILED FOR RAR ENTRY:", hdr.name); continue; }'
);

fs.writeFileSync(file, code);
