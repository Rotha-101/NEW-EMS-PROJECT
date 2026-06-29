const fs = require('fs');
const file = 'C:/Users/USER/Desktop/0. CHEA Rotha/ESS_Project_V0.1-main - Copy/src/lib/exportGraphs.ts';
let code = fs.readFileSync(file, 'utf8');

code = code.replace(
  /const plants = project === 'SNTL400' \? \['plant1', 'plant2'\] : \['plant1', 'plant2', 'plant3'\];/,
  "const isBessProject = typeof project === 'string' && (project.startsWith('SNTB') || project.startsWith('SNTV') || project.startsWith('SNTD') || project.startsWith('SNTZ') || project.startsWith('MSGP'));\n  const plants = isBessProject ? ['plant1'] : project === 'SNTL400' ? ['plant1', 'plant2'] : ['plant1', 'plant2', 'plant3'];"
);

code = code.replace(
  /if \(project === 'SNTL400'\) \{([\s\S]*?)\} else \{([\s\S]*?)\}/,
  "if (isBessProject) {\n    addMetricGraphs('soc_p', 'Figure 1 - Active Power & SOC');\n    addMetricGraphs('qv_v', 'Figure 2 - Voltage & Reactive Power');\n  } else if (project === 'SNTL400') {} else {}"
);

fs.writeFileSync(file, code);
console.log('Fixed exportGraphs.ts');
