const fs = require('fs');
const unrar = require('C:/Users/USER/Desktop/0. CHEA Rotha/All Project/ESS_Project_V0.1-main - Copy/node_modules/unrar-js');
const rarFile = 'C:/Users/USER/Desktop/0. CHEA Rotha/All Project/Data/SNTB 30MWH/21-June-2026.rar';
const buf = fs.readFileSync(rarFile);

async function test() {
  const extractor = await unrar.createExtractorFromData({ data: buf });
  const extracted = extractor.extract({ files: (f) => true });
  for (const f of extracted.files) {
    console.log("Extracted: " + f.fileHeader.name + " | Has extraction: " + !!f.extraction);
  }
}
test();
