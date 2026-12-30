// Bundles everything into one file: node build.js
// Writes send-the-fairies.html (to pass around) and dist/index.html (what gets deployed).
const fs=require('fs');let h=fs.readFileSync('index.html','utf8');
h=h.replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+fs.readFileSync(f,'utf8').replace(/<\/script/g,'<\\/script')+'</script>');
fs.writeFileSync('send-the-fairies.html',h);
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');fs.writeFileSync('dist/index.html',h);console.log(h.length);
