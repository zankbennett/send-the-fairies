'use strict';
/* Four proper camps. Spanky's Wine Bar and GlamCocks, who are always next door to each other; Opulent Temple, on the night everybody
   wears white; and Pink Mammoth, where it's all pink. ALL of it. */
{
const G=GROUND;
/* somebody bent over a barrel, on purpose, in enormous bloomers. They signed a form */
const volunteer=(c,x,y,s,hit,k)=>{c.save();c.translate(x,y);c.scale(s,s);const w=hit*7;boxy(c,-86,-54,52,54,'#8a3f3a',8);for(const v of[-44,-14])rr(c,-86,v,52,5,1,'#e0a24a');
  for(const d of[0,13]){line(c,[[d-4,-44],[d,-2]],INK,13);line(c,[[d-4,-44],[d,-3]],'#fff4dc',9);rr(c,d-8,-10,19,10,3,INK)}
  line(c,[[0,-58],[-54,-66]],INK,29);line(c,[[0,-58],[-54,-66]],'#3f8f7a',24);line(c,[[-58,-60],[-76,-34]],INK,11);line(c,[[-58,-60],[-76,-34]],'#e0a878',7);
  circ(c,-72,-72,15,INK);circ(c,-72,-72,12.5,'#e0a878');c.fillStyle='#5a2f1e';c.beginPath();c.arc(-72,-75,12.5,Math.PI,TAU);c.fill();for(const d of[-6,4]){circ(c,-73+d,-71,3,'#fff');circ(c,-73+d+(hit>.3?0:1),-71,1.6,INK)}hit>.3?ell(c,-73,-63,4,4.4,INK):line(c,[[-79,-64],[-73,-61],[-67,-64]],INK,2);
  c.translate(8,-60);c.scale(1+w*.016,1-w*.012);circ(c,0,0,31,INK);circ(c,0,0,28,k);for(let i=0;i<9;i++){const a=i*2.4;circ(c,Math.cos(a)*i*2.7,Math.sin(a)*i*2.7,3.6,'#fff')}for(let i=0;i<7;i++)circ(c,-18+i*6,27,4.4,'#fff');c.restore()};
/* the machine: five paddles on a wheel, and it knows what it's doing */
const paddles=(c,x,y,r,a)=>{for(let i=0;i<5;i++){const q=a+i*TAU/5;c.save();c.translate(x,y);c.rotate(q);line(c,[[0,0],[r*.62,0]],INK,11);line(c,[[0,0],[r*.62,0]],'#c98a52',6);rr(c,r*.5,-15,r*.5,30,11,INK);rr(c,r*.5+3,-12,r*.5-6,24,9,['#c4205e','#ffd23e'][i%2]);heart(c,r*.75,0,6,'#fff');c.restore()}circ(c,x,y,14,INK);circ(c,x,y,10,GOLD)};
const bottle=(c,x,y,k,s=1)=>{rr(c,x-6*s,y-30*s,12*s,30*s,3,INK);rr(c,x-3.5*s,y-44*s,7*s,17*s,2,INK);rr(c,x-4*s,y-28*s,8*s,26*s,2,k);rr(c,x-4*s,y-20*s,8*s,10*s,0,'#fff4dc')};
const glass=(c,x,y,s=1)=>{line(c,[[x,y],[x,y-13*s]],'#dff6ff',2);line(c,[[x-6*s,y],[x+6*s,y]],'#dff6ff',2.4);c.fillStyle='#dff6ff99';c.beginPath();c.ellipse(x,y-20*s,7*s,9*s,0,0,TAU);c.fill();c.fillStyle='#a01848';c.beginPath();c.ellipse(x,y-18*s,6*s,6.4*s,0,0,Math.PI);c.fill()};
/* a six foot rooster is a small one. s=1 is about 300 tall */
const rooster=(c,x,y,s,t,b,crow=0)=>{c.save();c.translate(x,y);c.scale(s,s);const h=Math.sin(b*Math.PI)*.03;
  for(let i=0;i<9;i++){const a=-Math.PI+.35+i*.19+h*(i-4)*.5+(crow?Math.sin(t*9+i)*.03:0);for(const[l,w,k]of[[178,27,INK],[170,21,LED[i%5]],[104,10,'#ffffff55']])petal(c,-44,-112,a,l,w,k);const e=[-44+Math.cos(a)*148,-112+Math.sin(a)*148];circ(c,...e,9,INK);circ(c,...e,6.5,(i+Math.floor(b*2))%2?'#fff':'#ffd23e')}
  for(const d of[-1,1]){line(c,[[d*20,-46],[d*22,-6]],INK,15);line(c,[[d*20,-46],[d*22,-7]],'#ffb02e',9);for(const u of[-14,0,14])line(c,[[d*22,-6],[d*22+u,0]],INK,8);rr(c,d*20-15,-54,30,16,6,INK);rr(c,d*20-12,-51,24,10,4,'#ff3fa4')}
  const body=(r,k)=>{c.fillStyle=k;c.beginPath();c.moveTo(-74-r,-126);c.bezierCurveTo(-78-r,-40+r,52+r,-24+r,66+r,-112);c.bezierCurveTo(74+r,-164,60+r,-196,62+r,-236-r);c.lineTo(14-r,-236-r);c.bezierCurveTo(12-r,-176,-30,-150-r,-74-r,-126);c.fill()};body(7,INK);body(0,'#ff3fa4');c.save();c.beginPath();c.rect(-90,-250,180,230);c.clip();
  for(let i=0;i<46;i++){const u=-52+(i*37)%112,v=-214+(i*53)%160;if(u>-10||v>-130){const q=Math.sin(t*4+i*1.9);if(q>-.2)circ(c,u,v,3+q*2,q>.6?'#fff':'#ffb0dc')}}c.restore();
  poly(c,[[-52,-124],[14,-128],[-10,-78],[-46,-90]],INK);poly(c,[[-46,-120],[6,-123],[-13,-84],[-42,-94]],'#7a4bd0');
  c.translate(38,-236);c.rotate(crow?-.5:h);for(const[u,v,r]of[[-22,-44,15],[-2,-56,18],[20,-46,14]]){circ(c,u,v,r+4,INK)}circ(c,0,-14,35,INK);for(const[u,v,r]of[[-22,-44,15],[-2,-56,18],[20,-46,14]])circ(c,u,v,r,'#e2352f');circ(c,0,-14,31,'#ff6fc0');
  const o=crow?12+Math.sin(t*14)*3:2;poly(c,[[26,-26],[72,-18-o],[28,-8]],INK);poly(c,[[28,-23],[64,-18-o],[29,-12]],'#ffb02e');poly(c,[[26,-10],[60,-4+o],[24,4]],INK);poly(c,[[27,-8],[53,-4+o],[25,1]],'#ff8a2e');ell(c,24,20,11,17,INK);ell(c,24,20,8,14,'#e2352f');shades(c,8,-22,54,'#1b0a35');c.restore()};
/* the lads. Sequins, feathers, and more leg than the desert is used to */
const showman=(c,x,y,s,n,t,b)=>{const K=['#ffd23e','#7dffea','#ff3fa4','#a06bff'][n%4],w=Math.sin(b*Math.PI+n)*8;c.save();c.translate(x,y);c.scale(s,s);for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6+Math.sin(t*2+i)*.04;for(const[l,q,k]of[[62,11,INK],[57,8,i%2?K:'#fff']])petal(c,0,-70,a,l,q,k)}c.restore();
  adultAt(c,x,y,s,{skin:SK[n%5],hair:HR[(n*2)%5],beard:n%2?8:0,top:K,legs:SK[n%5],arms:[[[-13,-82],[-30,-84+w],[-32,-112+w]],[[13,-82],[30,-84-w],[32,-112-w]]]});c.save();c.translate(x,y);c.scale(s,s);rr(c,-14,-50,28,16,4,INK);rr(c,-12,-48,24,12,3,K);for(let i=0;i<9;i++)circ(c,-10+(i*7)%22,-82+(i*11)%42,1.8,'#fff');for(const d of[-1,1])rr(c,d*8-7,-14,14,14,3,INK),rr(c,d*8-5,-12,10,10,2,'#ff3fa4');poly(c,[[-13,-114],[-18,-132],[-7,-122],[0,-138],[7,-122],[18,-132],[13,-114]],INK);poly(c,[[-11,-115],[-14,-127],[-6,-119],[0,-132],[6,-119],[14,-127],[11,-115]],K);c.restore()};
/* she runs the place, whichever place it is */
const queen=(c,x,y,s,t,b)=>{c.save();c.translate(x,y);c.scale(s,s);const w=Math.sin(b*Math.PI)*3;for(const[u,v,r]of[[0,-140,27],[-18,-126,20],[18,-126,20],[-11,-158,18],[12,-160,17],[0,-174,13]])circ(c,u+w*.4,v,r+3,INK);for(const[u,v,r]of[[0,-140,27],[-18,-126,20],[18,-126,20],[-11,-158,18],[12,-160,17],[0,-174,13]])circ(c,u+w*.4,v,r,'#ffe14d');poly(c,[[-17,-88],[17,-88],[12,-56],[46,0],[-46,0],[-12,-56]],INK);poly(c,[[-14,-86],[14,-86],[9,-56],[41,-3],[-41,-3],[-9,-56]],'#7a4bd0');for(let i=0;i<24;i++)circ(c,-26+(i*19)%52,-8-(i*13)%44*(1-Math.abs(-26+(i*19)%52)/46),2,LED[(i+Math.floor(b*2))%5]);c.restore();
  adultAt(c,x,y,s,{skin:SK[1],hair:'#ffe14d',fem:1,robe:0,top:'#7a4bd0',legs:'#7a4bd0',legP:[[[0,-44],[0,-40]],[[0,-44],[0,-40]]],arms:[[[-13,-82],[-28,-70],[-24,-46]],[[13,-82],[24,-92],[12,-101]]]});c.save();c.translate(x,y);c.scale(s,s);for(const d of[-1,1]){line(c,[[d*2,-114],[d*8,-118]],INK,2.6);ell(c,d*5,-111.5,4,2,'#3fd0c0')}ell(c,0,-99,5,3,'#e2204f');rr(c,8,-107,6,16,3,INK);circ(c,11,-108,5.4,INK);circ(c,11,-108,3.6,'#c3c8d6');c.restore()};
/* fur, all the way along something */
const shag=(c,P,k,l=17,t=0)=>{for(const[z,q]of[[4,INK],[0,k]])P.forEach(([x,y],i)=>poly(c,[[x-9-z*.6,y-6],[x+9+z*.6,y-6],[x+Math.sin(t*1.6+i)*2.4,y+l+(i%3)*5+z*1.6]],q))};
const mammoth=(c,x,y,s,t,b,o={})=>{c.save();c.translate(x,y);c.scale(s,s);const M='#ff6fb8',L='#ff9ed2',D='#d9408f',j=Math.abs(Math.sin(b*Math.PI))*5,E=(u,v,a,q,k)=>{ell(c,u,v,a+5,q+5,INK);ell(c,u,v,a,q,k)};
  for(const[u,k]of[[-88,D],[52,D],[-124,M],[14,M]]){rr(c,u-5,-86,56,86,14,INK);rr(c,u,-84,46,80,11,k);shag(c,[[u+9,-62],[u+24,-60],[u+38,-62]],k,16,t);for(let i=0;i<3;i++)circ(c,u+9+i*14,-6,6,'#ffd6ec')}
  c.translate(0,-j);line(c,[[-168,-160],[-186,-112+Math.sin(t*3)*8]],INK,13);line(c,[[-168,-160],[-186,-112+Math.sin(t*3)*8]],M,7);
  E(-46,-148,130,84,M);E(64,-190,74,68,M);shag(c,Array.from({length:13},(_,i)=>[-158+i*18,-92-Math.abs(i-6)*3.4]),M,30,t);
  for(let i=0;i<34;i++){const u=-150+(i*47)%220,v=-206+(i*31)%106;if(((u+46)/124)**2+((v+148)/76)**2<1)line(c,[[u,v],[u+3+Math.sin(t+i),v+13]],i%2?L:D,3)}
  E(118,-196,58,56,M);shag(c,Array.from({length:7},(_,i)=>[82+i*12,-240+Math.abs(i-3)*4]),L,18,t);circ(c,118,-256,24,INK);circ(c,118,-256,20,L);for(let i=0;i<5;i++)line(c,[[104+i*7,-262],[102+i*8,-280-(i%2)*6]],L,6);
  // the ear, the trunk, and what comes out of it
  const f=Math.sin(b*Math.PI)*.12;c.save();c.translate(80,-206);c.rotate(f);E(-14,22,26,37,D);ell(c,-14,24,15,24,'#ffb7df');c.restore();
  const T=[[162,-196],[196,-166],[204,-122],[214,-92],[240,-88],[252,-112]];for(const[k,w]of[[INK,35],[M,26]]){c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(...T[0]);c.bezierCurveTo(...T[1],...T[2],...T[3]);c.quadraticCurveTo(...T[4],...T[5]);c.stroke()}for(let i=0;i<4;i++)line(c,[[190+i*4,-166+i*21],[212+i*2,-170+i*20]],D,3);
  for(const[k,w]of[[INK,18],['#fff4fa',12]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(146,-156);c.quadraticCurveTo(158,-96,214,-132);c.stroke()}
  shades(c,132,-208,70,'#8a1458');c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(132,-172,14,.2,1.9);c.stroke();
  if(o.top)o.top();c.restore()};

/* ---------- Spanky's Wine Bar ---------- */
VENUE_ART.spankys={still(c,v){desert(c,v,[[0,'#2a0f3c'],[.5,'#8a2450'],[.8,'#e8703a'],[1,'#ffc46a']],'#4a1c3a','#36142e',70);playa(c,v,'#c98f6e','#7a4550');
  // the front of the place: proper wood, stolen curtains
  rr(c,556,438,318,G-438,6,INK);rr(c,562,444,306,G-444,4,'#6b2a30');for(let i=0;i<13;i++)line(c,[[568+i*24,446],[568+i*24,G]],'#4c1a22',3);
  poly(c,[[540,446],[890,446],[862,404],[568,404]],INK);poly(c,[[550,441],[880,441],[857,409],[573,409]],'#a03a3a');for(let i=0;i<14;i++)poly(c,[[556+i*23.2,441],[579+i*23.2,441],[567.5+i*23.2,461]],i%2?'#fff4dc':'#c4205e');
  rr(c,584,480,264,118,5,INK);rr(c,589,485,254,108,3,'#2a0f1c');for(const y of[534,590])rr(c,589,y,254,6,1,'#c98a52');for(let i=0;i<16;i++)bottle(c,601+i*15.4,534,['#2f7a4a','#7a1838','#c9a24a','#3a2a6a'][i*7%4],.92);for(let i=0;i<8;i++)glass(c,604+i*31,590,1.15);
  for(const d of[-1,1])poly(c,[[715+d*158,462],[715+d*98,462],[715+d*128,560],[715+d*158,650]],'#c4205e');
  // the bar itself
  rr(c,572,690,290,110,5,INK);rr(c,577,695,280,105,3,'#8a4a32');rr(c,562,680,310,17,5,INK);rr(c,565,683,304,11,4,'#d9955a');for(let i=0;i<4;i++){rr(c,592+i*66,712,52,70,4,'#6b3226');heart(c,618+i*66,744,13,'#c4205e')}
  // and next door, over the fence, somebody's cockerel
  c.save();c.globalAlpha=.9;rooster(c,1500,772,.62,1,.2);c.restore();sign(c,1500,558,150,28,'GLAMCOCKS','#1b0a35','#ff8fd8',18)},
 live(c,v,t,b,hot,party){const u=(t*.42)%1,hit=Math.pow(1-(t*2.1)%1,3),a=t*2.1*TAU/5;
  // her sign, which joins in
  sign(c,715,300,330,62,'SPANKY\'S','#7a1838','#ffd23e',46);sign(c,715,370,300,28,'WINE BAR. AMONG OTHER THINGS.','#ffd23e','#5a1028',14.5);
  for(let i=0;i<22;i++)circ(c,556+i*15.2,291+(i%2)*1,3.6,(i+Math.floor(b*2))%2?'#fff':'#ff9a2e');
  c.save();c.translate(912,352);c.rotate(-.75+hit*.75);rr(c,-7,-8,14,56,5,INK);rr(c,-4,-6,8,51,3,'#c98a52');rr(c,-26,-76,52,74,18,INK);rr(c,-21,-71,42,64,14,'#c4205e');heart(c,0,-38,14,'#ffd23e');c.restore();if(hit>.5)glow(c,890,330,70,'#ffd23e',hit*.6);
  // behind the bar
  for(const[x,n]of[[640,2],[742,3]])burner(c,x,786,1.12,n,t+n,b*.5+n,{arms:[[[-13,-82],[-26,-72],[-22,-98+Math.sin(t*3+n)*4]],[[13,-82],[25,-72],[24,-96]]]});rr(c,562,680,310,17,5,INK);rr(c,565,683,304,11,4,'#d9955a');rr(c,577,697,280,103,0,'#8a4a32');for(let i=0;i<4;i++){rr(c,592+i*66,712,52,70,4,'#6b3226');heart(c,618+i*66,744,13+hit*2,'#c4205e')}
  for(let i=0;i<6;i++)i%3===2?bottle(c,590+i*50,682,'#7a1838',1.05):glass(c,590+i*50,682,1.2);
  // the machine, and tonight's volunteer
  c.save();c.translate(-61,0);boxy(c,498,G-34,62,34,'#4a2a3a',4);txt(c,'NEXT!',529,G-12,15,'#ffd23e');poly(c,[[512,G-32],[546,G-32],[535,G-104],[523,G-104]],INK);poly(c,[[517,G-34],[541,G-34],[532,G-101],[526,G-101]],'#8b93a8');paddles(c,529,G-106,62,a+.2);c.restore();
  c.save();c.translate(541,G+2);c.scale(-1,1);volunteer(c,0,0,.92,hit,'#ff3fa4');c.restore();if(hit>.55){c.save();c.translate(520,G-118);c.rotate(-.12);txt(c,Math.floor(t*2.1)%3?'THWACK':'THANK YOU',0,0,21,'#ffd23e');c.restore()}
  if(party)for(let i=0;i<26;i++){const q=(t*.8+i/26)%1;c.save();c.globalAlpha=1-q;circ(c,715+Math.sin(i*2.7)*q*190,680-Math.sin(q*3)*170+q*90,5,i%3?'#a01848':'#ffd23e');c.restore()}
  bub(c,cyc(t,4.2,['Red, white, or over the knee?','It\'s got notes of oak. And handprint.','Ask first. Thank after. Tip the barrel.','That\'s your tenth stamp. This one\'s free.','I only came in for a Merlot.','Full-bodied. The wine\'s nice too.','Swirl. Sniff. Bend.','Next door\'s cockerel\'s off again.']),715,606,15)}};
TOUCH.spankys=(c,v,t)=>{critter(c,'cat',846,682,.8,t)};

/* ---------- GlamCocks ---------- */
VENUE_ART.glamcocks={still(c,v){desert(c,v,[[0,'#07112e'],[.5,'#2a1a6a'],[.8,'#b0358a'],[1,'#ff8a5a']],'#2a1650','#1f0f3c',90);playa(c,v,'#a87a9c','#4c2f62');
  // a proper staircase, for making an entrance on
  for(let i=0;i<5;i++){const w=390-i*34,y=G-22-i*22;rr(c,655-w/2,y,w,23,3,INK);rr(c,655-w/2+3,y+3,w-6,17,2,i%2?'#ff3fa4':'#7a2ad0')}
  for(const x of[468,846]){rr(c,x-13,330,26,G-330,4,INK);rr(c,x-9,334,18,G-338,3,'#e8b93e');for(let y=352;y<G-20;y+=30)rr(c,x-9,y,18,5,0,'#a8781e')}
  // next door
  rr(c,1424,690,150,110,4,'#3a1428');poly(c,[[1412,692],[1586,692],[1570,664],[1428,664]],'#5a1c34');for(let i=0;i<3;i++)rr(c,1440+i*44,712,30,34,3,'#ffb45a');sign(c,1500,626,140,26,'SPANKY\'S','#7a1838','#ffd23e',17)},
 live(c,v,t,b,hot,party){const crow=party||t%9>7.4,on=i=>(i+Math.floor(b*2))%2;
  beams(c,655,G-100,5,t*.7,LED,900,.5,.13);for(let i=0;i<5;i++)for(const d of[-1,1]){const w=390-i*34;for(let k=0;k<4;k++){const x=655+d*(w/2-10-k*22),y=G-11-i*22;circ(c,x,y,3,on(i+k)?'#fff':'#ffd23e')}}
  rooster(c,648,G-108,1.02,t,b,crow);
  for(const x of[468,846])for(let i=0;i<6;i++){const y=352+i*72;if(on(i))glow(c,x,y,30,'#ffd98a',.7);circ(c,x,y,5.5,on(i)?'#fff':'#ffd98a')}
  sign(c,656,226,440,66,'GLAMCOCKS','#1b0a35','#ff8fd8',52);sign(c,656,300,300,27,'UP ALL NIGHT. UP AT DAWN.','#ffd23e',INK,15.5);for(let i=0;i<29;i++)for(const y of[218,300-6])if(y<250)circ(c,440+i*15.4,y,3.6,on(i)?'#fff':'#ff3fa4');
  for(const[x,i,n]of[[540,0,0],[770,0,1],[494,-1,2],[818,-1,3]])showman(c,x,i<0?G+2:G-22,1.02,n,t,b*.5+n*.5);queen(c,656,G-14,.94,t,b*.5);
  if(crow){c.save();c.translate(846,430);c.rotate(-.08+Math.sin(t*9)*.03);sign(c,0,0,270,44,'COCK-A-DOODLE-DO!','#fff',INK,23);c.restore()}
  if(party)for(let i=0;i<34;i++){const q=(t*.35+i/34)%1,x=430+(i*137)%450;c.save();c.globalAlpha=1-q*.7;c.translate(x+Math.sin(t*2+i)*24,220+q*580);c.rotate(Math.sin(t*2+i));petal(c,0,0,0,26,7,LED[i%5]);c.restore()}
  bub(c,cyc(t,4.2,['Darling. You\'re UNDERdressed.','That\'s not a costume, that\'s a Tuesday.','He\'s up at five. He\'s ALWAYS up at five.','Mind the feathers. And the feelings.','More sequins. No. MORE.','Everybody loves a big one. He\'s nine metres.','We\'re here, there\'s beer, get out of my light.','I can hear next door getting spanked.']),656,349,15)}};
TOUCH.glamcocks=(c,v,t)=>{critter(c,'dog',430,G+6,.8,t)};

/* ---------- Opulent Temple ---------- */
const OX=652,OY=520;
VENUE_ART.opulent={still(c,v){desert(c,v,[[0,'#04041a'],[.55,'#1a1650'],[.85,'#5a3a8a'],[1,'#c98a7a']],'#171238','#100c2a',150);playa(c,v,'#9a8fae','#453c62');
  for(const[x,w,h]of[[478,66,410],[826,66,410]]){rr(c,x-w/2-4,G-h-4,w+8,h+4,4,INK);rr(c,x-w/2,G-h,w,h,3,'#1a1630');for(let i=0;i<7;i++){const y=G-h+10+i*57;rr(c,x-w/2+5,y,w-10,50,3,'#2c2650');circ(c,x,y+27,19,INK);circ(c,x,y+27,15,'#4a4280');circ(c,x,y+27,6,'#c9a24a');circ(c,x-18,y+9,4,'#c9a24a');circ(c,x+18,y+9,4,'#c9a24a')}poly(c,[[x-w/2-8,G-h],[x+w/2+8,G-h],[x,G-h-66]],INK);poly(c,[[x-w/2,G-h-4],[x+w/2,G-h-4],[x,G-h-57]],GOLD);circ(c,x,G-h-66,8,GOLD)}
  for(let i=0;i<4;i++){const w=268-i*30,y=G-24-i*24;rr(c,OX-w/2,y,w,25,3,INK);rr(c,OX-w/2+3,y+3,w-6,19,2,i%2?'#c9a24a':'#f4ead0')}
  for(const d of[-1,1])line(c,[[OX+d*58,G-96],[OX+d*82,OY+80]],INK,22),line(c,[[OX+d*58,G-96],[OX+d*82,OY+80]],GOLD,14)},
 live(c,v,t,b,hot,party){const q=Math.pow(1-b%1,2),bar=Math.floor(b)%4===0||party,on=i=>(i+Math.floor(b*2))%2;
  beams(c,OX,OY,8,t*.35,['#ffffff','#ffd98a','#c9b8ff'],1100,.9,.14);
  for(let i=0;i<14;i++)for(const x of[478,826])circ(c,x,G-375+Math.floor(i/2)*57,8+q*2.5,'#7a6cd0');
  // what they're famous for: it's round, it's gold, and it's on fire
  if(bar)for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6,R=134;c.save();c.translate(OX+Math.cos(a)*R,OY+Math.sin(a)*R);c.rotate(a+Math.PI/2);blaze(c,0,0,(74+(i%2)*26)*(.5+q*.8),30,t+i,3);c.restore()}
  for(const x of[478,826])if(bar||party)blaze(c,x,G-482,120*(.55+q*.7),44,t+x,4);if(bar)glow(c,OX,OY-60,360,'#ff8a2a',.25+q*.35);
  for(const[r,w,k]of[[118,36,INK],[118,27,GOLD],[118,9,'#fff0c0']]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(OX,OY,r,0,TAU);c.stroke()}for(let i=0;i<24;i++){const a=i*TAU/24;circ(c,OX+Math.cos(a)*118,OY+Math.sin(a)*118,5,on(i)?'#fff':'#ff8a2a')}
  circ(c,OX,OY,100,'#120c30');for(let i=0;i<5;i++){c.strokeStyle=['#7a4bd0','#c9a24a'][i%2];c.lineWidth=2.5;c.globalAlpha=.65;c.beginPath();c.arc(OX,OY,((t*26+i*20)%100),0,TAU);c.stroke()}c.globalAlpha=1;
  c.save();c.beginPath();c.arc(OX,OY,100,0,TAU);c.clip();djGuy(c,OX,OY+74,1.18,t,b);c.restore();rr(c,OX-88,OY+60,176,38,6,INK);rr(c,OX-84,OY+64,168,30,4,GOLD);circ(c,OX+62,OY+79,11,INK);circ(c,OX+62,OY+79,8,bar?'#ff3a3a':'#a01818');txt(c,'FIRE. DO NOT. (DO)',OX-14,OY+84,12.5,INK);
  sign(c,OX,232,480,60,'OPULENT TEMPLE','#120c30','#ffd98a',45);sign(c,OX,300,372,27,'WEAR WHITE. IT WAS WHITE WHEN WE STARTED.','#fffaf0',INK,13.5);
  // everybody in white, or what used to be
  for(let i=0;i<8;i++){const x=452+i*57,d=['#fffdf5','#efe3cd','#d9c3a0'][i%3];burner(c,x,G+4+(i%2)*4,.98,i,t+i,b+i*.5,{top:d,legs:d,fem:i%2})}
  if(party)for(let i=0;i<16;i++){const u=(t*.5+i/16)%1;c.globalAlpha=1-u;circ(c,OX+Math.sin(i*2.4+u*4)*(80+u*220),OY-90-u*330,3+i%3,i%2?'#ffd23e':'#ff7a1f')}c.globalAlpha=1;
  bub(c,cyc(t,4.2,['I wore white. I was so young.','It\'s not dust, it\'s ivory.','Who gave the DJ a FIRE button?','That\'s not a drop. That\'s a gas main.','My eyebrows were a gift anyway.','We\'ve been here since 2003. My knees certainly have.','White wine only. We mean it.','Is this sacred? My trousers feel sacred.']),OX,G-140,15)}};
TOUCH.opulent=(c,v,t)=>{critter(c,'llama',420,G+4,.8,t)};

/* ---------- Pink Mammoth ---------- */
VENUE_ART.pinkmammoth={still(c,v){desert(c,v,[[0,'#ff5aa8'],[.5,'#ff9acb'],[1,'#ffe0ef']],'#f06aae','#e0559c');circ(c,1250,220,78,'#fff0f7');playa(c,v,'#ffc4de','#ec7ab2');
  for(const[x,y]of[[180,150],[520,110],[980,170],[1420,330]])for(const[u,w,r]of[[-34,6,24],[0,-8,34],[36,4,26]])circ(c,x+u,y+w,r,'#ffe6f2');
  for(const[x,s]of[[1090,.5],[1330,.62],[1490,.45]]){poly(c,[[x-110*s,768],[x,768-150*s],[x+110*s,768]],'#e85aa0');poly(c,[[x-22*s,768],[x,768-96*s],[x+22*s,768]],'#b8347c')}},
 live(c,v,t,b,hot,party){const on=i=>(i+Math.floor(b*2))%2;
  mammoth(c,628,G-4,1.2,t,b,{top(){// up top: a sofa cushion, a DJ, and a parasol
    rr(c,-118,-246,150,24,9,INK);rr(c,-114,-242,142,16,7,'#ffd6ec');for(let i=0;i<8;i++)circ(c,-108+i*19,-220,5.4,i%2?'#fff':'#c4207a');djGuy(c,-46,-244,.72,t,b);line(c,[[8,-240],[8,-362]],INK,7);line(c,[[8,-240],[8,-362]],'#fff',3);c.fillStyle=INK;c.beginPath();c.arc(8,-344,60,Math.PI,TAU);c.fill();for(let i=0;i<6;i++){c.fillStyle=i%2?'#ffe6f2':'#ff3f9c';c.beginPath();c.moveTo(8,-398);c.arc(8,-347,55,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6);c.fill()}}});
  // bubbles. Pink ones
  for(let i=0;i<16;i++){const q=(t*.28+i/16)%1,x=930+Math.sin(i*2.3+t)*22+q*70*(i%2?1:-.6),y=G-148-q*400;c.globalAlpha=(1-q)*.8;circ(c,x,y,7+i%4*4,'#ffd0e8');circ(c,x-3,y-4,2.6+i%3,'#fff')}c.globalAlpha=1;
  // the bar
  rr(c,420,G-84,150,84,6,INK);rr(c,425,G-79,140,79,4,'#ff3f9c');rr(c,410,G-96,170,16,5,INK);rr(c,413,G-93,164,10,4,'#ffd6ec');sign(c,495,G-66,122,32,'PINK DRINKS','#fff0f7','#c4207a',17);txt(c,'FLAVOUR: PINK',495,G-14,12,'#fff');for(let i=0;i<5;i++){const x=432+i*31;rr(c,x-7,G-118,14,23,3,INK);rr(c,x-5,G-116,10,19,2,'#ff8fc8');line(c,[[x,G-114],[x+7,G-130]],'#fff',2.4)}
  for(const[x,n]of[[700,1],[770,3],[838,0]])burner(c,x,G+4,1.04,n,t+n,b+n*.5,{top:['#ff3f9c','#ffc0de','#d9408f'][n%3],legs:'#ff8fc8',hair:'#ff5aa8'});
  sign(c,640,164,470,62,'PINK MAMMOTH','#ff3f9c','#fff',48);sign(c,640,234,300,27,'EVERYTHING IS PINK. EVERYTHING.','#fff0f7','#c4207a',15);for(let i=0;i<31;i++)circ(c,408+i*15.5,155,4,on(i)?'#fff':'#ffb0d8');
  if(party)for(let i=0;i<40;i++){const q=(t*.4+i/40)%1;c.save();c.globalAlpha=1-q*.6;c.translate(400+(i*173)%800+Math.sin(t*2+i)*26,120+q*680);c.rotate(t*2+i);rr(c,-6,-4,12,8,2,['#fff','#ff3f9c','#ffc0de'][i%3]);c.restore()}
  bub(c,cyc(t,4.2,['What colour would you call that? PINK.','He\'s extinct, but he\'s not dead inside.','I wore salmon. They asked me to leave.','It\'s not rosé all day. It\'s rosé all WEEK.','House music. Pink house. Pink music.','Don\'t pet him. ASK him.','Is it me, or is it all a bit pink?','I came in beige. Look at me now.']),650,286,15)}};
TOUCH.pinkmammoth=(c,v,t)=>{critter(c,'dog',590+Math.sin(t*.5)*16,G+6,.9,t)};

/* ---------- Things to knock over, and things to take home ---------- */
Object.assign(PIECES,{
 cask(c,b,w,h,x,y){rr(c,x,y,w,h,Math.min(w,h)*.24,INK);rr(c,x+3,y+3,w-6,h-6,Math.min(w,h)*.2,'#9a4a36');for(let i=1;i<5;i++)line(c,[[x+w*i/5,y+4],[x+w*i/5,-y-4]],'#6f2c26',2.5);for(const v of[.2,.72])rr(c,x+1,y+h*v,w-2,6,1,'#e0a24a');rr(c,-w*.3,-h*.12,w*.6,h*.26,3,'#fff4dc');txt(c,['MERLOT','OUCH','ROSÉ','AGAIN','HOUSE RED'][b.c],0,h*.07,Math.min(12,w*.16),'#7a1838')},
 egg(c,b,w,h,x,y,t){const k=['#ff3fa4','#7dffea','#ffd23e','#a06bff','#ff8a2e'][b.c];for(const[r,q]of[[0,INK],[3,k]]){c.fillStyle=q;c.beginPath();c.moveTo(0,y+r);c.bezierCurveTo(w*.36-r,y+r,w/2-r,h*.02,w/2-r,h*.17);c.bezierCurveTo(w/2-r,h*.42,w*.28,h/2-r,0,h/2-r);c.bezierCurveTo(-w*.28,h/2-r,-w/2+r,h*.42,-w/2+r,h*.17);c.bezierCurveTo(-w/2+r,h*.02,-w*.36+r,y+r,0,y+r);c.fill()}for(let i=0;i<13;i++){const q=Math.sin(t*4+i*2+b.n),u=-w*.3+(i*11)%(w*.6),v=-h*.18+(i*17)%(h*.52);circ(c,u,v,1.6+Math.max(0,q)*2,'#fff')}ell(c,-w*.16,-h*.16,4,8,'#ffffffaa',.4)}});
const home=(id,d,z,n,why,draw)=>{DRAW[d]=draw;LOOT[id]={z,d,n,why}};
home('spankys','spanker','M','A spanking machine','There\'s a stamp card. You\'re on nine.',(c,t)=>{boxy(c,-50,-34,100,34,'#7a1838',4);txt(c,'NEXT!',0,-11,19,'#ffd23e');poly(c,[[-20,-32],[20,-32],[7,-104],[-7,-104]],INK);poly(c,[[-14,-35],[14,-35],[4,-100],[-4,-100]],'#8b93a8');paddles(c,0,-106,66,t*2)});
home('glamcocks','cockerel','B','A glitter cockerel','He gets up at five. So does everybody else now.',(c,t,b)=>rooster(c,0,0,.78,t,b||0));
home('opulent','firepod','B','A DJ booth that\'s on fire','It\'s got one button. Nobody\'s mature enough for the button.',(c,t)=>{for(let i=0;i<5;i++){const a=-Math.PI+i*Math.PI/4;c.save();c.translate(Math.cos(a)*78,-104+Math.sin(a)*78);c.rotate(a+Math.PI/2);blaze(c,0,0,46+Math.sin(t*5+i)*12,20,t+i,3);c.restore()}for(const[r,w,k]of[[68,25,INK],[68,18,GOLD]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(0,-104,r,0,TAU);c.stroke()}circ(c,0,-104,57,'#120c30');djGuy(c,0,-66,.62,t,t*2);rr(c,-68,-38,136,38,5,INK);rr(c,-64,-34,128,34,3,'#f4ead0');txt(c,'DO NOT PRESS',-8,-12,14,INK);circ(c,54,-17,7,'#ff3a3a')});
home('pinkmammoth','mammoth','B','A pink mammoth','He followed you home. You did leave snacks out.',(c,t,b)=>mammoth(c,-14,0,.62,t,(b||0)*.5));

STAGES.push(
{name:'Spanky\'s Wine Bar',art:'spankys',song:0,tr:0,g:1,sky:9,dim:'#1a060c10',crowd:'#3a1426',hat:'',line:[8,0,2,3,14],
 build(a){a.b('cask',905,0,62,70);a.k(0,905,70);let y=fr(a,'wood',[985,1115],0,94);a.k(3,1050,0);a.b('cask',1012,y,58,66);a.b('cask',1088,y,58,66);a.b('wood',1050,y+66,150,14);a.k(9,1050,y+80);
  a.b('cask',1175,0,54,60);y=fr(a,'wood',[1240,1370],0,112);a.k(12,1305,0);a.b('glass',1262,y,22,54);a.b('glass',1348,y,22,54);a.k(1,1305,y);a.b('cask',1450,0,66,72);a.k(14,1450,72)}},
{name:'GlamCocks',art:'glamcocks',song:1,tr:0,g:1,sky:9,dim:'#0a041810',crowd:'#1c0c34',hat:'cat',line:[1,6,16,0,5],
 build(a){a.b('egg',900,0,52,62);let y=fr(a,'truss',[960,1080],0,96);a.k(6,1020,0);a.b('egg',988,y,50,60);a.b('egg',1052,y,50,60);a.b('truss',1020,y+60,140,14);a.k(2,1020,y+74);
  a.b('podium',1175,0,96,66);a.k(13,1175,66);y=fr(a,'truss',[1265,1385],0,96);a.b('disco',1325,0,58,58);a.k(4,1325,y);a.k(10,1450,0);a.b('egg',1510,0,50,60)}},
{name:'Opulent Temple',art:'opulent',song:0,tr:0,g:1,sky:9,dim:'#04021010',crowd:'#e8dcc8',hat:'',line:[3,4,5,2,0],
 build(a){a.jet(1175,0,250,.3);let y=fr(a,'speaker',[925,1045],0,84,'truss',16,54);a.k(1,985,0);a.b('speaker',938,y,52,56);a.k(8,1000,y);
  y=fr(a,'column',[1275,1405],0,104,'gilt');a.k(9,1340,0);a.b('gilt',1340,y,120,16);a.k(5,1310,y+16);a.b('disco',1368,y+16,56,56);a.b('speaker',1475,0,56,84);a.k(3,1475,84);a.k(11,1110,0)}},
{name:'Pink Mammoth',art:'pinkmammoth',song:2,tr:0,g:1,sky:9,pink:1,dim:'#ff3f9c08',crowd:'#d9408f',hat:'sun',line:[6,0,16,1,4],
 build(a){a.b('fur',925,0,64,54);a.b('fur',925,54,60,50);a.k(3,925,104);let y=fr(a,'candy',[1010,1130],0,92,'wood');a.k(7,1070,0);a.b('cake',1040,y,54,44);a.b('flamingo',1104,y,34,72);a.k(12,1040,y+44);
  a.b('fur',1215,0,84,62);a.b('tub',1215,62,96,54);a.k(5,1215,116);y=fr(a,'candy',[1310,1430],0,92,'wood');a.k(9,1370,0);a.b('jelly',1340,y,50,46);a.b('fur',1402,y,56,46);a.k(0,1402,y+46)}});
LINES.signs.push('SPANK YOU VERY MUCH','UP WITH THE COCKS','I WORE WHITE. ONCE.','THINK PINK. DRINK PINK.');LINES.sky.push('WHOSE COCKEREL IS THIS?','LOST: ONE MAMMOTH, PINK, FRIENDLY');
jokes('spankys',`
launch|Brace your cheeks!
launch|One for the road, two for the rear!
launch|I'll have the house red bottom!
launch|Permission to land? Thank you!
grump|I asked for a wine list. I got a waiver.
grump|This Merlot has a handprint in it.
grump|I will not be bending over anything. Except in anger.
grump|Corked. The wine. And the owner.
grump|I sat down once. I won't make that mistake again.
grump|Nobody needs THAT many paddles. We're in a desert.
won|All right! One glass! And ONE spank!
won|I asked nicely and they said YES!
won|My cheeks are pink and so's the wine!
party|Tenth stamp! TENTH STAMP!
party|I'm not sitting down till Thursday!
party|It's a cheeky little red. So am I!
party|I said yes, she said ready, we both said OW!
signs|ASK FIRST. THEN ASK AGAIN. THEN WHACK
signs|RED, WHITE OR BLACK AND BLUE
signs|SPANKED BY A SOMMELIER
signs|GLAMCOCKS: FOLLOW THE CROWING
sky|SPANKY'S: STANDING ROOM ONLY, FOR REASONS
arrive|Come for the wine. Stay because you can't sit down.
arrive|The most famous bar out here. Bring ID and a cushion.
arrive|GlamCocks is next door. You can hear him from here.
win|BOTTOMS UP
win|SPANK YOU AND GOODNIGHT
lose|CORKED
lose|YOU'VE BEEN CUT OFF, AND TOLD OFF
`);
jokes('glamcocks',`
launch|Cock-a-doodle-YOU!
launch|Ruffle some feathers for me!
launch|More glitter! LESS WARNING!
launch|Make an entrance, darling!
grump|It's crowing. It's four in the morning. It's CROWING.
grump|I've got sequins in places I can't discuss.
grump|I was told there'd be chickens. For eating.
grump|That bird's bigger than my house and better lit.
grump|I asked for beige. They gasped.
grump|Turn him DOWN. He's got a dimmer, surely.
won|Fine! Give me the feathers! ALL the feathers!
won|I look INCREDIBLE. Why did nobody tell me?
won|I'm up! I'm finally up!
party|Who's a pretty boy? ME. I'M a pretty boy!
party|I've been in beige for forty years. NEVER AGAIN.
party|She said walk. I WALKED.
party|Up with the cocks, down with the trousers!
signs|BIGGEST COCKEREL ON THE PLAYA
signs|NO BEIGE PAST THIS POINT
signs|FEATHERS ARE MOOP. WORTH IT.
signs|SPANKY'S: NEXT DOOR, BEND LEFT
sky|WHO WOUND UP THE COCKEREL?
arrive|The best dressed camp in the desert. You're wearing a tarp.
arrive|He's nine metres tall and he does mornings.
arrive|Spanky's is next door. That's what the smacking is.
win|SOMETHING TO CROW ABOUT
win|TEN, TEN, TEN ACROSS THE COOP
lose|PLUCKED
lose|SASHAY BACK TO YOUR TENT
`);
jokes('opulent',`
launch|Press the button! PRESS IT!
launch|White after Labor Day! Arrest me!
launch|For the temple! And the subs!
launch|Mind my eyebrows!
grump|I wore white. WHITE. Look at me. I'm a biscuit.
grump|There's a DJ with a fire button. Who signed that off?
grump|That speaker's taller than my divorce lawyer.
grump|It's been going since 2003. So has this song.
grump|My eyebrows were load-bearing.
grump|A temple should be QUIET. I've read about them.
won|It's only dust! It's only TROUSERS!
won|I can feel my kidneys clapping!
won|All right, let ME press it! LET ME PRESS IT!
party|I came in white and I'm leaving in patches!
party|He let me press the button! I'm a GOD!
party|That wasn't the bass, that was my spine!
party|I've been converted! I don't know to what!
signs|WHITE PARTY (OFF-WHITE BY TEN)
signs|EYEBROWS LEFT AT OWN RISK
signs|PRAISE BE TO BASS
signs|THIS WAS MY WEDDING DRESS
sky|OPULENT TEMPLE: EYEBROW AMNESTY 9PM
arrive|Wednesday. Everybody's in white. It won't last.
arrive|One of the big old sound camps. You'll feel it in your fillings.
arrive|The DJ booth breathes fire. The DJ's enjoying that.
win|OPULENCE ACHIEVED
win|YOUR BAPTISM OF BASS IS COMPLETE
lose|SINGED AND SENT HOME
lose|RED SOCK IN THE WHITE WASH
`);
jokes('pinkmammoth',`
launch|Think PINK!
launch|Tickle his trunk!
launch|Wheee! I'm a flamingo's dream!
launch|Rosé away!
grump|I'm RED. This is RED. Don't you dare.
grump|Mammoths were BROWN. I've seen a documentary.
grump|I asked for water. It's pink. I asked for ice. Pink.
grump|My shadow's gone pink. MY SHADOW.
grump|He looked at me. The mammoth. He KNOWS.
grump|There are other colours. I had a list.
won|I don't hate it! I'm PEACH at best, but I don't hate it!
won|He gave me a cuddle! With his NOSE!
won|Put me in pink! Put me in ALL the pink!
party|I've gone pink on the inside!
party|Ride the mammoth! He's had his consent form!
party|This is the ice age I wanted!
party|I've had nine pinks. They're all the same pink!
signs|SALMON IS NOT PINK, GREG
signs|EXTINCT? NOT IN THESE BOOTS
signs|PINK IS A LIFESTYLE AND A RASH
signs|HAVE YOU HUGGED A MAMMOTH
sky|PINK ALERT: STILL PINK
arrive|It's pink. All of it. We checked.
arrive|House music, pink drinks, one very large animal.
arrive|If you're not wearing pink, stand still. They'll fix it.
win|IN THE PINK
win|WOOLLY MARVELLOUS
lose|TICKLED, BUT NOT PINK
lose|BEIGE WINS THIS TIME
`);
}
