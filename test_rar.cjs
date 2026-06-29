const fs = require('fs');
const unrar = require('C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/node_modules/unrar-js');
const rarFile = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/Data/SNTB 30MWH/21-June-2026.rar';

const buf = fs.readFileSync(rarFile);
const archive = unrar.createExtractorFromData({ data: new Uint8Array(buf) });
const extracted = archive.extract({
  files: (fileHeader) => {
    return /\.xlsx?$/i.test(fileHeader.name);
  }
});

const files = Array.from(extracted.files).map(f => {
  return { name: f.fileHeader.name, size: f.extraction ? f.extraction.length : 0 };
});

console.log('Extracted files:');
console.table(files);
