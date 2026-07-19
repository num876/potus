const fs = require('fs');
let content = fs.readFileSync('C:/Users/44737/.gemini/antigravity/scratch/potus-sim/lib/branches-loyalist.ts', 'utf8');
content = content.replace(/(?<=[a-zA-Z])'(?=[a-zA-Z])/g, "\\'");
fs.writeFileSync('C:/Users/44737/.gemini/antigravity/scratch/potus-sim/lib/branches-loyalist.ts', content);
