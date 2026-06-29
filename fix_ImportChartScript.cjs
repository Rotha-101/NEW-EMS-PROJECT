const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/src/components/ImportChartScript.tsx';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /const isSNTL400 = project === "SNTL400";/,
  "const isBessProject = typeof project === 'string' && (project.startsWith('SNTB') || project.startsWith('SNTV') || project.startsWith('SNTD') || project.startsWith('SNTZ') || project.startsWith('MSGP'));\n    const isSNTL400 = project === 'SNTL400';\n    const plantsSuffix = isBessProject ? '' : isSNTL400 ? ', plant2' : ', plant2, plant3';"
);

code = code.replace(/\$\{isSNTL400 \? "" : ", plant3"\} \}/g, '${plantsSuffix} }');

const generatePlantVars = `  const p2 = isBessProject ? [] : data.pTotal?.plant2 || [];
  const p3 = (isBessProject || isSNTL400) ? [] : data.pTotal?.plant3 || [];
  const freq2 = isBessProject ? [] : data.freq?.plant2 || [];
  const freq3 = (isBessProject || isSNTL400) ? [] : data.freq?.plant3 || [];
  const soc2 = isBessProject ? [] : data.soc?.plant2 || [];
  const soc3 = (isBessProject || isSNTL400) ? [] : data.soc?.plant3 || [];
  const cmdP2 = isBessProject ? [] : data.cmdP?.plant2 || [];
  const cmdP3 = (isBessProject || isSNTL400) ? [] : data.cmdP?.plant3 || [];
  const remP2 = isBessProject ? [] : data.remoteP?.plant2 || [];
  const remP3 = (isBessProject || isSNTL400) ? [] : data.remoteP?.plant3 || [];`;

code = code.replace(
  /const p2 = data\.pTotal\?\.plant2 \|\| \[\];\$\{isSNTL400 \? "" : "\\n  const p3 = data\.pTotal\?\.plant3 \|\| \[\];"\}[\s\S]*const remP2 = data\.remoteP\?\.plant2 \|\| \[\];\$\{isSNTL400 \? "" : "\\n  const remP3 = data\.remoteP\?\.plant3 \|\| \[\];"\}/,
  generatePlantVars
);

fs.writeFileSync(file, code);
console.log('Fixed ImportChartScript.tsx');
