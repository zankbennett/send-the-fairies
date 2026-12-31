// Bundles everything into one file: node build.js
// Writes send-the-fairies.html (to pass around) and dist/index.html (what gets deployed),
// with share.jpg, the picture people see when the link is shared, and the little icons for browser tabs and phones.
const fs=require('fs');let h=fs.readFileSync('index.html','utf8');
h=h.replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+fs.readFileSync(f,'utf8').replace(/<\/script/g,'<\\/script')+'</script>');
fs.writeFileSync('send-the-fairies.html',h);
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');fs.writeFileSync('dist/index.html',h);for(const f of ['share.jpg','favicon.ico','favicon.svg','apple-touch-icon.png'])fs.copyFileSync(f,'dist/'+f);console.log(h.length);
