// All the scripts share one global scope, so a name used twice at the top level breaks the game.
// This joins them in page order and checks the lot parses: node check.js
const fs=require('fs'),vm=require('vm');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
new vm.Script(files.map(f=>fs.readFileSync(f,'utf8')).join('\n;\n'),{filename:'all.js'});
console.log(files.length+' scripts OK');
