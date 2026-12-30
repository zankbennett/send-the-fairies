'use strict';
/* The far fence, the moon, a chase, a heart with a dance floor in it, and the big wooden fellow. */
Object.assign(PIECES,{
 brie(c,b,w,h,x,y){rr(c,x,y,w,h,Math.min(12,h*.4),INK);rr(c,x+2.5,y+2.5,w-5,h-5,Math.min(10,h*.36),'#fff3d6');rr(c,x+5,y+h*.36,w-10,h*.34,4,'#ffe08a');for(let i=0;i<w/26-1;i++)circ(c,x+16+i*26,y+h*.52+(i%2?2:-2),3,'#e8b93e')},
 toaster(c,b,w,h,x,y,t){for(const d of[-1,1])rr(c,d*w*.2-w*.13,y-10+Math.sin(t*3+d)*3,w*.26,18,5,'#d9964a');rr(c,x,y,w,h,12,INK);rr(c,x+3,y+3,w-6,h-6,10,'#c3c8d6');rr(c,x+8,y+7,w-16,5,2,'#fff');rr(c,x+7,y+h*.36,w-14,h*.32,5,'#12101f');txt(c,['BEEP','BOOP','LOL','HI'][(b.c+Math.floor(t*.7))%4],0,y+h*.6,h*.24,LED[b.c])},
 pellet(c,b,w){circ(c,0,0,w/2,INK);circ(c,0,0,w/2-2.5,'#ffe6c4');circ(c,-w*.14,-w*.16,w*.12,'#fff')}});
/* Two robots, one silver, one gold. Definitely not them */
function robot(c,x,y,s,k,t,b){c.save();c.translate(x,y);c.scale(s,s);const n=Math.sin(b*Math.PI)*4,L=(p,f,w)=>{line(c,p,INK,w+3);line(c,p,f,w)},J=k?'#2a2438':'#3b3450';
  for(const d of[-1,1])L([[d*13,-74],[d*30,-60],[d*(24+n*d*.6),-36]],J,10),circ(c,d*(24+n*d*.6),-34,6,k?GOLD:'#c3c8d6');
  poly(c,[[-20,-82],[20,-82],[15,-26],[-15,-26]],INK);poly(c,[[-17,-80],[17,-80],[12,-28],[-12,-28]],J);for(let i=0;i<14;i++)circ(c,-11+(i*7)%23,-74+(i*11)%42,1.5,k?'#ffd23e':'#dff6ff');line(c,[[0,-78],[0,-30]],'#fff',1.6);
  c.translate(0,-104+Math.abs(n)*.6);c.rotate(n*.012);
  const M=k?['#8a5f12','#f0c040','#fff0a8']:['#6d7488','#cfd6e4','#ffffff'],g=c.createLinearGradient(-26,0,26,0);g.addColorStop(0,M[0]);g.addColorStop(.35,M[2]);g.addColorStop(.6,M[1]);g.addColorStop(1,M[0]);
  const shell=(e,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(-24-e,20+e);c.bezierCurveTo(-30-e,-8,-27-e,-32-e,0,-33-e);c.bezierCurveTo(27+e,-32-e,30+e,-8,24+e,20+e);c.quadraticCurveTo(0,29+e,-24-e,20+e);c.fill()};shell(3,INK);shell(0,g);for(const d of[-1,1]){circ(c,d*27,2,7,INK);circ(c,d*27,2,4.6,M[1])}
  if(k){c.fillStyle='#0a0814';c.beginPath();c.moveTo(-21,-14);c.quadraticCurveTo(0,-22,21,-14);c.lineTo(18,13);c.quadraticCurveTo(0,20,-18,13);c.fill();for(let j=0;j<4;j++)for(let i=0;i<9;i++)if((i*3+j*5+Math.floor(b*4))%4)circ(c,-15+i*3.8,-9+j*6,1.6,LED[(j+Math.floor(b))%5])}
  else{rr(c,-24,-13,48,16,8,'#0a0814');c.save();c.beginPath();c.rect(-21,-13,42,16);c.clip();txt(c,'NOT THEM   HELLO   WHERE IS EVERYONE   NOT THEM',190-(t*48)%400,0,12,'#ff4f4f');c.restore();line(c,[[-9,13],[9,13]],'#6d7488',3)}
  c.globalAlpha=.7;ell(c,-11,-23,3.4,7,'#fff',.6);c.globalAlpha=1
  c.restore()}
/* Our own yellow gobbler and her ghosts: bedsheets over golf carts */
function gobbler(c,x,y,r,dir,t,b){c.save();c.translate(x,y);c.scale(dir,1);const m=.08+Math.abs(Math.sin(t*5))*.5;for(const d of[-.5,.5]){circ(c,d*r,-r*.13,r*.2,INK);circ(c,d*r,-r*.13,r*.08,'#c3c8d6')}
  for(const[q,k]of[[r+5,INK],[r,'#ffd23e']]){c.fillStyle=k;c.beginPath();c.moveTo(-r*.1,-r*1.15);c.arc(0,-r*1.15,q,m,TAU-m);c.closePath();c.fill()}c.fillStyle='#f0b41e';c.beginPath();c.arc(0,-r*1.15,r*.94,m+.25,Math.PI*.8);c.arc(-r*.1,-r*1.3,r*.86,Math.PI*.8,m+.25,true);c.fill();
  for(let i=0;i<11;i++){const a=m+.35+i*(TAU-2*m-.7)/10,o=(i+Math.floor(b*2))%2;circ(c,Math.cos(a)*r*.9,-r*1.15+Math.sin(a)*r*.9,4.5,o?'#fff':'#ff3f9c')}
  // eyelashes, lipstick and a steering wheel
  ell(c,r*.12,-r*1.66,r*.13,r*.16,'#fff');circ(c,r*.17,-r*1.65,r*.075,INK);for(let i=0;i<3;i++)line(c,[[r*(.02+i*.09),-r*1.81],[r*(-.03+i*.12),-r*1.93]],INK,4);
  for(const u of[-1,1])line(c,[[-r*.02,-r*1.15],[Math.cos(m)*r*.98,-r*1.15+u*Math.sin(m)*r*.98]],'#e2353f',7);
  c.restore();fancy(c,x-dir*r*.38,y-r*1.98,.58,t,1,b);fancy(c,x-dir*r*.72,y-r*1.72,.5,t,5,b)}
function ghostCar(c,x,y,s,k,name,t,scared,dir,n){c.save();c.translate(x,y);c.scale(s,s);const f=scared?'#2536ff':k,j=Math.sin(t*4+n)*3;c.translate(0,-Math.abs(j)*.6);for(const d of[-1,1])circ(c,d*28,-6,9,INK);
  // the arcade kind: round on top, straight sides, three-legged hem, enormous eyes
  const w=Math.floor(t*5+n)%2?0:5;for(const[q,u]of[[4,INK],[0,f]]){c.fillStyle=u;c.beginPath();c.moveTo(-46-q,-10+q);c.lineTo(-46-q,-72);c.arc(0,-72,46+q,Math.PI,TAU);c.lineTo(46+q,-10+q);for(let i=0;i<3;i++){const a=46-i*30.7;c.lineTo(a-9-w/2,-26+q);c.lineTo(a-15.3,-10+q);c.lineTo(a-22+w/2,-26+q);c.lineTo(a-30.7,-10+q)}c.closePath();c.fill()}
  if(scared){for(const d of[-1,1])rr(c,d*15-6,-88,12,12,2,'#ffd9c0');line(c,[[-30,-48],[-20,-57],[-10,-48],[0,-57],[10,-48],[20,-57],[30,-48]],'#ffd9c0',5)}else for(const d of[-1,1]){ell(c,d*18+dir*4,-80,12.5,16,'#fff');circ(c,d*18+dir*10,-78,7,'#1c2bd8')}
  c.restore()}
const mouse=(c,x,y,s,t,n)=>{c.save();c.translate(x,y);c.scale(s,Math.abs(s));for(const d of[-1,1])ell(c,d*7,-3,7,4,INK);ell(c,0,-20,15,18,INK);ell(c,0,-20,12.5,15.5,'#fff');rr(c,-7,-24,14,8,2,LED[n%5]);const a=Math.sin(t*3+n)*8;line(c,[[10,-26],[24,-34+a]],INK,8);line(c,[[10,-26],[24,-34+a]],'#fff',5);bit2(c,28,-42+a);circ(c,0,-48,20,INK);circ(c,0,-48,17.5,'#bfe9ff');for(const d of[-1,1]){circ(c,d*9,-58,6.5,'#8b8798');circ(c,d*9,-58,3.6,'#ffb7c5')}circ(c,0,-46,10,'#a9a5b6');for(const d of[-1,1])circ(c,d*4,-48,1.9,INK);circ(c,0,-43,2.4,'#ff8fb0');for(const d of[-1,1])line(c,[[d*3,-42],[d*11,-40]],INK,1);c.globalAlpha=.6;ell(c,-7,-56,4,7,'#fff',.5);c.globalAlpha=1;c.restore()};
const bit2=(c,x,y)=>{c.save();c.translate(x,y);bit(c,'cheese',9);c.restore()};
/* Grown women with a great deal of hair and even more costume */
function heartDancer(c,x,y,s,t,n,b){c.save();c.translate(x,y);const w=Math.sin(b*Math.PI+n)*5*s,K=['#e8508a','#3a241c','#f0c050','#7a4bd0','#1a1420','#c9602a'][n%6];
  c.fillStyle=INK;c.beginPath();c.moveTo(-14*s,-112*s);c.bezierCurveTo(-32*s-w,-90*s,-26*s-w,-62*s,-18*s-w*1.4,-52*s);c.lineTo(18*s-w*1.4,-52*s);c.bezierCurveTo(26*s-w,-62*s,32*s-w,-90*s,14*s,-112*s);c.fill();c.fillStyle=K;c.beginPath();c.moveTo(-12*s,-112*s);c.bezierCurveTo(-29*s-w,-90*s,-23*s-w,-64*s,-15*s-w*1.4,-55*s);c.lineTo(15*s-w*1.4,-55*s);c.bezierCurveTo(23*s-w,-64*s,29*s-w,-90*s,12*s,-112*s);c.fill();c.restore();fancy(c,x,y,s,t,[1,5,3,0,1,4,5,3][n%8]+(n>7?6:0),b)}
/* The big wooden fellow. burn: seconds since he was lit, or 0 */
function bigMan(c,x,t,burn=0){const rise=clamp(burn/2.4,0,1),fall=clamp((burn-8.2)/1.6,0,1),char=clamp(burn/7,0,1),W=char>.7?'#2a1712':char>.35?'#6b3a22':'#c98a52',D=char>.7?'#160b0a':'#7a4a2a',neon=burn?(Math.sin(t*37)>0&&burn<3):1;
  c.save();c.beginPath();c.rect(x-420,-200,840,GROUND+200);c.clip();
  // a pavilion he can stand on
  poly(c,[[x-165,GROUND],[x-120,GROUND-74],[x+120,GROUND-74],[x+165,GROUND]],INK);poly(c,[[x-158,GROUND],[x-116,GROUND-69],[x+116,GROUND-69],[x+158,GROUND]],shade(W,-.25));for(let i=-4;i<5;i++)line(c,[[x+i*27,GROUND-70],[x+i*35,GROUND]],D,4);
  c.translate(x,GROUND-72+fall*fall*330);c.rotate(fall*.42);const stick=(a,b,w=17)=>{line(c,[a,b],INK,w+6);line(c,[a,b],W,w);line(c,[a,b],D,2.5)},tube=(p,k)=>{if(neon){c.save();c.globalAlpha=.35;line(c,p,k,13);c.restore();line(c,p,k,5);line(c,p,'#fff',1.8)}};
  for(const d of[-1,1]){stick([d*64,0],[d*34,-128]);stick([d*22,0],[d*14,-124],11);for(let i=0;i<5;i++)line(c,[[d*(61-i*6),-10-i*24],[d*(20-i*1.6),-26-i*24]],D,5);stick([d*34,-128],[d*22,-196]);tube([[d*64,-4],[d*34,-128],[d*22,-196],[d*66,-300]],d>0?'#7dffea':'#ff5ac8')}
  poly(c,[[-24,-196],[24,-196],[70,-304],[-70,-304]],INK);poly(c,[[-19,-199],[19,-199],[62,-300],[-62,-300]],W);for(let i=0;i<5;i++)line(c,[[-22-i*9,-212-i*20],[22+i*9,-212-i*20]],D,5);heart(c,0,-262,22,burn?'#ff6a1f':'#ff3f7a');if(!burn)glow(c,0,-262,60,'#ff3f7a',.5+.3*Math.sin(t*3));
  for(const d of[-1,1]){const a=.38+rise*2.35,E=[d*(66+Math.sin(a)*62),-298+Math.cos(a)*62],H=[E[0]+d*Math.sin(a+rise*.3)*66,E[1]+Math.cos(a+rise*.3)*66];stick([d*62,-296],E);stick(E,H,14);tube([[d*62,-296],E,H],d>0?'#ffd23e':'#7dffea');for(let i=-1;i<2;i++)line(c,[H,[H[0]+i*8+d*4,H[1]+(rise>.5?-18:18)]],INK,6)}
  // head: a lampshade with opinions
  line(c,[[0,-304],[0,-324]],INK,20);poly(c,[[-28,-324],[28,-324],[42,-398],[-42,-398]],INK);poly(c,[[-23,-328],[23,-328],[36,-393],[-36,-393]],char>.7?'#2a1712':'#ffe6a8');for(let i=-1;i<2;i++)line(c,[[i*12,-328],[i*18,-393]],W,5);for(const d of[-1,1])rr(c,d*14-9,-374,18,11,4,INK);line(c,[[-9,-369],[9,-369]],INK,4);c.strokeStyle=INK;c.lineWidth=4;c.beginPath();burn>1?c.arc(0,-345,7,0,TAU):c.arc(0,-352,11,.2,Math.PI-.2);c.stroke();if(!burn)glow(c,0,-360,90,'#ffd98a',.6);
  if(burn){const q=clamp(burn/3,0,1),P=[[-50,-60],[50,-60],[-26,-150],[26,-150],[0,-215],[-46,-280],[46,-280],[0,-250],[0,-370],[-100,-340],[100,-340],[-128,-400],[128,-400],[0,-20]];P.forEach(([u,v],i)=>{const g=clamp(q*2.2-i*.09,0,1);if(!g)return;for(const[z,k]of[[1,'#ff4a1a'],[.66,'#ff9a1f'],[.34,'#ffe98a']]){const w=30*z*g,h=(96+Math.sin(t*9+i*2)*26)*z*g*(1-fall*.4),s=Math.sin(t*7+i)*13*g;c.fillStyle=k;c.beginPath();c.moveTo(u-w,v+8);c.quadraticCurveTo(u-w*.9,v-h*.45,u+s,v-h);c.quadraticCurveTo(u+w*.9,v-h*.4,u+w,v+8);c.quadraticCurveTo(u,v+22*z,u-w,v+8);c.fill()}});glow(c,0,-210,430*q,'#ff7a1f',.75)}
  c.restore();
  if(burn){for(let i=0;i<46;i++){const q=(t*.22+i*.137)%1;c.globalAlpha=(1-q)*clamp(burn,0,1);circ(c,x+Math.sin(i*2.4+q*5)*(70+q*190),GROUND-90-q*690,2+i%3,i%2?'#ffd23e':'#ff7a1f')}c.globalAlpha=1}}
let manT=0;
const V6={
/* ---- They really are playing at the trash fence ---- */
daft:{still(c,v){sky(c,v,[[0,'#05051c'],[.65,'#2c1f63'],[1,'#a04a86']]);stars(c,v,340,620);hills(c,v,772,34,'#15143a',191,300);playa(c,v,'#8f7f9c','#463c60');for(let x=v.x0-20;x<v.x1;x+=80)line(c,[[x,GROUND],[x,GROUND-92]],'#5b4a78',5);for(let y=16;y<92;y+=15)line(c,[[v.x0,GROUND-y],[v.x1,GROUND-y]],'#ff8a3e88',2.5);
   sign(c,590,246,440,60,'NOT DAFT PUNK','#14102a','#ffd23e',42);sign(c,590,312,330,28,'(LEGALLY, SPIRITUALLY, ACTUALLY)','#fff',INK,14.5);
   // a stage of milk crates, because of the budget
   for(let r=0;r<4;r++)for(let i=0;i<8-r;i++){const x=590-(8-r)*26+i*52,y=GROUND-42-r*42;rr(c,x,y,50,40,4,INK);rr(c,x+3,y+3,44,34,3,['#3b2f7a','#4a3a96','#5b48b0','#6d58cc'][r]);for(let k=0;k<3;k++)rr(c,x+8+k*12,y+10,8,20,2,'#1a1440')}},
 live(c,v,t,b){const p=1-b%1;for(let r=0;r<4;r++)for(let i=0;i<8-r;i++){const o=(i+r+Math.floor(b*2))%3;if(!o){const x=565-(8-r)*26+i*52+25,y=GROUND-22-r*42;line(c,[[x-21,y-17],[x+21,y-17],[x+21,y+17],[x-21,y+17],[x-21,y-17]],LED[(r+Math.floor(b/4))%5],3)}}
   beams(c,590,GROUND-170,6,t*1.1,LED,760,.36,.2);glow(c,590,GROUND-250,260+p*50,'#a06bff',.55);
   robot(c,538,GROUND-172,1.05,0,t,b);robot(c,642,GROUND-172,1.05,1,t,b+.5);rr(c,472,GROUND-204,236,38,5,INK);rr(c,475,GROUND-201,230,32,4,'#1d1838');for(let i=0;i<18;i++){const h=3+Math.abs(Math.sin(b*2+i*1.3))*20;rr(c,482+i*12.3,GROUND-174-h,8,h,1,LED[i%5])}
   // the audience
   adultAt(c,408,GROUND,.86,{skin:SK[2],hair:HR[3],top:'#7a8f6a',legs:'#4e5f8a',lx:-1.6,arms:[[[-13,-82],[-22,-62],[-14,-48]],[[13,-82],[24,-64],[18,-48]]]});const q=(t*42)%900;c.save();c.translate(330+q*.55,GROUND-14-Math.abs(Math.sin(q*.03))*16);c.rotate(t*3);for(let i=0;i<6;i++){c.rotate(1.05);c.strokeStyle='#c9a060';c.lineWidth=2.4;c.beginPath();c.ellipse(4,0,12,8,0,0,TAU);c.stroke()}c.restore();
   bub(c,cyc(t,4.2,['IT IS THEM! It is never them.','I only came to pee on the fence.','Six people swore they were here. Six liars.','The gold one is called Kevin.','Play the one that goes beep.','Real ones play at 4am. Other fence.','They took the helmets off. It was Dave and Kevin.']),590,400,17)}},
/* ---- Moon Cheese ---- */
cheese:{still(c,v){sky(c,v,[[0,'#070418'],[.7,'#2b1458'],[1,'#6a3a8a']]);stars(c,v,360,GROUND);
   // the Earth, which is a cracker
   c.save();c.translate(1250,210);c.rotate(.2);rr(c,-98,-98,196,196,22,INK);rr(c,-92,-92,184,184,18,'#e0b070');for(let i=0;i<16;i++)circ(c,-66+(i%4)*44,-66+(i>>2)*44,5,'#a8743f');for(const[x,y,r]of[[-40,-30,34],[30,20,42],[10,-62,20],[-50,56,18]])ell(c,x,y,r,r*.66,'#5bbf6acc',.4);txt(c,'EARTH (SALTED)',0,88,14,'#6b4020');c.restore();
   for(const[y,h,f,s]of[[728,80,'#c98f1f',9],[772,40,'#e8ac34',19]])hills(c,v,y,h,f,s,220);floor(c,v,'#ffcf4a','#d98a16');strew(c,v,18,33,(x,a,b)=>ell(c,x,GROUND+16+a*50,18+b*28,5+b*6,'#c97f12'));for(const[x,y,r]of[[400,770,17],[720,756,22],[850,778,13],[1130,765,19],[1480,768,20]])ell(c,x,y,r,r*.8,'#b8780f');
   sign(c,590,236,360,60,'MOON CHEESE','#ffb52e',INK,42);sign(c,590,302,300,28,'ONE SMALL STEP FOR BRIE','#fff',INK,17);
   // a rocket that is also a grater
   poly(c,[[690,GROUND-30],[790,GROUND-30],[772,470],[708,470]],INK);poly(c,[[696,GROUND-34],[784,GROUND-34],[767,476],[713,476]],'#c3c8d6');for(let j=0;j<9;j++)for(let i=0;i<4;i++)ell(c,716+i*16+(j%2)*5,506+j*28,4.4,3,'#5f6478');poly(c,[[708,472],[740,398],[772,472]],INK);poly(c,[[714,468],[740,408],[766,468]],'#ff3f9c');for(const d of[-1,1])poly(c,[[740+d*44,GROUND-90],[740+d*82,GROUND],[740+d*46,GROUND-26]],'#ff3f9c')},
 live(c,v,t,b){// fondue crater, with bathers
   ell(c,530,GROUND-12,140,26,INK);ell(c,530,GROUND-14,134,21,'#ffe08a');for(let i=0;i<8;i++){const q=(t*.7+i*.17)%1;c.globalAlpha=1-q*.8;circ(c,424+i*30,GROUND-14-q*12,4+q*10,'#fff0b0')}c.globalAlpha=1;
   for(let i=0;i<2;i++){const x=486+i*88,y=GROUND-22+Math.sin(t*1.4+i)*3;rr(c,x-13,y-22,26,26,8,SK[i+1]);circ(c,x,y-34,13,INK);circ(c,x,y-34,11,SK[i+1]);shades(c,x,y-36,20);ell(c,x,y-44,12,5,HR[i+2]);line(c,[[x+13,y-14],[x+30,y-30+Math.sin(t*2+i)*8]],SK[i+1],6);line(c,[[x+30,y-30+Math.sin(t*2+i)*8],[x+34,y-52+Math.sin(t*2+i)*8]],'#8a5a3b',3);rr(c,x+28,y-62+Math.sin(t*2+i)*8,12,12,2,'#e0a040')}
   for(let i=0;i<3;i++)mouse(c,[372,622,664][i],GROUND-Math.abs(Math.sin(t*1.1+i*1.4))*[60,46,80][i],[1.05,1.1,.9][i],t,i);
   c.save();c.translate(388+((t*20)%560),470+Math.sin(t*.6)*24);c.rotate(Math.sin(t*.4)*.3);critter(c,'cow',0,0,1.05,t);c.restore();
   bub(c,cyc(t,4.2,['It is all cheese. The whole thing. We checked.','Houston, we have a cheeseboard.','I am lactose intolerant and very far from home.','That flag is a cocktail stick.','In space, no one can hear you brie.','Do not lick the landing site, Dave.','Aged four billion years. Notes of regret.']),560,400,17)}},
/* ---- The chase ---- */
chomp:{still(c,v){sky(c,v,[[0,'#04030f'],[.7,'#160d3a'],[1,'#3c1a5a']]);stars(c,v,170,360);
   const M=(p)=>{line(c,p,'#2f4bff',13);line(c,p,'#0a0722',7)};for(const p of[[[330,150],[540,150],[540,240],[430,240],[430,330]],[[640,120],[640,250],[760,250]],[[330,420],[330,320]],[[540,330],[700,330],[700,430]],[[860,140],[1050,140],[1050,250]],[[860,240],[860,360],[980,360]],[[1160,110],[1160,300],[1290,300]],[[1270,130],[1420,130],[1420,230]],[[1420,330],[1530,330],[1530,140]],[[60,140],[220,140],[220,300]],[[60,260],[60,420]]])M(p);
   hills(c,v,772,36,'#1a1040',301,260);playa(c,v,'#7d6a9a','#3f3260');sign(c,590,54,430,56,'THE GREAT GOBBLE','#ffd23e',INK,40);sign(c,590,116,330,26,'5 MPH. NO BRAKES. NO QUARTERS.','#fff',INK,15)},
 live(c,v,t,b){for(let i=0;i<(v.x1-v.x0)/58;i++)circ(c,v.x0+20+i*58,474,5.5,'#ffe6c4');circ(c,590,474,13+Math.sin(t*6)*3,'#ffe6c4');
   // off she goes, then back the other way with the tables turned
   const T=30,u=t%T,W=v.x1-v.x0+1300,out=u<T/2,q=(u%(T/2))/(T/2),dir=out?1:-1,x=out?v.x0-650+q*W:v.x1+650-q*W,G=[['#ff2020','YOUR EX'],['#ffb0e4','RENT'],['#20f0ff','MONDAY'],['#ffb040','DAVE']];
   for(let i=0;i<4;i++)ghostCar(c,out?x+250+i*122:x+250+i*122,GROUND-6,1.18,...G[i],t,out,dir,i);gobbler(c,x,GROUND-6,92,dir,t,b);
   bub(c,cyc(t,4.2,['She has the right of way. And the left.','That ghost is a golf cart. That golf cart is my ex.','Waka? I hardly know her.','DO NOT feed the art car.','She ate four bikes and a yurt.','The ghosts have a safety meeting at nine.','It is a school run, but gayer.']),590,410,17)}},
/* ---- A heart you can dance in ---- */
hearts:{still(c,v){sky(c,v,[[0,'#2a1a6a'],[.45,'#d0508f'],[.8,'#ffb070'],[1,'#ffe6a8']]);stars(c,v,90,260);glow(c,590,560,560,'#ffb0c8',.9);hills(c,v,756,46,'#6b3a6e',744,260);playa(c,v,'#e2a886','#8a5460');},
 live(c,v,t,b){const hit=Math.pow(1-b%1,2),q=14.6*(1+.018*hit),Z=(a,k)=>[590+16*Math.sin(a)**3*q*k,440-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*q*k];glow(c,590,440,390,'#ff3f7a',.35+.4*hit);heartCar(c,590,GROUND-2,.8,t,b,{heart:0,people:0,roof:0,name:'LIVE LOAD: GLAMOUR'});sign(c,590,GROUND-30,330,24,'GET IN THE HEART (IF YOU\'RE HOT ENOUGH)','#17142a','#ff8fb0',13);
   c.fillStyle='#3a0f3a77';c.beginPath();for(let i=0;i<49;i++)c.lineTo(...Z(i/48*TAU,1));c.fill();for(let i=0;i<20;i++){const a=i/20*TAU;line(c,[Z(a,1),Z(a+.3,.72)],'#ff9ab8',2.4)}
   // three floors of dancing
   for(const[y,w]of[[352,216],[478,196],[602,96]]){line(c,[[590-w,y],[590+w,y]],INK,15);line(c,[[590-w,y],[590+w,y]],'#ff5a90',9);for(let i=0;i<w/11;i++)circ(c,590-w+8+i*22,y,3.4,(i+Math.floor(b*2))%2?'#fff':'#ffd23e')}
   for(const[k,w,f]of[[1,19,INK],[1,12,'#ff3f7a'],[1,4,'#ffd6e4']])line(c,Array.from({length:61},(_,i)=>Z(i/60*TAU,k)),f,w);for(let i=0;i<34;i++)circ(c,...Z(i/34*TAU,1),5,(i+Math.floor(b*2))%2?'#fff':'#ffd23e');
   [[470,350,.78,0],[552,350,.78,1],[634,350,.78,2],[716,350,.78,3],[466,476,.86,4],[548,476,.86,5],[632,476,.86,6],[714,476,.86,7],[556,600,.86,8],[626,600,.86,9]].forEach(p=>heartDancer(c,p[0],p[1]-5,p[2],t,p[3],b));
   for(const[x,n]of[[492,10],[688,11]])heartDancer(c,x,262,.72,t,n,b);
   bub(c,cyc(t,4.2,['Capacity: hot people. We are full of hot people.','You\'re more of a ground person, sweetie.','Rated for four people. We are eleven and a headdress.','I have been in this heart since Wednesday.','Mind the sequins, they are load-bearing.','My cape has its own cape.','Is it art? It is up a ladder. It is art.','I cannot sit down. Structurally.','We rehearsed looking spontaneous.']),1130,300,17)}},
/* ---- Burn night ---- */
man:{still(c,v){sky(c,v,[[0,'#050314'],[.65,'#2a1040'],[1,'#8a3a3a']]);stars(c,v,380,640);hills(c,v,768,44,'#170a26',401,280);playa(c,v,'#9a6a52','#3f2430');for(let i=0,x=v.x0;x<v.x1;x+=20,i++){circ(c,x,GROUND-14-i*7%11,7,'#150a1e');rr(c,x-8,GROUND-9-i*7%11,16,24,5,'#150a1e')}},
 live(c,v,t,b,h,party){if(!party)manT=0;bigMan(c,590,t,party?manT:0);
   for(const x of[372,424,772]){const a=t*3.4+x;line(c,[[x,GROUND-24],[x,GROUND-60]],'#120616',7);circ(c,x,GROUND-68,8,'#120616');for(const d of[-1,1])for(let j=0;j<5;j++)circ(c,x+Math.cos(a*d-j*.17*d)*40,GROUND-54+Math.sin(a*d-j*.17*d)*40,9-j*1.6,j<2?'#ffd23e':'#ff6a1f')}
   if(!party)bub(c,cyc(t,4.4,['He took nine months to build. Eleven minutes to burn.','I am going to cry and then I am going to scream.','Whose lighter is this? WHOSE LIGHTER IS THIS?','Same time next year, big guy.','That is not smoke. That is feelings.','My ex is in there. As a note. As a NOTE, Dave.']),590,250,17)}}};
const adultAt=(c,x,y,s,o)=>at(c,x,y,s,()=>adult(c,o));
Object.assign(VENUE_ART,V6);
TOUCH.daft=(c,v,t)=>{critter(c,'raccoon',746,GROUND-2,1,t);for(let i=0;i<6;i++)rr(c,350+i*70,GROUND-7,16,6,2,LED[i%5])};
TOUCH.cheese=(c,v,t)=>{line(c,[[850,GROUND],[850,GROUND-96]],'#e0b070',5);poly(c,[[850,GROUND-96],[902,GROUND-84+Math.sin(t*2)*3],[850,GROUND-66]],'#ff3f9c');txt(c,'BRIE',868,GROUND-78,10,'#fff')};
TOUCH.chomp=(c,v,t)=>{for(let i=0;i<4;i++){circ(c,372+i*20,GROUND-8,6,'#e2353f');line(c,[[372+i*20,GROUND-12],[380+i*20,GROUND-26]],'#3f8f45',2)}};
TOUCH.hearts=(c,v,t,b)=>{for(let i=0;i<4;i++)fancy(c,[352,404,776,828][i],GROUND+3,.86,t,i+2,b)};
TOUCH.man=(c,v,t)=>{for(let i=0;i<5;i++)rr(c,336+i*24,GROUND-8-(i%2)*7,34,8,2,'#7a4a2a')};
STAGES.push(
{name:'Daft Punk at the Trash Fence (It Isn\'t)',art:'daft',song:4,tr:-1,g:1,nocar:1,dim:'#08062030',crowd:'#120f30',hat:'',line:[4,9,2,12,5],
 build(a){a.net(850,170);let y=fr(a,'truss',[930,1080],0,106);a.k(0,1005,0);a.b('toaster',965,y,72,58);a.k(8,1040,y);a.b('cooler',1180,0,64,50);a.b('toaster',1180,50,78,62);a.k(2,1180,112);y=fr(a,'speaker',[1290,1440],0,100,'truss',16,48);a.k(5,1365,0);a.b('disco',1365,y,56,56)}},
{name:'Moon Cheese',art:'cheese',song:8,tr:3,g:.55,nocar:1,sky:9,dim:'#0a052018',crowd:'#5a3a1a',hat:'alien',line:[12,6,13,0,1],
 build(a){a.ufo(900,330,150,40);a.k(6,900,348);let y=fr(a,'cheddar',[1010,1160],0,100,'brie',30,40);a.k(9,1085,0);a.b('brie',1050,y,90,34);a.k(4,1050,y+34);a.k(0,1135,y);a.b('cheddar',1310,0,120,80);a.b('brie',1310,80,140,32);a.b('cheddar',1275,112,56,50);a.k(1,1340,112);a.k(3,1430,0)}},
{name:'The Great Gobble',art:'chomp',song:9,tr:2,g:1,nocar:1,dim:'#0a061c30',crowd:'#1c1240',hat:'cat',line:[13,0,10,9,14],
 build(a){for(const x of[880,930])a.b('pellet',x,0,44,44);a.b('pellet',905,40,44,44);let y=fr(a,'truss',[1010,1160],0,108);a.k(7,1085,0);for(const x of[1040,1086])a.b('pellet',x,y,44,44);a.k(1,1140,y);a.lift(1280,250,130,70);a.k(8,1280,270);y=fr(a,'truss',[1310,1450],0,108);a.k(4,1380,0);a.b('candy',1345,y,40,60);a.k(2,1410,y)}},
{name:'Robot Heart-ish: Get In The Heart (If You\'re Hot Enough)',art:'hearts',song:2,tr:3,g:1,nocar:1,sky:9,dim:'#fff0e00c',crowd:'#5a2f5a',hat:'phone',line:[8,2,4,15,11],
 build(a){a.b('trunk',900,0,84,58);a.k(10,900,58);let y=fr(a,'speaker',[1000,1150],0,104,'truss',16,50);a.k(2,1075,0);a.b('wireheart',1040,y,104,94);a.k(9,1130,y);y=fr(a,'truss',[1260,1420],0,104);a.k(8,1340,0);a.b('trunk',1300,y,80,56);a.k(1,1300,y+56);a.b('wireheart',1390,y,96,88)}},
{name:'Burn Night',art:'man',song:0,tr:-2,g:1,nocar:1,sky:9,dim:'#0a041822',crowd:'#12060f',hat:'',line:[3,5,0,14,1,4],
 build(a){let y=fr(a,'wood',[900,1050],0,106);a.k(5,975,0);a.b('boomer',930,y,46,46);a.k(0,1020,y);a.b('hay',1160,0,84,48);a.b('hay',1160,48,84,48);a.k(9,1160,96);y=fr(a,'wood',[1270,1430],0,106);a.k(8,1350,0);a.b('boomer',1305,0,42,42);let z=fr(on(a,y),'wood',[1300,1400],0,70);a.k(3,1350,y);a.k(10,1350,y+z)}});
/* The sparkle pony: a grown woman with eleven suitcases and no water. Kicks both boots off, dead ahead */
LINEUP.push({name:'Sparkle pony',trick:'kicks both boots straight ahead',wing:['#ff9be6','#fff3b0'],w:36,h:86,dens:.0046});
const whiteBoot=(c,s)=>{poly(c,[[-s*.5,-s*1.5],[s*.4,-s*1.5],[s*.4,s*.3],[s*1.1,s*.6],[s*1.1,s],[-s*.5,s]],INK);poly(c,[[-s*.34,-s*1.34],[s*.24,-s*1.34],[s*.24,s*.42],[s*.92,s*.7],[s*.92,s*.78],[-s*.34,s*.78]],'#fff');for(let i=0;i<4;i++){rr(c,-s*.4,-s*1.1+i*s*.42,s*.72,s*.15,0,'#c3c8d6');rr(c,-s*.05,-s*1.15+i*s*.42,s*.25,s*.25,1,GOLD)}};
{const base=bit;bit=function(c,k,s){k==='wboot'?whiteBoot(c,s):base(c,k,s)}}
{const base=prop;prop=function(c,k,t,beat){if(k!==16)return base(c,k,t,beat);c.save();const S=SK[2],w=Math.sin(t*6)*5,L=(p,f,q)=>{line(c,p,INK,q+3);line(c,p,f,q)};
  for(const d of[-1,1]){L([[d*8,-34],[d*17,-14],[d*(20+w*.4),6+w*.5]],'#ffd35a',6);for(let i=0;i<4;i++)circ(c,d*(10+i*3),-26+i*9,2.6,LED[i]);circ(c,d*(20+w*.4),9+w*.5,3.4,'#ff3f9c')}
  for(const d of[-1,1]){L([[d*5,8],[d*7,24]],S,8);c.save();c.translate(d*8,37);c.scale(d,1);whiteBoot(c,9.5);c.restore()}
  L([[0,-16],[0,4]],S,15);rr(c,-11.5,-19,23,10.5,4,INK);rr(c,-10,-17.5,20,7.5,3,'#ff5ac8');rr(c,-11.5,0,23,12,4,INK);rr(c,-10,1.5,20,9,3,'#ff5ac8');for(let i=0;i<9;i++){circ(c,-8+i*2,-14+(i%2)*2.6,1.1,'#fff');line(c,[[-9+i*2.2,10],[-9+i*2.2+w*.3,18]],i%2?'#fff3b0':'#7dffea',1.7)}
  L([[-10,-17],[-20,-28],[-13,-42]],S,5.5);L([[10,-17],[22,-9],[12,2]],S,5.5);
  circ(c,0,-35,13,INK);circ(c,0,-35,11,S);c.fillStyle='#ffd35a';c.beginPath();c.ellipse(0,-39,12,9,0,Math.PI,TAU);c.fill();shades(c,0,-36,21,'#ff3f9c');line(c,[[-3,-28],[0,-27],[4,-29]],'#c4205e',2);
  poly(c,[[-3,-46],[3,-46],[0,-63]],INK);poly(c,[[-2,-46],[2,-46],[0,-60]],GOLD);for(const d of[-1,1])poly(c,[[d*5,-46],[d*11,-44],[d*10,-54]],'#ffd35a');for(let i=0;i<4;i++){const a=t*2+i*1.6;circ(c,Math.cos(a)*24,-16+Math.sin(a*1.3)*30,1.8,'#fff')}c.restore()}}
LINES.prop.push(['Do NOT touch my braids!','I need a shower and an audience!','Which of you is carrying my bags?','I packed eleven outfits and no water!','Is there a VIP dust?','I don\'t camp. I APPEAR.']);
LINES.kick=['THESE BOOTS WERE EXPENSIVE!','Fetch!','Buckle up, bitches!','I can\'t walk in them anyway!','That\'s a size nine opinion!'];
