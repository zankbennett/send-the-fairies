'use strict';
/* Four more camps: Carl Cox at Playground, a day party at Distrikt, the free trousers, and the people who remember when it was good */
{
/* one of Playground's big copper fire dishes, up on its pole */
const dish=(c,x,y,r,t,b,n,amp)=>{line(c,[[x,GROUND],[x,y+r*.2]],INK,r*.16+4);line(c,[[x,GROUND],[x,y+r*.2]],'#7a4a30',r*.16);line(c,[[x-r*.03,GROUND],[x-r*.03,y+r*.2]],'#c98a5a',r*.04);
 glow(c,x,y,r*2.4,'#ff7a1f',.55);for(const[q,k]of[[4,INK],[0,'#a85c34']]){c.fillStyle=k;c.beginPath();c.moveTo(x-r-q,y-q*.5);c.quadraticCurveTo(x-r*.55,y+r*.42+q,x,y+r*.44+q);c.quadraticCurveTo(x+r*.55,y+r*.42+q,x+r+q,y-q*.5);c.closePath();c.fill()}
 for(let i=-3;i<4;i++)line(c,[[x+i*r*.26,y+3],[x+i*r*.12,y+r*.4]],'#7d3f22',2);ell(c,x,y,r+4,r*.2+4,INK);ell(c,x,y,r,r*.2,'#e09a5e');ell(c,x,y,r*.84,r*.13,'#ffd23e');
 blaze(c,x,y+r*.05,r*(.75+amp*2.5),r*(.5+amp*.24),t,n,Math.sin(t*.7)*r*.25)};
/* the man himself, waist up, having the best night of anyone's life */
const carl=(c,x,y,s,t,b)=>{const k=Math.abs(Math.sin(b*Math.PI)),up=Math.floor(b/4)%2,S='#6f4630',D='#54321f';c.save();c.translate(x,y-k*5);c.scale(s,s);
 const arm=(p,z)=>{line(c,p,INK,z+4);line(c,p,S,z)};
 arm(up?[[27,-56],[50,-74],[46,-112-k*10]]:[[27,-56],[44,-34],[28,-10]],13);arm([[-27,-56],[-44,-32],[-26,-8+k*4]],13);
 rr(c,-34,-66,68,72,17,INK);rr(c,-31,-63,62,70,15,'#fff');for(const d of[-1,1]){rr(c,d*31-11,-63,22,26,9,INK);rr(c,d*31-8.5,-60.5,17,21,7,'#fff')}
 line(c,[[-13,-42],[13,-18]],'#d4145a',5);line(c,[[13,-42],[-13,-18]],'#d4145a',5);
 c.translate(0,-88+k*2);c.rotate(Math.sin(b*Math.PI)*.07);rr(c,-9,12,18,16,5,D);circ(c,0,-3,25,INK);circ(c,0,-3,22.5,S);ell(c,-7,-16,8,4,'#9a6a4c',-.4);
 for(const d of[-1,1]){line(c,[[d*12,-6],[d*8,-10],[d*4.5,-6]],INK,2.6);ell(c,d*13,4,4,3,'#8a563c')}
 ell(c,0,2,3.6,2.6,D);c.fillStyle=INK;c.beginPath();c.moveTo(-13,5);c.quadraticCurveTo(0,8,13,5);c.quadraticCurveTo(9,18,0,18);c.quadraticCurveTo(-9,18,-13,5);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(-11,6.4);c.quadraticCurveTo(0,9,11,6.4);c.quadraticCurveTo(8,12.5,0,12.8);c.quadraticCurveTo(-8,12.5,-11,6.4);c.fill();
 c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.arc(0,-3,26,Math.PI*1.04,Math.PI*1.96);c.stroke();c.strokeStyle='#c3c8d6';c.lineWidth=3;c.stroke();for(const d of[-1,1]){rr(c,d*26-7,-13,14,22,6,INK);rr(c,d*26-4.5,-10.5,9,17,4,'#d4145a')}
 c.restore();return up};
const D1=[[34,300,40],[430,318,46],[772,318,46],[935,216,60],[1180,250,54],[1405,208,64],[1600,290,48],[-170,250,56]];
VENUE_ART.playground={still(c,v){sky(c,v,[[0,'#070410'],[.55,'#2a0a24'],[.85,'#7a2418'],[1,'#d8602a']]);stars(c,v,220,400);hills(c,v,768,44,'#1a0814',917,240);playa(c,v,'#a8603c','#43201e');
  // the crown: a sunrise made out of scaffolding
  glow(c,600,560,420,'#ff5a1f',.6);for(let i=-13;i<14;i++){const a=i*.108,L=330-Math.abs(i%3)*42-Math.abs(i)*5,p=[600+Math.sin(a)*70,690-Math.cos(a)*40],e=[600+Math.sin(a)*L*1.05,690-Math.cos(a)*L];line(c,[p,e],INK,13);line(c,[p,e],i%2?'#c9733f':'#e8a05e',7.5)}
  circ(c,600,492,53,INK);circ(c,600,492,48,'#ff8a3e');circ(c,600,492,37,'#ffb45e');for(let i=0;i<12;i++){const a=i*TAU/12;line(c,[[600+Math.cos(a)*15,492+Math.sin(a)*15],[600+Math.cos(a)*33,492+Math.sin(a)*33]],'#d4502a',4)}},
 live(c,v,t,b){const p=Math.pow(1-b%1,1.7),bar=Math.floor(b)%16,k=calm?.4:1,all=bar%8===0||bar===15;c.save();c.globalAlpha=calm?.3:.75;beams(c,600,620,8,t,['#a06bff','#ff3f7a'],900,.27);c.restore();
  D1.forEach(([x,y,r],i)=>{if(x<v.x0-r||x>v.x1+r)return;dish(c,x,y,r,t+i,b,i,(all?p:(bar+i)%4===0?p*.55:.03)*k)});
  glow(c,600,GROUND+10,620,'#ff6a1f',(.25+p*.3)*k);
  // friends of friends of the DJ
  for(let i=0;i<10;i++){const x=446+i*34;if(Math.abs(x-600)<62)continue;burner(c,x,664-Math.abs(Math.sin((b+i*.17)*Math.PI))*9,.66,i+1,t,b,{oo:all})}
  const up=carl(c,600,668,1.38,t,b);
  // decks, then the booth: a great copper flower
  rr(c,516,655,168,22,5,INK);rr(c,519,658,162,16,3,'#2b2140');for(const x of[548,652]){ell(c,x,661,25,7,INK);ell(c,x,661,22,5,'#c3c8d6');const a=t*4;circ(c,x+Math.cos(a)*14,661+Math.sin(a)*3,2.4,'#ff3f7a')}for(let i=0;i<6;i++)circ(c,582+i*7.4,666,2.3,Math.floor(b*4+i)%3?LED[i%5]:'#fff');
  for(const n of[1,0])for(let i=-6;i<7;i++){if((i+6)%2!==n)continue;const x=600+i*27,h=128-Math.abs(i)*5,l=i*5.5;poly(c,[[x-15,GROUND+4],[x+15,GROUND+4],[x+20+l,GROUND-h+9],[x+l,GROUND-h-7],[x-20+l,GROUND-h+9]],INK);poly(c,[[x-12,GROUND+2],[x+12,GROUND+2],[x+16.5+l,GROUND-h+11],[x+l,GROUND-h-2],[x-16.5+l,GROUND-h+11]],n?'#8f4a2c':shade('#c9733f',.22*p));for(const u of[-6,0,6])line(c,[[x+u,GROUND],[x+u*1.35+l,GROUND-h+14]],n?'#6e3520':'#94502e',2)}
  sign(c,600,716,300,42,'PLAYGROUND','#1a0a14','#ffd23e',30);sign(c,600,764,250,26,'TECHNO TUESDAY','#d4145a','#fff',16);
  bub(c,up?'OH YES! OH YES!':cyc(t,4.4,['It\'s Tuesday. It\'s been Tuesday since Sunday.','Same song? It\'s been the same song since 2 a.m. PERFECT.','He played for four hours. I aged nine.','He smiled at me. I\'m pregnant with bass.','Somebody asked for lyrics. We don\'t see him now.','My eyebrows left. I\'m staying.','Five more hours! FIVE MORE HOURS!']),600,430,up?24:16)}};
TOUCH.playground=(c,v,t)=>critter(c,'dog',852,GROUND,.9,t);

/* ---------- Distrikt: it is three in the afternoon and nobody can feel their face ---------- */
const box=(c,x,y,w,h,k)=>{rr(c,x-w/2-4,y-4,w+8,h+8,4,INK);rr(c,x-w/2,y,w,h,2,k);for(let i=1;i<w/44;i++)line(c,[[x-w/2+i*44,y+3],[x-w/2+i*44,y+h-3]],shade(k,-.28),2.4);line(c,[[x-w/2+3,y+4],[x+w/2-3,y+4]],shade(k,.24),4)};
const sail=(c,x,y,w,h,k)=>{line(c,[[x,GROUND],[x,y-30]],INK,15);line(c,[[x,GROUND],[x,y-28]],'#6b4a34',9);for(const[q,f]of[[4,INK],[0,k]]){c.fillStyle=f;c.beginPath();c.moveTo(x,y-q*1.6);c.quadraticCurveTo(x+w*.14,y+h*.66,x+w*.5+q,y+h+q*.4);c.quadraticCurveTo(x,y+h*.86+q,x-w*.5-q,y+h+q*.4);c.quadraticCurveTo(x-w*.14,y+h*.66,x,y-q*1.6);c.fill()}for(const u of[-.3,-.1,.1,.3])line(c,[[x,y+6],[x+w*u*1.15,y+h*(.9+Math.abs(u)*.1)]],shade(k,-.2),2.4)};
VENUE_ART.distrikt={still(c,v){desert(c,v,[[0,'#5a92c4'],[.55,'#ffd9a0'],[.85,'#ffb25e'],[1,'#ff9a4a']],'#9a7a86','#7d6272');circ(c,1330,470,78,'#fff3c8');glow(c,1330,470,330,'#ffd98a',.8);playa(c,v,'#f0cf9e','#b98a5e');
  // rvs, tents, and a sea of people who should be asleep
  const r=rng(77);for(let x=v.x0;x<v.x1;x+=46+r()*30){const h=16+r()*20;r()<.5?rr(c,x,GROUND-h-22,40,h,4,['#fff','#e8dccb','#cfe0e6'][r()*3|0]):poly(c,[[x,GROUND-22],[x+24,GROUND-h-34],[x+48,GROUND-22]],LED[r()*5|0])}
  for(let k=0;k<3;k++)for(let x=v.x0+k*7;x<v.x1;x+=19){const y=GROUND-22+k*10+r()*5;circ(c,x+r()*8,y,6.5,SK[r()*5|0]);if(r()<.35)ell(c,x+3,y-5,11,3.4,['#d9b070','#fff','#ff5ac8'][r()*3|0])}
  sail(c,330,176,430,190,'#c9a87e');sail(c,1090,150,500,176,'#d8b88c');
  box(c,600,540,346,266,'#3c3a42');box(c,600,436,196,106,'#2e2c34');
  // the way in, which is also the way out, which is also the toilet queue
  c.fillStyle=INK;c.beginPath();c.moveTo(548,GROUND+2);c.lineTo(548,694);c.quadraticCurveTo(600,634,652,694);c.lineTo(652,GROUND+2);c.fill();glow(c,600,760,70,'#ff8a3e',.6);
  for(const d of[-1,1])for(let i=0;i<3;i++){const x=600+d*122,y=606+i*62;rr(c,x-38,y,76,58,5,INK);rr(c,x-35,y+3,70,52,4,'#1f1d28');for(const u of[-16,16]){circ(c,x+u,y+29,14.5,'#4a4658');circ(c,x+u,y+29,8,INK)}}},
 live(c,v,t,b){const p=Math.pow(1-b%1,2);
  for(let i=0;i<8;i++){const x=v.x0+90+i*31+(i>3?1:0);if(x<395)continue}
  for(let i=0;i<6;i++)burner(c,518+i*33,434-Math.abs(Math.sin((b+i*.21)*Math.PI))*11,.74,i+1,t,b,{oo:i%2});
  for(let i=0;i<4;i++)burner(c,[446,478,722,754][i],538-Math.abs(Math.sin((b+i*.3)*Math.PI))*10,.7,i+3,t,b);
  // a gap in the box with a DJ in it
  rr(c,556,488,88,48,4,INK);glow(c,600,512,70,'#ffb25e',.7);c.save();c.beginPath();c.rect(558,490,84,44);c.clip();burner(c,600,582,.86,3,t,b,{top:'#1a1420'});c.restore();rr(c,552,526,96,14,3,'#1a1420');
  rr(c,508,446,184,38,4,INK);rr(c,511,449,178,32,3,'#4c4852');txt(c,'DISTRIKT',600,475,30,'#ece6dc');
  for(const d of[-1,1])for(let i=0;i<3;i++)for(const u of[-16,16])circ(c,600+d*122+u,635+i*62,8+p*4,'#6a6478');
  // two people in a birdcage, by choice
  {const a=Math.sin(t*1.1)*.17;line(c,[[694,440],[812,214]],INK,13);line(c,[[694,440],[812,214]],'#e8b93e',7.5);c.save();c.translate(812,214);c.rotate(a);line(c,[[0,0],[0,62]],INK,4);const Y=62;for(const d of[-1,1])burner(c,d*17,Y+134-Math.abs(Math.sin((b+d*.25)*Math.PI))*5,.76,d+4,t,b);for(let i=-3;i<4;i++){c.strokeStyle='#3a3428';c.lineWidth=3.4;c.beginPath();c.moveTo(0,Y);c.quadraticCurveTo(i*19,Y+12,i*15.5,Y+64);c.lineTo(i*15.5,Y+136);c.stroke()}for(const y of[64,136]){c.strokeStyle='#3a3428';c.lineWidth=5;c.beginPath();c.ellipse(0,Y+y,47,8,0,0,TAU);c.stroke()}c.restore()}
  for(let i=0;i<5;i++)burner(c,446+i*77,GROUND+12-Math.abs(Math.sin((b+i*.23)*Math.PI))*12,.95,i+2,t,b,{oo:i%2});
  for(let i=0;i<14;i++){const q=(t*.07+i/14)%1;c.globalAlpha=Math.sin(q*Math.PI)*.28;circ(c,v.x0+((i*157+t*20)%(v.x1-v.x0)),GROUND-20-q*150,24+q*40,'#ffe6bd')}c.globalAlpha=1;
  bub(c,cyc(t,4.3,['It\'s 3pm. I\'ve been up since Wednesday. Which one?','I came for one song. In 2014.','The sun is ALSO on drugs.','Is this the queue or the dance floor? YES.','My sunscreen has glitter in it. Or my glitter has skin in it.','Six thousand people and I found my ex.','It\'s not a festival, it\'s a CITY! With no plumbing!']),600,296,16)}};
TOUCH.distrikt=(c,v,t)=>critter(c,'raccoon',856,GROUND,.9,t);

/* ---------- The Pants Bank. A shirt is not an outfit, Gerald ---------- */
const slacks=(c,x,y,a,k,s=1)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);poly(c,[[-17,-27],[17,-27],[21,27],[5,27],[0,-6],[-5,27],[-21,27]],INK);poly(c,[[-14,-24],[14,-24],[17.5,24],[7.5,24],[0,-14],[-7.5,24],[-17.5,24]],k);rr(c,-14,-24,28,6,1,shade(k,-.3));c.restore()};
const PK=['#4e5f8a','#ff3f9c','#7dffea','#ffd23e','#c98a4a','#b07aff'];
VENUE_ART.pants={still(c,v){desert(c,v,[[0,'#2f8fd0'],[.7,'#a8dff0'],[1,'#fff0cf']],'#c99a7a','#b08064');playa(c,v);
  // stock
  for(const x of[424,776]){line(c,[[x,GROUND],[x,330]],INK,16);line(c,[[x,GROUND],[x,332]],'#a86a3e',10)}rr(c,404,322,392,16,4,INK);rr(c,407,325,386,10,3,'#d8a060');rr(c,436,404,328,290,6,INK);rr(c,440,408,320,284,4,'#7a4a34');for(let r=0;r<3;r++){rr(c,440,488+r*78,320,8,0,'#c98a5a');for(let i=0;i<9;i++)for(let j=0;j<3;j++)rr(c,448+i*35,474+r*78-j*13,30,11,3,PK[(i*2+r+j)%6])}},
 live(c,v,t,b){sign(c,600,238,430,72,'THE PANTS BANK','#fff','#d4145a',46);sign(c,600,344,372,36,'FREE TROUSERS. NO QUESTIONS. SOME LAUGHING.','#ffd23e',INK,13.5);
  // the customers, from the waist up, thank God
  ['GERALD','KEITH','BIG STEVE','A LAWYER'].forEach((n,i)=>{const x=478+i*82,sh=Math.sin(t*1.4+i)*2;adultAt(c,x+sh,GROUND-4,1.04,{skin:SK[(i*2+1)%5],hair:i===1?'#d8d2c8':HR[i%5],beard:i%2?9:0,top:['#fff','#7dffea','#ff8a2e','#9ab0d8'][i],legs:SK[(i*2+1)%5],sad:i===2,arms:[[[-13,-82],[-24,-68],[-15,-52]],[[13,-82],[24,-68],[15,-52]]]});txt(c,n,x+sh,GROUND-133,12,'#fff')});
  // THE COUNTER. Load-bearing for everyone's evening
  rr(c,420,GROUND-62,360,70,6,INK);rr(c,424,GROUND-58,352,62,4,'#c98a5a');rr(c,412,GROUND-70,376,14,5,INK);rr(c,415,GROUND-67,370,8,3,'#ffd9a0');txt(c,'DO NOT LEAN OVER THE COUNTER',600,GROUND-24,17,'#5a2a1a');
  // delivery is by cannon
  {const u=t%2.6,x=v.x0+62;c.save();c.translate(812,306);const kick=u<.2?(.2-u)*60:0;c.rotate(-.7);rr(c,-26-kick,-20,92,40,14,INK);rr(c,-22-kick,-16,84,32,11,'#d4145a');rr(c,48-kick,-21,16,42,5,INK);c.restore();circ(c,806,312,17,INK);circ(c,806,312,11,'#ffd23e');for(let i=0;i<3;i++){const q=u-i*.13;if(q>0)slacks(c,856+q*430,258-q*330+q*q*250,q*7+i,PK[(Math.floor(t/2.6)*3+i)%6],1.05)}if(u<.35){glow(c,864,256,90,'#ffd98a',1-u*2.6);for(let i=0;i<5;i++)circ(c,866+i*9*u*4,254-i*8*u*3,16*(1-u*2),'#fff')}}
  // the walk of awareness, in a sandwich board that reaches the knee
  {const W=v.x1-v.x0+300,x=v.x1+150-((t*40)%W),y=GROUND+14,w=Math.sin(t*7)*2;adultAt(c,x,y,.95,{skin:SK[0],hair:'#c9853a',beard:7,top:'#fff',legs:SK[0],sad:1,lx:Math.sin(t*7)*2,arms:[[[-13,-82],[-27,-70],[-30,-58]],[[13,-82],[27,-70],[30,-58]]]});rr(c,x-29,y-84+w,58,68,4,INK);rr(c,x-26,y-81+w,52,62,3,'#fff3c4');txt(c,'I WAS',x,y-62+w,12,INK);txt(c,'WEARING A',x,y-47+w,9.5,INK);txt(c,'SHIRT',x,y-29+w,14,'#d4145a')}
  bub(c,cyc(t,4.3,['SHIRTCOCKING! TWO O\'CLOCK! AVERT YOUR EYES!','A shirt is half an outfit, Gerald. The WRONG half.','"No spectators"? Mate, we had no CHOICE.','What\'s your gift? ...Put it away. Different gift.','I gave a man trousers and he asked if they were vegan.','Radical self-expression ends at the hip bone.','He said he was hot. We said: SHORTS, KEITH. THEY EXIST.']),600,440,16)}};
TOUCH.pants=(c,v,t)=>critter(c,'dog',856,GROUND,.9,t);

/* ---------- It Was Better Next Year: a porch, some rockers, and thirty years of being right ---------- */
const chair=(c,x,n,t,o)=>{const a=Math.sin(t*1.7+n*1.3)*.1;c.save();c.translate(x,GROUND+2);c.rotate(a);for(const[w,k]of[[11,INK],[6,'#c98a5a']]){c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.beginPath();c.arc(0,-150,150,Math.PI*.36,Math.PI*.64);c.stroke();line(c,[[-32,-6],[-30,-112]],k,w);line(c,[[30,-6],[28,-54]],k,w);line(c,[[-32,-44],[32,-44]],k,w);line(c,[[-30,-66],[30,-62]],k,w)}
 adultAt(c,-2,-2,.98,{...o,arms:[[[-13,-82],[-25,-66],[-14,-58]],[[13,-82],[27,-68],[32,-62]]]});rr(c,-27,-52,54,46,11,INK);rr(c,-24,-49,48,40,9,LED[n%5]);for(let i=0;i<3;i++)for(let j=0;j<4;j++)if((i+j)%2)rr(c,-24+j*12,-48+i*13,12,13,2,'#ffffff66');line(c,[[32,-62],[32,-84]],INK,12);line(c,[[32,-64],[32,-82]],'#c3c8d6',8);c.restore()};
const YRS=[['1996','BETTER'],['2007','HOTTER'],['2011','DUSTIER'],['2018','COLDER'],['2023','WETTER'],['LAST YEAR','RUINED'],['THIS YEAR','OVER'],['NEXT YEAR','PERFECT']];
VENUE_ART.better={still(c,v){desert(c,v,[[0,'#4a3a86'],[.55,'#f08a6a'],[1,'#ffe0a0']],'#8a5a72','#6a4460',62);playa(c,v,'#e8bf94','#a87a5c');
  rr(c,428,336,344,GROUND-330,4,INK);rr(c,432,340,336,GROUND-336,2,'#8a5a40');for(let i=0;i<13;i++)line(c,[[434,366+i*35],[766,366+i*35]],'#6b4230',3);
  for(const x of[416,784]){rr(c,x-9,330,18,GROUND-330,3,INK);rr(c,x-6,333,12,GROUND-333,2,'#d8a878')}poly(c,[[372,344],[438,250],[762,250],[828,344]],INK);poly(c,[[380,340],[441,254],[759,254],[820,340]],'#a8443c');for(let i=1;i<10;i++)line(c,[[380+i*44,338],[441+i*31.8,256]],'#7d2e2c',3);
  rr(c,400,GROUND-4,400,14,3,INK);rr(c,403,GROUND-1,394,8,2,'#c98a5a');
  // minutes of the last thirty meetings
  rr(c,490,360,220,196,5,INK);rr(c,494,364,212,188,3,'#24402f');txt(c,'OFFICIAL RECORDS',600,386,15,'#ffe08a');YRS.forEach(([y,s],i)=>{txt(c,y,506,408+i*19,13.5,i===7?'#ffd23e':'#e8f0e4','left');txt(c,s,694,408+i*19,13.5,i===7?'#ffd23e':'#a8d0b0','right')})},
 live(c,v,t,b){sign(c,600,186,470,58,'IT WAS BETTER NEXT YEAR','#fff',INK,31);sign(c,600,266,300,28,'HOME FOR RETIRED VIRGINS','#ffd23e','#7a1f3a',17);
  for(let i=0;i<4;i++)chair(c,456+i*96,i,t,{skin:SK[(i*3)%5],hair:['#e6ddf2','#fff','#d8d2c8','#f3e6d3'][i],bun:i===1,beard:i===1?0:[14,0,20,9][i],top:['#7a4bd0','#ff5ac8','#c9853a','#2fb7a8'][i]});
  const A=['It was DUSTIER in \'98.','We had no bikes. We had ONE LEG between us.','In my day the Man was a STICK. He was called Colin.','The porto was a HOLE. We were GRATEFUL.','Hotter in \'07. I fried an egg on my husband.','That\'s very default world of you, Margaret.','You can\'t plan your burn. I planned mine. I\'m divorced.'],
   B=['It was dustier in \'97. I inhaled a caravan.','LEG? You were LUCKY.','Colin was too commercial.','You had a HOLE?','I ate that egg. It was better the year before.','It\'s not a chair, Clive, it\'s an EXPERIMENT.','And how was your burn? ...It was better next year.'],i=Math.floor(t/5.2)%A.length,q=t%5.2;
  bub(c,A[i],q<2.3?560:540,q<2.3?620:588,15);if(q>2.3)bub(c,B[i],656,632,15)}};
TOUCH.better=(c,v,t)=>critter(c,'dog',862,GROUND,.9,t);

STAGES.push(
{name:'Carl Cox at Playground',art:'playground',in:1,song:0,tr:-4,g:1,nocar:1,sky:9,dim:'#12040a10',crowd:'#1c0a12',hat:'cat',line:[2,5,3,4,16],
 build(a){a.b('speaker',890,0,66,72);a.b('speaker',890,72,56,60);a.k(9,890,132);let y=fr(a,'truss',[1000,1160],0,108);a.k(3,1080,0);a.b('boomer',1036,y,42,54);a.k(12,1112,y);a.b('drum',1252,0,52,68);a.b('drum',1316,0,52,68);a.b('wood',1284,68,160,16);a.k(0,1256,84);a.b('disco',1322,84,48,48);a.b('speaker',1440,0,72,86);a.k(7,1440,86)}},
{name:'Distrikt, 3pm',art:'distrikt',in:1,song:1,tr:0,g:1,nocar:1,sky:9,dim:'#40200808',crowd:'#7a4a3a',hat:'cat',line:[8,14,0,6,3],
 build(a){a.b('cooler',890,0,84,50);a.k(4,890,50);let y=fr(a,'truss',[1000,1150],0,100);a.k(12,1075,0);a.b('keg',1032,y,46,56);a.k(9,1106,y);let z=fr(a,'wood',[1254,1390],0,104);a.k(3,1322,0);a.b('speaker',1284,z,52,58);a.b('speaker',1356,z,52,58);a.b('plank',1320,z+58,150,14);a.k(10,1320,z+72)}},
{name:'The Pants Bank',art:'pants',in:1,song:4,tr:2,g:1,nocar:1,sky:9,dim:'#ffffff08',crowd:'#8a6a5a',hat:'',line:[15,0,7,14,1],
 build(a){a.b('suitcase',880,0,92,50);a.b('suitcase',880,50,76,42);a.k(0,880,92);let y=fr(a,'wood',[1000,1130],0,96);a.k(3,1065,0);a.k(5,1036,y);a.b('suitcase',1102,y,58,44);a.b('potty',1240,0,78,122);a.k(12,1240,122);y=fr(a,'wood',[1340,1460],0,90);a.k(9,1400,0)}},
{name:'It Was Better Next Year',art:'better',in:1,song:6,tr:0,g:1,nocar:1,sky:9,dim:'#1c083010',crowd:'#5a3a4a',hat:'',line:[11,2,3,12,8],
 build(a){a.b('crate',886,0,66,60);a.k(5,886,60);let y=fr(a,'wood',[1000,1140],0,102);a.k(12,1070,0);a.b('book',1036,y,60,30);a.b('book',1036,y+30,52,28);a.k(4,1106,y);a.b('couch',1270,0,150,66);a.k(0,1238,66);a.b('lantern',1304,66,36,44);y=fr(a,'wood',[1390,1500],0,96);a.k(3,1445,0)}});
/* ---------- The Sacred Gifting Circle: one plastic duck, given with love, four thousand times ---------- */
const TK=['duck','ring','dino','bead','duck','key'],toy=(c,x,y,n,s=1)=>{const k=LED[n%5];c.save();c.translate(x,y);c.scale(s,s);c.rotate((n*37%60-30)/40);const m=TK[n%6];
 if(m==='duck')bit(c,'duck',11);else if(m==='ring'){for(const[w,q]of[[7,INK],[3.6,k]]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.arc(0,2,7,0,TAU);c.stroke()}circ(c,0,-7,5.5,INK);circ(c,0,-7,3.8,'#fff')}else if(m==='dino'){poly(c,[[-14,6],[-4,-4],[3,-12],[11,-11],[11,-5],[6,-3],[7,10],[2,10],[0,5],[-4,10],[-7,5]],INK);poly(c,[[-10,5],[-3,-2],[4,-10],[9,-9],[9,-6.5],[4,-4],[4,8],[1,3],[-4,7]],k)}else if(m==='bead'){for(let i=0;i<6;i++){const a=i*TAU/6;circ(c,Math.cos(a)*8,Math.sin(a)*8,4,INK);circ(c,Math.cos(a)*8,Math.sin(a)*8,2.8,LED[i%5])}}else{rr(c,-7,-3,14,14,3,INK);rr(c,-5,-1,10,10,2,k);circ(c,0,-8,4.5,INK);circ(c,0,-8,2.4,'#fff')}c.restore()};
VENUE_ART.trinket={still(c,v){desert(c,v,[[0,'#4a7ac8'],[.6,'#ffc4d8'],[1,'#ffe6b8']],'#a8809a','#8a6684');playa(c,v);
  // the mountain. It has never once got smaller
  const r=rng(52);poly(c,[[v.x0-20,GROUND+4],[v.x0+70,520],[v.x0+150,470],[v.x0+240,560],[415,GROUND+4]],'#7a5a8a');for(let i=0;i<230;i++){const q=Math.sqrt(r()),x=v.x0+150+(r()-.5)*q*(430-v.x0*.6),y=476+q*320;if(x<410)toy(c,x,y,i,.95+r()*.3)}},
 live(c,v,t,b){
  // moop bin to mountain: a perfect closed loop
  for(const[w,k]of[[42,INK],[34,'#7dcfc4'],[8,'#c4f0ea']]){c.strokeStyle=k;c.lineWidth=w;c.lineJoin='round';c.lineCap='butt';c.beginPath();c.moveTo(792,690);c.lineTo(792,398);c.quadraticCurveTo(792,360,752,360);c.lineTo(v.x0+190,360);c.quadraticCurveTo(v.x0+150,360,v.x0+150,398);c.lineTo(v.x0+150,424);c.stroke()}
  for(let i=0;i<6;i++){const q=(t*.22+i/6)%1,L=[[792,690],[792,372],[v.x0+160,360]],y=q<.32;toy(c,y?792:792-(q-.32)/.68*(640-v.x0),y?690-q/.32*318:360,i*5+1,1.05)}
  for(let i=0;i<4;i++){const q=(t*.9+i/4)%1;toy(c,v.x0+150+Math.sin(i*3)*q*46,420+q*q*110,i*7+3,1.1)}
  sign(c,600,206,440,58,'SACRED GIFTING CIRCLE','#ffd23e',INK,33);sign(c,600,276,390,28,'MADE WITH INTENTION. IN A FACTORY. IN BULK.','#fff',INK,14.5);txt(c,'MOOP RETURNS',640,366,15,'#1a4a44');
  // it goes along the line, gaining meaning at every pair of hands
  const step=t*.75%5,at=Math.floor(step),f=step-at,n=Math.floor(t*.15);
  for(let i=0;i<5;i++){const x=446+i*70,give=i===at,get=i===at+1;adultAt(c,x,GROUND+2-Math.abs(Math.sin(t*2+i))*2,1,{skin:SK[(i*2)%5],hair:HR[i%5],bun:i%2,beard:i===0?12:i===2?7:0,...(i===0?{robe:'#fff',zen:1,top:'#fff',legs:'#fff'}:{top:LED[i],legs:['#7a4bd0','#3b3450','#c4527e','#4e5f8a'][i%4]}),arms:[[[-13,-82],[-22,-68],get?[-26,-76]:[-8,-66]],[[13,-82],[23,-70],give?[32,-78]:[8,-66]]]})}
  const x0=446+at*70+26,x1=at===4?792:446+(at+1)*70-24;toy(c,x0+(x1-x0)*f,GROUND-84-Math.sin(f*Math.PI)*(at===4?70:26),n*5,1.6);glow(c,x0+(x1-x0)*f,GROUND-84,46,'#fff3a0',.8);
  poly(c,[[752,GROUND-104],[832,GROUND-104],[822,GROUND+6],[762,GROUND+6]],INK);poly(c,[[757,GROUND-99],[827,GROUND-99],[818,GROUND+2],[766,GROUND+2]],'#2fb7a8');rr(c,746,GROUND-110,92,13,4,INK);rr(c,749,GROUND-107,86,7,2,'#7dffea');txt(c,'MOOP',792,GROUND-50,20,'#fff');
  bub(c,[['I want you to have this. It chose you.','It\'s a duck.','...It\'s a SACRED duck.'],['I made this. Well, I ordered it.','Four thousand of them.','With INTENTION.'],['Close your eyes. Open your hand.','It\'s a plastic ring from a dentist.','It\'s your JOURNEY.'],['This has been to eleven Burns.','It says "Party City".','Wow. Even it is on a path.']][Math.floor(t/7.5)%4][Math.floor(t%7.5/2.5)],600,GROUND-170,17)}};
TOUCH.trinket=(c,v,t)=>critter(c,'raccoon',868,GROUND,.9,t);
STAGES.push({name:'The Sacred Gifting Circle',art:'trinket',in:1,song:3,tr:0,g:1,nocar:1,sky:9,dim:'#ffffff08',crowd:'#7a5a7a',hat:'cat',line:[6,16,0,14,10],
 build(a){a.b('crate',892,0,70,64);a.k(10,892,64);let y=fr(a,'candy',[1000,1140],0,100,'wood');a.k(9,1070,0);a.k(4,1036,y);a.b('mirror',1108,y,34,60);a.b('crate',1250,0,64,60);a.b('crate',1316,0,64,60);a.b('crate',1283,60,64,56);a.k(3,1283,116);y=fr(a,'truss',[1396,1506],0,98);a.k(12,1451,0)}});
}
/* ---------- Things people say out there. Every one of these is real, and somebody is saying it now ---------- */
LINES.signs.push('IT WAS BETTER NEXT YEAR','FUCK YOUR BURN!','DAFT PUNK IS PLAYING AT THE TRASH FENCE','THE PLAYA PROVIDES','PLAYA MAGIC (IT WAS THE DRUGS)','WELCOME HOME','SAFETY THIRD!','PISS CLEAR!','LOOK AT YOUR FEET','YOU CAN\'T PLAN YOUR BURN','NO SPECTATORS','WHAT\'S YOUR GIFT?','SHIRTCOCKER AHEAD','THAT\'S VERY DEFAULT WORLD OF YOU','OH YES, OH YES','I MOOPED MYSELF','HAVE YOU BEEN TO THE TEMPLE YET?');
LINES.sky.push('IF IT DIDN\'T COME OUT OF YOUR BODY, DON\'T PUT IT IN THE PORTO','PISS CLEAR! LOVE, YOUR KIDNEYS','DAFT PUNK IS PLAYING AT THE TRASH FENCE','THE MAN BURNS, THE TEMPLE HEALS, THE PORTO FILLS','IT\'S NOT A FESTIVAL, IT\'S A CITY','RADICAL SELF-RELIANCE STARTS AT THE GROCERY STORE','SAFETY THIRD! SNACKS FIRST!','NEVER LET A CAMPMATE RIDE OFF INTO A WHITEOUT');
LINES.launch.push('SAFETY THIRD!','FUCK YOUR BURN!','DARKWAD!','NO SPECTATORS!','LOOK AT YOUR FEET!','PISS CLEAR!');
LINES.arrive.push('Welcome home. Wipe your feet. Never mind.','You can\'t plan your burn.','What\'s your gift?','Have you been to the Temple yet?');
LINES.won.push('The playa provides!','PLAYA MAGIC!','Let\'s go chase the sunrise!','I\'m having a real decompression moment!','I love you. What\'s your name?');
LINES.party.push('The playa provides! It provided a PICKLE!','Let\'s go chase the sunrise! Which way is it?','PLAYA MAGIC! That\'s my dentist!');
LINES.lose.push('It was better next year.','You can\'t plan your burn.');
/* what the buzzkills moan about, in with everything they already had */
{const G=['It\'s not a festival, it\'s an EXPERIMENT.','In the default world I\'m a VERY big deal.','I\'m just trying to stay present in this container.','It was dustier in 2012.','That\'s very default world of you.','Did you MOOP-sweep that explosion?','Somebody put a WIPE in the porto.','I\'m having a real decompression moment, thanks.','Have you been to the Temple yet? You look awful.','Radical self-reliance starts at the grocery store, Tyler.','Playa magic? That was my accountant.','It was better next year.',
 'I spent $3,000 to live without money.','My private chef is VERY self-reliant.','Keep it down, I\'ve got stand-up on the Starlink.','I flew nine hours to pick up one sequin.','We burned 50,000 gallons. But LOOK, no glitter!','My tent fell on me. It really held space.','I don\'t pay rent. I release default world energy.','I found a coupon. The playa provides.','I\'m living authentically. Hang on, it\'s Slack.','I\'m radically unique. Those are MY goggles.','Actually, it\'s a temporary city and a cultural MOVEMENT.','It was better in \'94. Three guys and a lawn chair.','My playa name is Captain Sunburn. I had a nap.','They call me Dusty Pickle. I don\'t discuss it.','I\'m Sparkle Tarp. This is my partner, Regular Tarp.','I gifted 400 plastic ducks. You\'re WELCOME, desert.','This keychain is handmade. By a machine\'s hand.'];
 LINES.grump.forEach((g,i)=>{for(let k=i;k<G.length;k+=LINES.grump.length)Array.isArray(g)&&g.push(G[k])})}
LINES.signs.push('$3,000 TO LIVE WITHOUT MONEY','RADICALLY RELIANT ON A CHEF','I MISSED STAND-UP FOR THIS','MY TENT HELD SPACE FOR ME','SAME GOGGLES AS EVERYONE','CAPTAIN SUNBURN','DUSTY PICKLE','SPARKLE TARP','3 GUYS & A LAWN CHAIR, 1994','PLEASE STOP GIVING ME DUCKS','THIS RING IS MOOP');
LINES.sky.push('ACTUALLY IT\'S A TEMPORARY CITY AND A CULTURAL MOVEMENT','DECOMMODIFICATION! ONLY $3,000!','LEAVE NO TRACE (EXCEPT THE DIESEL)','LOST: 4,000 PLASTIC DUCKS. DO NOT RETURN.','YOUR 9AM STAND-UP HAS STARTED');
LINES.arrive.push('I got you a gift. It\'s plastic.','Actually, it\'s not a festival.');LINES.won.push('Here, have this keychain! It\'s SACRED!','I\'m going to tell EVERYONE at work!');
LINES.party.push('I\'m never going back! I\'ve got a call at nine!','This duck means something! I don\'t know WHAT!');
