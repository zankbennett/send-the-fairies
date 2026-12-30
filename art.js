'use strict';
const TAU=Math.PI*2, GROUND=800;
const FAIRIES=[
  {name:'Trixie',trick:'dashes straight ahead',skin:'#f3b48f',hair:'#ff4fb0',top:'#7dffea',skirt:'#ff9be0',wing:['#ff8ff0','#7de9ff'],boot:'#d8ff3e',style:'buns'},
  {name:'Dolores',trick:'bursts into mirror balls',skin:'#8a5135',hair:'#e6e9ff',top:'#c9ccff',skirt:'#8f7bff',wing:['#ffffff','#9aa6ff'],boot:'#ffffff',style:'afro'},
  {name:'Bex',trick:'drops a shockwave of bass',skin:'#d99a6c',hair:'#3df5a0',top:'#23113f',skirt:'#b06bff',wing:['#5dff9e','#9a4dff'],boot:'#ff3fa4',style:'mohawk'},
  {name:'Ember',trick:'turns into a phoenix and rains fire',skin:'#c47a52',hair:'#ff5a1f',top:'#ffd23e',skirt:'#ff4a3d',wing:['#ffcf4a','#ff3d6e'],boot:'#ffb03e',style:'long'}];
const LED=['#ff3fa4','#7dffea','#d8ff3e','#a06bff','#ffb03e'];

const glows={};
function glow(c,x,y,r,col,a=1){if(col.length===4)col='#'+col[1]+col[1]+col[2]+col[2]+col[3]+col[3];let g=glows[col];if(!g){g=glows[col]=document.createElement('canvas');g.width=g.height=64;const q=g.getContext('2d'),d=q.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,col);d.addColorStop(.3,col+'88');d.addColorStop(1,col+'00');q.fillStyle=d;q.fillRect(0,0,64,64)}
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=Math.max(0,Math.min(1,a));c.drawImage(g,x-r,y-r,r*2,r*2);c.restore()}
function circ(c,x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fill()}
function poly(c,p,f){c.fillStyle=f;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()}
function line(c,p,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}
function rr(c,x,y,w,h,r,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}

const INK='#2a1238';
const shade=(h,f)=>{const n=parseInt(h.slice(1),16),q=v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)));return`rgb(${q(n>>16)},${q(n>>8&255)},${q(n&255)})`};
function limb(c,p,col,w){line(c,p,INK,w+1.8);line(c,p,shade(col,-.16),w);line(c,p.map(q=>[q[0]-w*.14,q[1]-w*.1]),col,w*.62)}
function wings(c,cols,flap,s=1,style='butterfly'){
  for(const d of[-1,1]){c.save();c.scale(d*s*(.66+.34*flap),s);
    const g=c.createLinearGradient(0,-50,60,20);g.addColorStop(0,cols[0]);g.addColorStop(.55,shade(cols[1],.45));g.addColorStop(1,cols[1]);
    const up=new Path2D(style==='dragonfly'?'M2-16C16-40 52-66 72-58C78-50 46-22 2-13Z':style==='moth'?'M2-15C10-50 40-70 66-60C58-52 66-44 58-38C62-30 50-24 44-20C30-12 14-10 2-12Z':style==='flame'?'M2-14C8-40 20-48 22-70C32-60 34-54 38-46C44-52 52-58 60-56C54-46 58-36 48-30C54-28 56-22 60-18C40-8 20-8 2-12Z':'M2-14C14-62 62-70 62-38C60-16 26-8 2-12Z'),
      lo=new Path2D(style==='dragonfly'?'M2-12C26-14 60-8 66 4C56 12 24 4 2-8Z':style==='moth'?'M2-11C22-12 42-6 44 6C36 6 40 14 34 16C34 26 26 34 22 40C20 26 8 10 2-8Z':style==='flame'?'M2-10C22-10 44-4 50 10C40 8 38 14 36 24C28 18 12 8 2-7Z':'M2-11C30-10 54 4 42 22C28 36 8 12 2-8Z');
    for(const p of[lo,up]){c.globalAlpha=.86;c.fillStyle=g;c.fill(p);c.save();c.clip(p);c.globalAlpha=.6;c.strokeStyle='#fff';c.lineWidth=.9;
        const v=p===up?[[66,-60],[62,-48],[60,-34],[48,-20],[30,-62]]:[[50,2],[46,14],[34,26],[20,34]];
        for(const[x,y]of v){c.beginPath();c.moveTo(3,-13);c.quadraticCurveTo(x*.45,y*.75-4,x,y);c.stroke()}
        for(const r of[28,44]){c.beginPath();c.arc(2,-12,r,-1.6,1.4);c.stroke()}
        c.globalAlpha=.8;if(style==='moth'&&p===up){circ(c,42,-44,8,INK);circ(c,42,-44,5.5,'#d8ff3e');circ(c,42,-44,2.4,INK)}else for(let i=0;i<6;i++)circ(c,(p===up?50:38)-i*3,(p===up?-54:22)+i*(p===up?7:-4.5),1.7,'#fff');c.restore();
      c.globalAlpha=1;c.strokeStyle=shade(cols[0],-.35);c.lineWidth=1.8;c.stroke(p)}
    c.restore()}
}
function fluff(c,x,y,col,n=4){for(let i=0;i<n;i++)for(const q of[-1,0,1])circ(c,x+q*4.2,y+i*3.6,4.3+(i%2)*.5,INK);for(let i=0;i<n;i++)for(const q of[-1,0,1])circ(c,x+q*4,y+i*3.6,3.9,shade(col,q<0?.35:q?-.18:.05));for(let i=0;i<n*2;i++)line(c,[[x-6+(i*5)%12,y+(i*3.1)%(n*3.4)],[x-7+(i*5)%12,y+2.6+(i*3.1)%(n*3.4)]],shade(col,.6),.8)}
const heart=(c,x,y,s,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(x,y+s);c.bezierCurveTo(x-s*1.7,y-s*.2,x-s*.8,y-s*1.3,x,y-s*.4);c.bezierCurveTo(x+s*.8,y-s*1.3,x+s*1.7,y-s*.2,x,y+s);c.fill()};
const flower=(c,x,y,r,f)=>{for(let i=0;i<5;i++)circ(c,x+Math.cos(i*1.257)*r*.7,y+Math.sin(i*1.257)*r*.7,r*.58,f);circ(c,x,y,r*.42,'#ffe27a')};
// Adult raver in fairy costume. Origin at the hips; feet at +44 before scaling.
const FSCALE=1.22, FEET=44*FSCALE;
function fairy(c,k,t,pose='dance',beat=0){
  const F=FAIRIES[k],b=Math.sin(beat*Math.PI),fly=pose==='fly',dizzy=pose==='dizzy',sit=pose==='sit',sw=fly||dizzy?0:b*3,st=['butterfly','dragonfly','moth','flame'][k];
  c.save();c.scale(FSCALE,FSCALE);c.lineCap='round';
  wings(c,F.wing,.5+.5*Math.sin(t*(fly?30:6)),1,st);
  const hx=sw,hy=-38,H=shade(F.hair,-.28),HL=shade(F.hair,.45),drag=fly?1:0;
  // hair behind the head, streaming in flight
  if(k===3){for(let i=-3;i<=3;i++){const w=Math.sin(t*9+i)*4;c.strokeStyle=i%2?F.hair:H;c.lineWidth=5;c.beginPath();c.moveTo(hx+i*2.6,hy-6);c.bezierCurveTo(hx+i*5,hy+14,hx+i*4-sw+w*.5,hy+28,hx+i*(4-drag*2)+w,hy+42+drag*14-Math.abs(i)*3);c.stroke()}for(const i of[-1,1])line(c,[[hx+i*9,hy+4],[hx+i*12-sw,hy+26]],HL,1.2)}
  if(k===1){for(let i=0;i<13;i++){const a=i/13*TAU;circ(c,hx+Math.cos(a)*13,hy-5+Math.sin(a)*13,7.6,INK)}for(let i=0;i<13;i++){const a=i/13*TAU;circ(c,hx+Math.cos(a)*13,hy-5+Math.sin(a)*13,6.8,i%2?F.hair:shade(F.hair,-.12))}circ(c,hx,hy-5,15,F.hair);for(let i=0;i<16;i++){const a=i*2.4,r=8+i%4*3.4;circ(c,hx+Math.cos(a)*r,hy-5+Math.sin(a)*r,1.1,LED[i%5])}}
  if(k===0)for(const d of[-1,1])for(let i=0;i<5;i++){const y=hy-4+i*8;circ(c,hx+d*(12+i*1.6)+Math.sin(t*7+i*.8)*i*.6,y,5.6-i*.5,INK);circ(c,hx+d*(12+i*1.6)+Math.sin(t*7+i*.8)*i*.6,y,4.8-i*.5,i%2?F.hair:'#a06bff')}
  if(k===2)line(c,[[hx,hy],[hx-1-sw,hy+20+drag*8]],H,8);
  // legs: fishnets, garter bands, fluffies, platforms
  const kick=fly||dizzy?5*Math.sin(t*9):b*4;
  for(const d of[-1,1]){const fx=d*(fly?5:10)+(fly||dizzy?d*kick*.6:0),lift=fly?-2:-Math.max(0,d*kick),kn=[d*8+sw*.4,13+lift*.6];
    limb(c,[[d*4.2,3],kn,[fx,30+lift]],F.skin,7.2);
    if(k===2||k===0){c.save();c.globalAlpha=.65;for(let i=0;i<5;i++){const y=5+i*4.2+lift*.5,x=d*(4.6+i*.9);line(c,[[x-3,y],[x+3,y+3.4]],k===2?INK:'#fff',.7);line(c,[[x+3,y],[x-3,y+3.4]],k===2?INK:'#fff',.7)}c.restore()}
    line(c,[[kn[0]-3.6,kn[1]-3],[kn[0]+3.6,kn[1]-3]],F.boot,1.8);
    rr(c,fx-7,34+lift,15,10,3,INK);rr(c,fx-6,34+lift,13,5,2,shade(F.boot,-.25));rr(c,fx-6.4,39.4+lift,14,1.7,1,LED[(k+2)%5]);fluff(c,fx,24+lift,F.boot,4)}
  // arms, kandi, hands, props
  const up=fly?[[9,-45],[6,-64]]:sit?[[17,-14],[30,-23]]:dizzy?[[17,-14],[13,-2]]:[[16,-28+b*4],[20,-49+b*7]];
  for(const d of[-1,1]){const e=[d*up[0][0]+sw,up[0][1]],h=[d*up[1][0]+sw,up[1][1]];limb(c,[[d*8+sw*.6,-22],e,h],F.skin,5.2);
    for(let i=0;i<5;i++){const q=.42+i*.12;circ(c,e[0]+(h[0]-e[0])*q,e[1]+(h[1]-e[1])*q,2.9,INK);circ(c,e[0]+(h[0]-e[0])*q,e[1]+(h[1]-e[1])*q,2.2,LED[(i+k)%5])}
    circ(c,h[0],h[1],3.6,INK);circ(c,h[0],h[1],2.8,F.skin);
    if(!sit&&!dizzy){const s=Math.sign(h[1]-e[1])||-1;for(const q of[-1,0,1])line(c,[h,[h[0]+q*2.1,h[1]+s*4.6]],F.skin,1.5);
      if(d>0&&k===3){c.save();c.translate(h[0],h[1]-3);c.rotate(.3+b*.2);for(let i=-3;i<=3;i++){c.save();c.rotate(i*.27);poly(c,[[-2,0],[-2.6,-18],[0,-22],[2.6,-18],[2,0]],i%2?'#ff4a3d':'#ffd23e');glow(c,0,-23,7,'#ffb03e',.9);c.restore()}c.restore()}
      else if(d>0){const col=['#7dffea','#ffffff','#5dff9e'][k];glow(c,h[0]+2,h[1]-10,17,col,.75);line(c,[[h[0],h[1]+2],[h[0]+4,h[1]-18]],col,4);line(c,[[h[0],h[1]],[h[0]+4,h[1]-17]],'#fff',1.6)}}}
  // torso and outfit
  const T=new Path2D(`M${-9+sw*.6}-25C${-10+sw*.5}-15-5-9-8 4L8 4C5-9 ${10+sw*.5}-15 ${9+sw*.6}-25Z`);
  c.strokeStyle=INK;c.lineWidth=2;c.stroke(T);c.fillStyle=F.skin;c.fill(T);c.save();c.clip(T);
  if(k===0){rr(c,-14,-25,28,13,2,F.top);line(c,[[-12,-13],[12,-13]],'#fff',2);heart(c,sw*.5,-19,3.2,'#ff2e7e');circ(c,0,-5,1.2,'#fff');rr(c,-14,-2,28,9,1,'#a06bff')}
  if(k===1)for(let i=-4;i<4;i++)for(let j=0;j<9;j++){const q=Math.sin(i*2.7+j*5.1+t*3);c.fillStyle=q>.6?'#fff':q>-.2?'#c9ccff':q>-.7?'#8f7bff':'#ff9bdc';c.fillRect(i*3.6+.4,-26+j*3.6,3.1,3.1)}
  if(k===2){rr(c,-14,-26,28,16,1,F.top);for(const d of[-1,1])line(c,[[d*9,-26],[0,-14],[d*8,-2]],'#5dff9e',1.7);circ(c,0,-14,2.8,'#fff');circ(c,0,-14,1.5,INK);rr(c,-14,-1,28,8,0,F.top)}
  if(k===3){rr(c,-14,-26,28,13,1,F.top);for(let i=0;i<9;i++)line(c,[[-9+i*2.3,-14],[-9+i*2.3+Math.sin(t*8+i)*.9,-6]],i%2?'#ff7a1f':'#ffd23e',1.4);circ(c,0,-20,2.6,'#ff3d6e');rr(c,-14,0,28,7,0,'#ff3d6e')}
  c.globalAlpha=.2;rr(c,3,-26,10,34,0,INK);c.restore();
  // skirts: tulle, mirrored panels, pleats, flame petals
  for(let L=0;L<3;L++){const w=20-L*3.6,y=15-L*4,n=k===3?7:9;c.globalAlpha=L?.92:1;c.fillStyle=k===2?(L%2?'#23113f':F.skirt):shade(F.skirt,L*.24-.12);c.strokeStyle=INK;c.lineWidth=L?.7:1.7;c.beginPath();c.moveTo(-7,0);
    for(let i=0;i<=n;i++){const x=-w+i*2*w/n,yy=y-Math.abs(i-n/2)*.9+Math.sin(t*5+i+L)*.8+b;if(k===3)c.lineTo(x,yy+(i%2?6:-3));else if(k===2)c.lineTo(x,yy+(i%2?0:2.5));else c.quadraticCurveTo(x-w/n,yy+4,x,yy)}c.lineTo(7,0);c.closePath();c.fill();c.stroke()}
  c.globalAlpha=1;for(let i=0;i<7;i++)circ(c,-13+i*4.4,8+(i%3)*3,.9,'#fff');
  rr(c,-8.5,-2,17,4,2,INK);rr(c,-7.5,-1.2,15,2.4,1,F.boot);if(k!==1){rr(c,1,-2.5,10,7,3,INK);rr(c,2,-1.6,8,5.2,2,LED[(k+1)%5]);line(c,[[3.5,.2],[8.5,.2]],INK,.8)}
  // neck, choker, necklace, head
  line(c,[[sw*.8,-31],[sw*.6,-24]],shade(F.skin,-.18),6);line(c,[[sw*.8-3.2,-28.5],[sw*.8+3.2,-28.5]],INK,2.2);circ(c,sw*.8,-27.5,1.3,'#d8ff3e');
  c.save();c.translate(hx,hy);if(dizzy)c.rotate(Math.sin(t*5)*.16);else c.rotate(sw*.025);
  for(const d of[-1,1]){poly(c,[[d*9,-3],[d*17.5,-8],[d*9.5,3.5]],INK);poly(c,[[d*9,-2],[d*15.6,-6.8],[d*9.5,2.6]],F.skin);circ(c,d*11,3,1.2,'#ffe27a')}
  const face=new Path2D('M-10.4-3C-10.6-15 10.6-15 10.4-3C10.4 4 5 11.6 0 11.6C-5 11.6-10.4 4-10.4-3Z');c.strokeStyle=INK;c.lineWidth=2;c.stroke(face);c.fillStyle=F.skin;c.fill(face);
  for(const d of[-1,1]){c.globalAlpha=.35;c.fillStyle='#ff3d6e';c.beginPath();c.ellipse(d*6.6,4,2.8,1.7,0,0,TAU);c.fill();c.globalAlpha=1}
  const blink=!fly&&Math.sin(t*1.7+k*2)>.985,big=fly?1.18:1;
  for(const d of[-1,1]){const x=d*4.5,y=-.6;
    c.fillStyle=F.wing[d>0?0:1]==='#ffffff'?'#8f7bff':F.wing[d>0?0:1];c.beginPath();c.ellipse(x,y-1.4,4.1,3.6,d*.15,0,TAU);c.fill();
    if(dizzy){c.strokeStyle=INK;c.lineWidth=1.2;c.beginPath();for(let i=0;i<20;i++){const a=i*.62+t*6,r=i*.17;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.stroke()}
    else if(blink)line(c,[[x-3,y],[x,y+1.2],[x+3,y]],INK,1.4);
    else{c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,3.1*big,3.2*big,0,0,TAU);c.fill();circ(c,x+.3,y+.1,2.1,['#ff2e9a','#5b6dff','#12a866','#d9480f'][k]);circ(c,x+.3,y+.1,1.2,'#12061f');circ(c,x-.5,y-.8,.75,'#fff');
      c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.arc(x,y+.2,3.3*big,Math.PI+.15,-.15);c.stroke();for(let i=0;i<3;i++)line(c,[[x+d*(1.6+i*.8),y-2.8+i*.7],[x+d*(3+i*1.3),y-5+i*1.1]],INK,.9)}
    line(c,[[x-d*2,y-5.6-(fly?1.4:0)],[x+d*2.6,y-6.2-(fly?1.6:0)]],k===1?'#59331f':H,1.3);
    for(let i=0;i<3;i++)circ(c,d*(4+i*1.7),4.2-i*.9,.75,i===1?'#fff':LED[(i+k)%5])}
  line(c,[[-.2,2],[-.9,3.6],[.6,3.9]],shade(F.skin,-.35),.9);
  if(k===0)for(let i=0;i<5;i++)circ(c,-2.4+i*1.2,1.2+(i%2),.35,'#a14f36');
  if(fly){c.fillStyle='#6d0f35';c.beginPath();c.ellipse(0,7.4,3.7,3.4,0,0,TAU);c.fill();rr(c,-2.4,4.5,4.8,1.4,.6,'#fff');c.fillStyle='#ff6f91';c.beginPath();c.ellipse(0,9.3,2.1,1.2,0,0,TAU);c.fill()}
  else if(dizzy){c.strokeStyle='#8e1446';c.lineWidth=1.4;c.beginPath();for(let i=0;i<=8;i++)c.lineTo(-3+i*.75,7.4+(i%2?.9:-.6));c.stroke()}
  else{c.fillStyle='#fff';c.beginPath();c.moveTo(-3.8,6);c.quadraticCurveTo(0,7,3.8,6);c.quadraticCurveTo(0,11,-3.8,6);c.fill();c.strokeStyle=['#e0266f','#a11a4f','#7a2bd1','#d3262b'][k];c.lineWidth=1.4;c.stroke()}
  // hair front and headwear
  c.fillStyle=F.hair;c.strokeStyle=INK;c.lineWidth=1.4;
  if(k===0){const p=new Path2D('M-11 0C-13-17 13-17 11 0C9-7 4-9 0-10C-3-6-8-6-11 0Z');c.stroke(p);c.fill(p);line(c,[[-7,-8],[-2,-11]],HL,1.4);for(const d of[-1,1]){circ(c,d*11,-13,7.2,INK);circ(c,d*11,-13,6.3,F.hair);c.strokeStyle=HL;c.lineWidth=1.1;c.beginPath();c.arc(d*11,-13,3.4,0,4.6);c.stroke()}for(let i=-2;i<=2;i++)flower(c,i*4.4,-11.6+Math.abs(i)*1.2,3.6,['#fff','#ffb03e','#7dffea'][Math.abs(i)])}
  if(k===1){const p=new Path2D('M-11-2C-12-15 12-15 11-2C7-9-7-9-11-2Z');c.fill(p);rr(c,-12,-12,24,5.4,2.5,INK);rr(c,-11,-11.2,22,3.8,2,'#c9ccff');for(let i=0;i<6;i++)rr(c,-10+i*3.5,-10.9,2.8,3.2,.5,(i+Math.floor(beat*2))%3?'#7dffea':'#fff')}
  if(k===2){c.globalAlpha=.5;c.fillStyle=H;c.fill(new Path2D('M-10.6-3C-11-15 11-15 10.6-3C8-9-8-9-10.6-3Z'));c.globalAlpha=1;for(let i=0;i<7;i++){const x=-9+i*3,h=20-Math.abs(i-3)*2.4+Math.sin(t*8+i)*1.2;poly(c,[[x-3,-9],[x*1.35-.4,-10-h],[x+3,-9]],INK);poly(c,[[x-2,-9],[x*1.35-.4,-8-h],[x+2,-9]],i%2?F.hair:'#b8ffd9')}rr(c,-11.5,-13,23,6.4,3,INK);for(const d of[-1,1]){circ(c,d*5.2,-9.8,4.8,'#8c6b3f');circ(c,d*5.2,-9.8,3.5,'#b06bff');line(c,[[d*5.2-1.6,-11],[d*5.2+.6,-11.8]],'#fff',1)}}
  if(k===3){const p=new Path2D('M-11.5 6C-15-19 15-19 11.5 6C10-3 6-8 1-11C-2-6-9-4-11.5 6Z');c.stroke(p);c.fill(p);line(c,[[-8,-6],[-3,-11]],HL,1.4);line(c,[[7,-7],[9.6,0]],HL,1.2);for(let i=-2;i<=2;i++)poly(c,[[i*4-2,-11+Math.abs(i)*1.3],[i*4.8,-21+Math.abs(i)*3],[i*4+2,-11+Math.abs(i)*1.3]],'#ffd23e');circ(c,0,-12,2.2,'#ff3d6e')}
  c.restore();
  if(dizzy)for(let i=0;i<4;i++){const a=t*4+i*TAU/4;heart(c,hx+Math.cos(a)*19,hy-19+Math.sin(a)*5,2.4,LED[i])}
  c.restore();
}
// Buzzkills. Body is 44x66, origin centre.
function buzzkill(c,kind,t,happy,beat,strip){
  const b=happy?Math.sin(beat*Math.PI)*5:0,skin=['#e8b28e','#a86a48','#f0c3a0','#7b4a32'][kind];
  c.save();if(happy)wings(c,[LED[kind],LED[(kind+2)%5]],.5+.5*Math.sin(t*16),.95);
  const coat=strip?skin:['#e3f23b','#2b3050','#7a8791','#e9e4d8'][kind];
  for(const d of[-1,1]){line(c,[[d*6,12],[d*8+b*.5,29]],strip?skin:['#34405a','#1b1d30','#b59a72','#4d5a77'][kind],8);if(strip)line(c,[[d*8+b*.5,22],[d*8+b*.5,29]],'#fff',8);rr(c,d*8-6+b*.5,28,13,5,2,'#15101f')}
  for(const d of[-1,1])line(c,happy?[[d*12,-6],[d*20,-18],[d*18+b,-36]]:[[d*12,-6],[d*18,6],[d*(kind===2?10:9),kind===2?-10:9]],coat,7);
  rr(c,-14,-11,28,27,7,coat);
  if(strip){rr(c,-15,6,30,15,4,'#fff');rr(c,-15,6,30,3.5,1,LED[kind]);for(let i=0;i<4;i++)heart(c,-10+i*6.6,14+(i%2)*3,2.3,'#ff2e7e');line(c,[[-3,0],[0,2],[3,0]],shade(skin,-.3),1.2)}
  else{if(kind===0){rr(c,-14,-1,28,4,0,'#c9d0d8');rr(c,-14,7,28,4,0,'#c9d0d8');if(!happy){rr(c,2,-2,15,19,2,'#8c5a35');rr(c,4,1,11,14,1,'#fff')}}
  if(kind===1){line(c,[[-6,-11],[0,4],[6,-11]],'#ffcf3e',2);rr(c,-6,3,12,9,2,'#fff');c.fillStyle='#d4145a';c.font='bold 6px sans-serif';c.textAlign='center';c.fillText('VIP',0,10)}
  if(kind===2&&!happy){rr(c,3,-22,11,19,2,'#101018');rr(c,4,-20,9,15,1,'#bfe9ff');glow(c,8,-13,22,'#bfe9ff',.6)}
  if(kind===3){poly(c,[[-3,-10],[3,-10],[1.5,9],[-1.5,9]],'#7b1530')}}
  const x=b*.6;c.fillStyle=skin;c.beginPath();c.ellipse(x,-21,10.5,12,0,0,TAU);c.fill();
  if(kind===0){rr(c,x-12,-34,24,8,3,'#24304d');rr(c,x-2,-28,16,3,1,'#24304d')}
  if(kind===1){c.fillStyle='#1a1420';c.beginPath();c.arc(x,-24,11,Math.PI,TAU);c.fill()}
  if(kind===2){c.fillStyle='#b98540';c.beginPath();c.arc(x,-25,11,Math.PI,TAU);c.fill();rr(c,x-11,-27,22,3,1,'#8a5f28')}
  if(kind===3)for(const d of[-1,1])circ(c,x+d*10,-22,3.4,'#cfcbd6');
  if(happy){rr(c,x-11,-25,22,7,3,'#ff3fa4');line(c,[[x-9,-21],[x+9,-21]],'#d8ff3e',1.8);c.fillStyle='#fff';c.beginPath();c.arc(x,-16,5,0,Math.PI);c.fill()}
  else{for(const d of[-1,1]){circ(c,x+d*4,-21,1.8,'#1a1020');line(c,[[x+d*7,-26],[x+d*2,-23.5]],'#1a1020',1.8)}c.strokeStyle='#5a1a22';c.lineWidth=1.8;c.beginPath();c.arc(x,-11,4,Math.PI+.3,-.3);c.stroke()}
  c.restore();
}
function drawBlock(c,b,t,beat){
  const w=b.w,h=b.h,x=-w/2,y=-h/2,p=1-(beat%1);
  c.save();
  switch(b.type){
  case'speaker':{rr(c,x,y,w,h,5,'#17142a');c.strokeStyle='#4a4470';c.lineWidth=2.5;c.strokeRect(x+3,y+3,w-6,h-6);const n=h>w*1.35?2:1,r=Math.min(w,h/n)*.36;
    for(let i=0;i<n;i++){const yy=n===1?0:(i-.5)*h*.48;circ(c,0,yy,r,'#352c5c');circ(c,0,yy,r*(.76+.08*p),'#0b0916');circ(c,0,yy,r*.3*(1+.25*p),LED[b.c])}break}
  case'truss':rr(c,x,y,w,h,3,'#2d2950');for(let i=0;i<w-8;i+=h)line(c,[[x+4+i,y+h-4],[x+4+Math.min(w-8,i+h/2),y+4],[x+4+Math.min(w-8,i+h),y+h-4]],'#b8b4dc',2.2);line(c,[[x+4,y+3],[x+w-4,y+3]],LED[b.c],3.5);line(c,[[x+4,y+h-3],[x+w-4,y+h-3]],'#b8b4dc',3);break;
  case'wood':rr(c,x,y,w,h,3,b.burn?'#6d3018':'#b97a45');for(let i=1;i<3;i++)line(c,w>h?[[x+6,y+h*i/3],[x+w-6,y+h*i/3+2]]:[[x+w*i/3,y+6],[x+w*i/3+2,y+h-6]],'#7d4a26',1.6);for(const s of[-1,1])circ(c,w>h?s*(w/2-8):0,w>h?0:s*(h/2-8),2.4,'#4a2a18');break;
  case'crate':rr(c,x,y,w,h,3,'#d99b2b');rr(c,x+5,y+5,w-10,h-10,2,'#8c5716');c.save();c.rotate(-.08);c.fillStyle='#ffe9a8';c.textAlign='center';c.font=`800 ${w*.21}px "Avenir Next",sans-serif`;c.fillText('WARM',0,-1);c.fillText('BEER',0,w*.2);c.restore();break;
  case'potty':rr(c,x,y+10,w,h-10,4,'#1f9fd0');rr(c,x-3,y,w+6,14,5,'#e9f7ff');rr(c,x+10,y+24,w-20,h-32,3,'#1779a4');rr(c,x+w-22,y+h*.52,7,7,2,'#ff4a4a');for(let i=0;i<3;i++)line(c,[[x+20,y+33+i*6],[x+w-20,y+33+i*6]],'#0e5270',2);break;
  case'hay':rr(c,x,y,w,h,8,b.burn?'#a3551e':'#e8bd55');for(let i=0;i<9;i++)line(c,[[x+8+(i*29)%(w-16),y+7+(i*17)%(h-14)],[x+14+(i*29)%(w-20),y+4+(i*17)%(h-14)]],'#a97a22',2);line(c,[[x+w*.3,y],[x+w*.3,-y]],'#a03c5a',3);line(c,[[x+w*.7,y],[x+w*.7,-y]],'#a03c5a',3);break;
  case'book':rr(c,x,y,w,h,4,['#7a2f6b','#1f6e6a','#a0442f','#3b3d93','#8a6a1f'][b.c]);if(w>=h){rr(c,x+6,y+5,w-6,h-10,2,'#f7ead0');line(c,[[x+8,0],[x+w-2,0]],'#d4bf97',1.5);rr(c,x,y,13,h,4,'#e6b94a')}else{line(c,[[x+5,y+10],[x+w-5,y+10]],'#e6b94a',3);line(c,[[x+5,-y-10],[x+w-5,-y-10]],'#e6b94a',3);circ(c,0,0,Math.min(w*.27,14),'#e6b94a')}break;
  case'glass':c.globalAlpha=.75;rr(c,x,y,w,h,3,'#9ff3ff');c.globalAlpha=1;poly(c,[[x+3,y+h*.7],[x+w-4,y+h*.15],[x+w-4,y+h*.3],[x+3,y+h*.85]],'#ffffffb0');c.strokeStyle='#fff';c.lineWidth=1.5;c.strokeRect(x,y,w,h);break;
  case'disco':mirror(c,w/2,t);break;
  case'spinner':rr(c,x,y,w,h,h/2,'#241a4a');for(let i=0;i<9;i++)circ(c,x+14+i*(w-28)/8,0,5,LED[(i+Math.floor(beat*2))%5]);circ(c,0,0,18,'#fff');circ(c,0,0,11,'#ff3fa4');break;
  case'float':rr(c,x,y,w,h,h/2,'#ffb7e4');line(c,[[x+10,-3],[-x-10,-3]],'#fff',3);for(let i=0;i<w/24-1;i++)circ(c,x+18+i*24,5,3.4,LED[i%5]);break;
  case'sub':rr(c,x,y,w,h,8,'#100b22');for(const s of w>120?[-1,1]:[0]){circ(c,s*w*.25,2,h*.38,'#ff3fa4');circ(c,s*w*.25,2,h*.33,'#221641');circ(c,s*w*.25,2,h*(.14+.06*p),'#d8ff3e')}line(c,[[x+6,y+3],[-x-6,y+3]],'#7dffea',5);break;
  case'shroom':{const q=1+.06*(b.sq||0);rr(c,-18,0,36,h/2+30,12,'#f4e4d2');c.scale(q,2-q);c.fillStyle=LED[b.c];c.beginPath();c.ellipse(0,0,w/2,h/2,0,Math.PI,TAU);c.quadraticCurveTo(0,26,-w/2,0);c.fill();for(const[u,v,r]of[[-.25,-.22,.1],[.1,-.3,.13],[.32,-.1,.07]])circ(c,u*w,v*h,r*w*.8,'#fff8');break}
  case'car':rr(c,x,y,w,h,24,'#5b2d8f');rr(c,x+16,y+15,w-32,16,8,'#ff8a3e');circ(c,-x-4,y+16,30,'#ff8a3e');circ(c,-x+8,y+10,8,'#fff');circ(c,-x+10,y+10,4,'#1a0a2a');for(const d of[-1,1])line(c,[[-x-2,y-8],[-x+4+d*12,y-36]],'#ff8a3e',5),glow(c,-x+4+d*12,y-38,18,'#7dffea',1);for(let i=0;i<9;i++)circ(c,x+22+i*(w-44)/8,y+h-14,4,LED[(i+Math.floor(beat*2))%5]);for(const d of[-1,1]){circ(c,d*w*.3,h/2+10,22,'#171024');circ(c,d*w*.3,h/2+10,9,'#d8ff3e')}break;
  }
  const hurt=b.max?1-b.hp/b.max:0;
  if(hurt>.2){const n=hurt>.6?4:2;c.globalAlpha=1;for(let i=0;i<n;i++){const sx=x+w*(.2+.6*((i*.37+b.c*.21)%1)),dx=(i%2?1:-1)*Math.min(w,60)*.18;const p=[[sx,y+2],[sx+dx,y+h*.3],[sx+dx*.2,y+h*.55],[sx+dx*1.3,y+h*.85]];line(c,p,'#12061f',2.6);line(c,p.map(q=>[q[0]+1.2,q[1]]),'#ffffff66',.8)}}
  c.restore();
}
function mirror(c,r,t){circ(c,0,0,r,'#8d92c9');c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();const s=r/3;for(let i=-3;i<3;i++)for(let j=-3;j<3;j++){const q=Math.sin(i*2.3+j*4.1+t*3);c.fillStyle=q>.75?'#fff':q>.2?'#d7dcff':q>-.4?'#a7a4e8':'#ff9bdc';c.fillRect(i*s+.6,j*s+.6,s-1.2,s-1.2)}c.restore()}

/* ---------- Worlds: static backdrop, live backdrop ---------- */
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function sky(c,v,stops){const g=c.createLinearGradient(0,Math.min(0,v.y0),0,GROUND);stops.forEach(([o,k])=>g.addColorStop(o,k));c.fillStyle=g;c.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0)}
function stars(c,v,n,lim){const r=rng(77);for(let i=0;i<n;i++){c.globalAlpha=.3+r()*.7;circ(c,v.x0+r()*(v.x1-v.x0),v.y0+r()*(lim-v.y0),.6+r()*1.7,'#fff')}c.globalAlpha=1}
function floor(c,v,a,b){const g=c.createLinearGradient(0,GROUND,0,900);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(v.x0,GROUND,v.x1-v.x0,110)}
function beams(c,x,y,n,t,cols,len,spread,a){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const an=-Math.PI/2+(i-(n-1)/2)*spread+Math.sin(t*.7+i)*.2,ex=x+Math.cos(an)*len,ey=y+Math.sin(an)*len,g=c.createLinearGradient(x,y,ex,ey);g.addColorStop(0,cols[i%cols.length]);g.addColorStop(1,cols[i%cols.length]+'00');c.globalAlpha=a;poly(c,[[x-2,y],[x+2,y],[ex+17,ey],[ex-17,ey]],g)}c.restore()}
const petal=(c,x,y,a,l,w,f)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=f;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(l*.3,-w,l*.9,-w*.8,l,0);c.bezierCurveTo(l*.9,w*.8,l*.3,w,0,0);c.fill();c.restore()};

const SCENES=[
{ // Electric Mothway: neon speedway carnival
  still(c,v){sky(c,v,[[0,'#090428'],[.5,'#2c0b5e'],[.85,'#a01f82'],[1,'#ff6a7d']]);stars(c,v,170,480);
    const r=rng(5);for(let x=v.x0;x<v.x1;x+=46){const h=50+r()*45;poly(c,[[x-6,GROUND],[x+23,GROUND-h],[x+53,GROUND]],'#1b0a40');for(let i=0;i<5;i++)if(r()>.35)circ(c,x+8+r()*30,GROUND-h+9+r()*(h-15),1.8,LED[Math.floor(r()*5)])}
    hills(c,v,776,34,'#1b0a40',621,200);playa(c,v,'#7a5a90','#2a1850')},
  live(c,v,t,beat,hot){const p=1-beat%1;
    beams(c,820,500,hot?11:7,t,LED,900,.21,hot?.5:.26);
    // ferris wheel
    c.save();c.translate(430,545);line(c,[[-80,255],[0,0],[80,255]],'#6a4cc0',10);c.rotate(t*.12);for(let i=0;i<14;i++){const a=i/14*TAU,x=Math.cos(a)*185,y=Math.sin(a)*185;line(c,[[0,0],[x,y]],LED[i%5]+'99',2.5);c.save();c.translate(x,y);c.rotate(-t*.12);rr(c,-12,0,24,20,7,LED[i%5]);c.restore();if(i%2)glow(c,x,y,30+p*12,LED[i%5],.6)}c.strokeStyle='#ff9be0';c.lineWidth=5;c.beginPath();c.arc(0,0,185,0,TAU);c.stroke();c.lineWidth=2;c.beginPath();c.arc(0,0,120,0,TAU);c.stroke();c.restore();
    // giant neon moth stage
    c.save();c.translate(820,560);const f=.94+.06*Math.sin(beat*Math.PI);for(const d of[-1,1]){c.save();c.scale(d*f,1);petal(c,0,0,-.62,440,120,'#6c1fb5');petal(c,20,-8,-.62,390,88,'#ff3fa4');petal(c,60,-32,-.62,300,52,'#ffb03e');petal(c,0,40,.18,310,95,'#29207c');petal(c,20,42,.18,270,66,'#19b9c9');for(let i=0;i<3;i++){const q=17+p*5-i*4;circ(c,225+i*46,-160-i*32,q+5,'#1b0a40');circ(c,225+i*46,-160-i*32,q,'#d8ff3e')}c.restore()}
    rr(c,-34,-110,68,250,34,'#2a1160');for(let i=0;i<7;i++)rr(c,-24,-40+i*24,48,11,5,LED[(i+Math.floor(beat))%5]);circ(c,0,-120,44,'#3b1a80');for(const d of[-1,1]){circ(c,d*20,-124,16,'#7dffea');circ(c,d*20,-124,8+p*3,'#0a0418');c.strokeStyle='#ffb03e';c.lineWidth=6;c.beginPath();c.moveTo(d*14,-158);c.quadraticCurveTo(d*30,-220,d*84,-226);c.stroke();glow(c,d*84,-226,28+p*14,'#ffb03e',1)}
    rr(c,-330,130,660,112,8,'#170a35');for(let i=0;i<22;i++){const h=14+Math.abs(Math.sin(beat*2.2+i*1.7))*62;rr(c,-318+i*29,228-h,21,h,2,LED[i%5])}c.restore()}},
{ // The Dust: desert sunrise
  still(c,v){sky(c,v,[[0,'#1d3b73'],[.35,'#6d64a8'],[.62,'#f08a7b'],[.86,'#ffc779'],[1,'#ffe5b0']]);stars(c,v,50,230);
    circ(c,1180,650,150,'#fff0c2');circ(c,1180,650,120,'#fffbe6');
    const r=rng(9);for(const[y,h,k]of[[GROUND,185,'#a8688a'],[GROUND,115,'#8a4c6e']]){const p=[[v.x0,y]];for(let x=v.x0;x<=v.x1+90;x+=90)p.push([x,y-h*(.45+r()*.55)]);p.push([v.x1+90,y]);poly(c,p,k)}
    // geodesic domes and flags
    for(const[x,s]of[[520,105],[660,62],[1490,92]]){c.fillStyle='#f6e6cf';c.beginPath();c.arc(x,GROUND,s,Math.PI,TAU);c.fill();c.save();c.beginPath();c.arc(x,GROUND,s,Math.PI,TAU);c.clip();for(let i=-6;i<7;i++){line(c,[[x+i*s*.36,GROUND],[x+i*s*.36+s,GROUND-s*1.3]],'#c46a78',2);line(c,[[x+i*s*.36,GROUND],[x+i*s*.36-s,GROUND-s*1.3]],'#c46a78',2)}c.restore()}
    floor(c,v,'#e9bd86','#b77f5c');for(let i=0;i<60;i++){const x=v.x0+r()*(v.x1-v.x0),y=GROUND+6+r()*90;line(c,[[x,y],[x+16+r()*24,y+3]],'#a96f4d66',1.5)}},
  live(c,v,t,beat,hot,burn){const p=1-beat%1;
    // giant wooden jackalope effigy
    c.save();c.translate(790,GROUND);const W=(a,w=9)=>{line(c,a,'#5c3040',w+4);line(c,a,burn?'#ffb03e':'#cf8a55',w)};
    W([[-95,0],[-50,-170]]);W([[95,0],[50,-170]]);W([[-76,-70],[76,-70]]);W([[-95,0],[60,-140]],5);W([[95,0],[-60,-140]],5);W([[-110,-172],[110,-172]],14);
    W([[-55,-180],[-38,-330]],14);W([[55,-180],[38,-330]],14);W([[-46,-255],[46,-255]]);W([[-50,-190],[42,-320]],6);W([[50,-190],[-42,-320]],6);W([[-38,-330],[-125,-400+Math.sin(beat*Math.PI)*8]],10);W([[38,-330],[125,-400-Math.sin(beat*Math.PI)*8]],10);
    poly(c,[[-40,-345],[-48,-405],[0,-435],[48,-405],[40,-345],[0,-325]],'#5c3040');poly(c,[[-32,-350],[-38,-402],[0,-425],[38,-402],[32,-350],[0,-333]],burn?'#ffd76a':'#cf8a55');for(const d of[-1,1]){circ(c,d*16,-388,7+p*2,'#7dffea');glow(c,d*16,-388,26+p*12,'#7dffea',.8);W([[d*14,-425],[d*20,-525],[d*34,-428]],7);W([[d*32,-420],[d*70,-470],[d*74,-530]],6);W([[d*70,-470],[d*108,-500]],6)}
    if(burn)for(let i=0;i<34;i++){const q=(t*1.1+i*.137)%1,x=Math.sin(i*7.1)*100*(1-q*.4);glow(c,x,-20-(i*43%430)-q*130,46*(1-q)+12,i%3?'#ff6a1f':'#ffd23e',.8*(1-q))}c.restore();
    // drifting lit bicycles
    for(let i=0;i<4;i++){const x=v.x0+((t*(24+i*9)+i*480)%(v.x1-v.x0+120))-60,y=GROUND-9;for(const d of[-1,1]){c.strokeStyle=LED[(i+d+1)%5];c.lineWidth=2.5;c.beginPath();c.arc(x+d*12,y,9,0,TAU);c.stroke()}line(c,[[x-12,y],[x-3,y-15],[x+9,y-14],[x+12,y]],'#3b2038',2.5);line(c,[[x-3,y-17],[x+1,y-32]],'#3b2038',6);circ(c,x+2,y-38,5,'#3b2038')}
    if(hot)beams(c,790,GROUND-385,6,t,['#7dffea','#ff3fa4'],900,.34,.3)}},
{ // Once Upon a Bass: storybook forest
  still(c,v){sky(c,v,[[0,'#12204f'],[.45,'#3a3f8f'],[.78,'#c471b5'],[1,'#ffd0a6']]);stars(c,v,130,420);circ(c,330,190,72,'#fff3cf');circ(c,356,176,62,'#26306d');
    const r=rng(21);for(const[k,h]of[['#2b3b78',250],['#1c4a63',165]])for(let x=v.x0-20;x<v.x1+60;x+=58){const q=h*(.65+r()*.5);poly(c,[[x-48,GROUND],[x,GROUND-q],[x+48,GROUND]],k);poly(c,[[x-34,GROUND-q*.42],[x,GROUND-q*1.12],[x+34,GROUND-q*.42]],k)}
    floor(c,v,'#2f8a63','#123a3c');for(let x=v.x0;x<v.x1;x+=13)line(c,[[x,GROUND+4],[x+r()*8-4,GROUND-5-r()*9]],'#46b57a',2.5)},
  live(c,v,t,beat,hot){const p=1-beat%1;
    beams(c,810,450,hot?11:6,t,['#ffd23e','#ff8fe0','#7dffea'],900,.24,hot?.45:.2);
    c.save();c.translate(810,GROUND);
    // castle growing out of an open book
    for(const[x,h,w,k]of[[-190,270,58,'#7159c1'],[190,270,58,'#7159c1'],[-112,370,66,'#8b6fe0'],[112,370,66,'#8b6fe0'],[0,455,92,'#a98bf5']]){rr(c,x-w/2,-h,w,h-60,3,k);poly(c,[[x-w*.68,-h],[x,-h-w*1.35],[x+w*.68,-h]],'#ff6fae');line(c,[[x,-h-w*1.35],[x,-h-w*1.35-26]],'#ffe9a8',3);poly(c,[[x,-h-w*1.35-26],[x+24+Math.sin(t*4+x)*4,-h-w*1.35-17],[x,-h-w*1.35-9]],'#d8ff3e');for(let i=0;i<3;i++){c.fillStyle=(i+Math.floor(beat))%3?'#ffe9a8':'#ff3fa4';c.beginPath();c.arc(x,-h+44+i*60,8,Math.PI,TAU);c.lineTo(x+8,-h+58+i*60);c.lineTo(x-8,-h+58+i*60);c.fill()}}
    c.save();c.translate(0,-255);c.rotate(t*.15);for(let i=0;i<12;i++)petal(c,0,0,i/12*TAU,92+p*12,20,i%2?'#ffd23e':'#ff8fe0');circ(c,0,0,30+p*5,'#fff6d8');circ(c,0,0,17,'#ff3fa4');c.restore();
    for(const d of[-1,1]){c.save();c.scale(d,1);c.fillStyle='#7a2f4b';c.beginPath();c.moveTo(0,-12);c.quadraticCurveTo(170,-92,360,-48);c.lineTo(360,0);c.lineTo(0,0);c.fill();c.fillStyle='#fff1d6';c.beginPath();c.moveTo(0,-26);c.quadraticCurveTo(170,-118,345,-66);c.lineTo(345,-14);c.quadraticCurveTo(170,-60,0,-6);c.fill();for(let i=0;i<4;i++){c.strokeStyle='#cda778';c.lineWidth=2;c.beginPath();c.moveTo(24,-34+i*8);c.quadraticCurveTo(170,-100+i*10,325,-62+i*10);c.stroke()}c.restore()}c.restore();
    for(let i=0;i<18;i++){const x=v.x0+((i*157+t*(7+i%4*3))%(v.x1-v.x0)),y=110+(i*89%430)+Math.sin(t+i)*16;glow(c,x,y,32,'#ffb03e',.7);rr(c,x-7,y-10,14,19,5,'#ffe0a0')}}}
];
// Foreground crowd, with the converted buzzkills dancing among them
const SIGNS=['WHO HAS MY SHOES','DAVE IS DEAD TO US','MY THERAPIST SAID GO','NO BAD VIBES, DAVE','CALL IN SICK','HYDRATE, SLUTS'];
function crowd(c,v,beat,wi,hot){
  const col=['#0c0422','#4b2437','#0a2230'][wi],r=rng(31+wi);let n=0;
  for(let x=v.x0-10;x<v.x1+20;x+=36){const o=r(),j=Math.abs(Math.sin((beat+o*.35)*Math.PI))*(hot?20:9),y=882+o*14-j,arms=o>.38||hot;
    circ(c,x,y-26,10,col);rr(c,x-13,y-16,26,60,9,col);if(arms){line(c,[[x-10,y-10],[x-17,y-28],[x-12,y-46-o*8]],col,6);if(o>.6){line(c,[[x+10,y-10],[x+17,y-28],[x+13,y-48]],col,6);line(c,[[x+13,y-48],[x+16,y-62]],LED[n%5],3.5)}}
    if(n%9===4){const s=SIGNS[(n/9|0)%SIGNS.length],w=s.length*8.2+18;line(c,[[x,y-20],[x,y-54]],col,4);c.save();c.translate(x,y-60);c.rotate(Math.sin(beat*Math.PI+n)*.05);rr(c,-w/2,-13,w,25,4,LED[n%5]);c.fillStyle='#14051f';c.font='800 13px "Avenir Next",sans-serif';c.textAlign='center';c.fillText(s,0,5);c.restore()}n++}
}

/* ---------- Things to fling besides fairies ---------- */
const PROPS=[
  {name:'Disco bomb',trick:'blows up when you click',wing:['#ffffff','#ff9bdc'],r:28,dens:.006},
  {name:'Subwoofer',trick:'fires 2 bass blasts straight ahead',wing:['#ff3fa4','#7dffea'],w:58,h:58,dens:.005},
  {name:'Flamingo',trick:'inflates to a stupid size',wing:['#ff8fc8','#ffd1e8'],r:26,dens:.005},
  {name:'Porta-potty',trick:'slams straight down and erupts',wing:['#2fb8ec','#e9f7ff'],w:50,h:78,dens:.0045},
  {name:'Champagne',trick:'pops its cork and rockets dead ahead',wing:['#ffe9a8','#d8ff3e'],w:26,h:76,dens:.0075},
  {name:'Laser pineapple',trick:'hovers and slices everything up',wing:['#d8ff3e','#ffb03e'],r:27,dens:.006}];
const LINEUP=[...FAIRIES,...PROPS];
function shades(c,x,y,w,col='#160b2b'){for(const d of[-1,1]){rr(c,x+d*w*.27-w*.23,y-w*.15,w*.46,w*.32,w*.1,col);line(c,[[x+d*w*.27-w*.12,y+w*.05],[x+d*w*.27+w*.02,y-w*.08]],'#fff',1.4)}line(c,[[x-w*.1,y-w*.06],[x+w*.1,y-w*.06]],col,2.4)}
function prop(c,k,t,beat){
  const p=1-beat%1;c.save();
  switch(k){
  case 4:circ(c,0,0,29.5,INK);mirror(c,28,t);c.globalAlpha=.28;circ(c,7,8,21,INK);c.globalAlpha=1;rr(c,-6,-35,12,8,2,'#cfd2f5');line(c,[[0,-35],[4,-43],[11,-45]],'#ffb03e',2.6);glow(c,11,-45,14+Math.sin(t*30)*4,'#ffb03e',1);
    for(let i=0;i<3;i++){const a=t*1.3+i*2.1,x=Math.cos(a)*16,y=Math.sin(a*1.3)*16,s=5+3*Math.sin(t*6+i);line(c,[[x-s,y],[x+s,y]],'#fff',1.6);line(c,[[x,y-s],[x,y+s]],'#fff',1.6)}break;
  case 5:rr(c,-31,-31,62,62,7,INK);drawBlock(c,{type:'speaker',w:58,h:58,c:0,hp:1},t,beat);for(const x of[-23,23])for(const y of[-23,23]){rr(c,x-5,y-5,10,10,2,'#c9ccff');circ(c,x,y,1.8,INK)}rr(c,-11,-35,22,6,3,'#c9ccff');c.strokeStyle='#d8ff3e';c.lineWidth=2;c.globalAlpha=p;c.beginPath();c.arc(0,0,22+10*(1-p),0,TAU);c.stroke();break;
  case 6:{const pk='#ff6fb5',hi='#ffc1e0',dk='#d43f8d';
    const neck=new Path2D('M12-2C34-10 6-30 20-42');c.lineCap='round';c.strokeStyle=INK;c.lineWidth=14;c.stroke(neck);c.strokeStyle=pk;c.lineWidth=11;c.stroke(neck);c.strokeStyle=hi;c.lineWidth=3;c.stroke(new Path2D('M13-8C28-13 6-30 17-42'));
    c.fillStyle=INK;c.beginPath();c.ellipse(0,6,31,21,0,0,TAU);c.fill();c.fillStyle=pk;c.beginPath();c.ellipse(0,6,29,19,0,0,TAU);c.fill();c.fillStyle=dk;c.beginPath();c.ellipse(-1,8,14,7,0,0,TAU);c.fill();c.fillStyle='#3a1030';c.beginPath();c.ellipse(-1,9,11,4.6,0,0,TAU);c.fill();
    for(let i=0;i<3;i++)petal(c,-14-i*3,0+i*4,Math.PI*1.15-i*.22,20,6,i%2?hi:dk);line(c,[[-18,-6],[-6,-10],[8,-9]],'#fff',3);
    circ(c,24,-44,10.5,INK);circ(c,24,-44,9,pk);poly(c,[[31,-49],[45,-41],[38,-34],[30,-39]],INK);poly(c,[[32,-47],[42,-41],[37,-36.5],[32,-40]],'#fff3d6');poly(c,[[42,-41],[37,-36.5],[36,-41]],INK);shades(c,25,-46,17);circ(c,-26,14,3,'#fff');break}
  case 7:rr(c,-29,-41,58,82,6,INK);drawBlock(c,{type:'potty',w:50,h:78,c:0,hp:1},t,beat);c.fillStyle='#fff';c.beginPath();c.arc(0,-8,5,.6,TAU-.2);c.lineTo(3,-8);c.fill();for(let i=0;i<3;i++){c.strokeStyle='#b7e26a';c.lineWidth=2;c.globalAlpha=.8;c.beginPath();for(let j=0;j<8;j++)c.lineTo(-12+i*12+Math.sin(j*1.1+t*5+i)*3,-44-j*3);c.stroke()}break;
  case 8:{const b=new Path2D('M-5-38L5-38L5.5-20C13-13 13-8 13 0L13 34C13 38-13 38-13 34L-13 0C-13-8-13-13-5.5-20Z');c.strokeStyle=INK;c.lineWidth=3.5;c.stroke(b);c.fillStyle='#1c7a4b';c.fill(b);c.save();c.clip(b);rr(c,-14,-40,28,19,0,'#e6b94a');for(let i=0;i<5;i++)line(c,[[-7,-38+i*4],[7,-36+i*4]],'#fff1bd',.9);rr(c,-14,3,28,20,0,'#fff1d6');rr(c,-14,5,28,2,0,'#e6b94a');rr(c,-14,19,28,2,0,'#e6b94a');c.globalAlpha=.4;rr(c,-10,-12,4,46,2,'#fff');c.restore();c.fillStyle='#7a2f4b';c.font='800 7px "Avenir Next",sans-serif';c.textAlign='center';c.fillText('MORE',0,16);rr(c,-6,-45,12,8,3,'#d9a86a');line(c,[[-6,-39],[6,-39]],'#fff',1.4);break}
  case 9:{for(let i=-3;i<=3;i++)petal(c,0,-20,-Math.PI/2+i*.3,30-Math.abs(i)*3,6,i%2?'#2fa866':'#56d98a');c.fillStyle=INK;c.beginPath();c.ellipse(0,3,24.5,28.5,0,0,TAU);c.fill();const e=new Path2D();e.ellipse(0,3,22.5,26.5,0,0,TAU);c.fillStyle='#ffb52e';c.fill(e);c.save();c.clip(e);for(let i=-6;i<7;i++){line(c,[[i*9-30,-30],[i*9+30,34]],'#c4701a',1.8);line(c,[[i*9+30,-30],[i*9-30,34]],'#c4701a',1.8)}for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)circ(c,i*9+(j%2?4.5:0),j*9.6+2,1.3,'#fff0a8');c.globalAlpha=.22;circ(c,12,14,22,INK);c.restore();shades(c,0,-3,38);glow(c,-10,-3,11+p*4,'#ff2e7e',.9);glow(c,10,-3,11+p*4,'#ff2e7e',.9);c.strokeStyle=INK;c.lineWidth=2.2;c.beginPath();c.arc(0,9,6,.2,Math.PI-.2);c.stroke();break}
  }
  c.restore();
}
const proj=(c,k,t,pose,beat)=>k<4?fairy(c,k,t,pose,beat):prop(c,k,t,beat);
