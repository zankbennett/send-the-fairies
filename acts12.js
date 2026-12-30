'use strict';
/* Two more: free clothes with a catwalk in the middle of nowhere, and a ceiling nobody has ever walked out from under */
{
const G=GROUND,DUST='#d8bd92';
/* what they grabbed. d draws the extras, over the top of whoever it is */
const LOOK=[
 {n:'"DIVORCED ADMIRAL"',top:'#2b4fa8',legs:'#fff',d(c){for(const d of[-1,1]){ell(c,d*17,-86,9,5,INK);ell(c,d*17,-86,7,3.4,GOLD)}for(let i=0;i<3;i++)circ(c,0,-78+i*10,2.4,GOLD);poly(c,[[-24,-113],[0,-136],[24,-113]],INK);poly(c,[[-19,-115],[0,-132],[19,-115]],'#2b4fa8');circ(c,0,-120,4,GOLD)}},
 {n:'"BRIDE, FOURTH TIME"',robe:'#ff8fd0',top:'#fff',legs:'#fff',bun:1,d(c,t){c.save();c.globalAlpha=.75;poly(c,[[-8,-118],[8,-118],[-30+Math.sin(t*4)*5,-20],[-52+Math.sin(t*4)*8,-2]],'#fff');c.restore();for(let i=0;i<4;i++)circ(c,-9+i*6,-119,3.4,LED[i]);rr(c,14,-58,10,22,3,INK);rr(c,16,-56,6,18,2,'#5b9a3a')}},
 {n:'"LAMP"',top:'#ffd23e',legs:'#a06bff',d(c){glow(c,0,-112,60,'#ffe6a8',.8);poly(c,[[-14,-134],[14,-134],[27,-102],[-27,-102]],INK);poly(c,[[-12,-131],[12,-131],[22,-105],[-22,-105]],'#ffb0d8');for(let i=-3;i<4;i++)line(c,[[i*6.5,-103],[i*6.5,-96]],GOLD,2)}},
 {n:'"LEOPARD, PRE-OWNED"',top:'#e0a24a',legs:'#e0a24a',d(c,t){for(let i=0;i<9;i++)circ(c,-8+(i*7)%17,-80+i*4.2,2.2,'#4a2c14');for(let i=0;i<10;i++){const a=i/9;circ(c,-26+a*52,-84+Math.sin(a*Math.PI)*18+Math.sin(t*5+i)*2,7,i%2?'#ff5aa8':'#ff8fd0')}for(const d of[-1,1])poly(c,[[d*4,-115],[d*13,-128],[d*13,-112]],'#e0a24a')}},
 {n:'"HALF A HORSE"',top:'#fff',legs:'#8a5a3b',d(c,t){ell(c,-32,-44,28,14,INK);ell(c,-32,-44,25,11,'#8a5a3b');for(const u of[-48,-38])line(c,[[u,-36],[u+Math.sin(t*7+u)*6,-2]],'#8a5a3b',7);line(c,[[-58,-46],[-70,-30+Math.sin(t*6)*6]],'#1a1420',6);txt(c,'BACK',-32,-41,9,'#fff')}},
 {n:'"DISCO TAX INSPECTOR"',top:'#3b3450',legs:'#7dffea',beard:8,d(c,t){for(let i=0;i<12;i++)circ(c,-9+(i%4)*6,-80+(i/4|0)*12,2,LED[(i+Math.floor(t*5))%5]);line(c,[[0,-86],[0,-58]],'#ff3f9c',5);rr(c,22,-52,24,18,3,INK);rr(c,24,-50,20,14,2,'#8a5a3b');line(c,[[-13,-112],[13,-112]],INK,3)}}];
const strut=(c,x,y,s,n,t,turn)=>{const L=LOOK[n%6],w=Math.sin(t*5.2),k=Math.abs(w)*3;c.save();c.translate(x,y-k*s);c.scale(s*(turn?-1:1),s);c.rotate(w*.035);
  const{d,n:_,...o}=L;adultAt(c,0,0,1,{skin:SK[(n*2+1)%5],hair:HR[n%5],legP:[[[-6,-44],[-6+w*9,-22],[-6+w*15,-1]],[[6,-44],[6-w*9,-22],[6-w*15,-1]]],arms:[[[-13,-82],[-28,-66],[-13,-48]],[[13,-82],[24,-64],[18+w*8,-44]]],...o});d(c,t);c.save();c.globalAlpha=.35;for(const[u,v]of[[-5,-52],[6,-66],[-2,-20]])circ(c,u,v,6,DUST);c.restore();c.restore()};
const rail=(c,x,y,w,t,n0=0)=>{for(const d of[0,w])line(c,[[x+d,y],[x+d,y-92]],INK,7);line(c,[[x-6,y-92],[x+w+6,y-92]],INK,8);line(c,[[x-4,y-92],[x+w+4,y-92]],'#c3c8d6',4);const n=Math.floor(w/15);for(let i=0;i<n;i++){const u=x+10+i*15,k=['#ff5aa8','#ffd23e','#2fb7a8','#a06bff','#fff','#e2504a','#7dffea'][(i*3+n0)%7],h=42+(i*17)%22;c.save();c.translate(u,y-90);c.rotate(Math.sin(t*1.7+i)*.05);line(c,[[0,0],[0,8]],INK,2);poly(c,[[-10,8],[10,8],[13,h],[-13,h]],INK);poly(c,[[-7.5,10],[7.5,10],[10.5,h-2.5],[-10.5,h-2.5]],k);if(i%3===0)for(let j=0;j<3;j++)line(c,[[-8,18+j*10],[8,18+j*10]],shade(k,-.25),2.5);c.restore()}};
VENUE_ART.costume={still(c,v){desert(c,v,[[0,'#3a2a78'],[.5,'#d0609a'],[.82,'#ffb27a'],[1,'#ffd98a']],'#6a4a7e','#523a68');circ(c,1300,560,80,'#fff0c4');glow(c,1300,560,280,'#ffb27a',.7);playa(c,v,'#dcb08c','#96705c');
  // the man, a long way off, not dressed for it
  line(c,[[1180,G-6],[1180,700]],'#523a68',5);line(c,[[1168,716],[1192,716]],'#523a68',4);circ(c,1180,694,5,'#523a68');
  // a front door, with no building
  for(const x of[352,474]){line(c,[[x,G],[x,G-230]],INK,14);line(c,[[x,G],[x,G-230]],'#c98a52',8)}rr(c,338,G-250,150,24,4,INK);rr(c,341,G-247,144,18,3,'#c98a52');
  for(let i=0;i<7;i++){const x=358+i*16;rr(c,x,G-228,17,190,0,i%2?'#b0184e':'#d4246a')}
  // red carpet, brown by Monday
  poly(c,[[424,G-44],[806,G-44],[832,G+6],[404,G+6]],INK);poly(c,[[428,G-40],[803,G-40],[826,G+2],[410,G+2]],'#d4283c');rr(c,404,G-2,428,16,2,INK);rr(c,407,G+1,422,10,1,'#8a1c2c');for(let i=0;i<14;i++)ell(c,450+(i*61)%350,G-30+(i*13)%28,16,3,'#d8bd9266')},
 live(c,v,t,b){sign(c,600,214,430,54,'COSTUME COLLECTIVE','#ff3f9c','#fff',34);sign(c,600,280,370,27,'FREE. TAKE IT. PLEASE. TAKE TWO.','#fff',INK,15.5);
  rail(c,520,G-46,96,t,1);rail(c,672,G-46,110,t,4);
  for(let i=0;i<8;i++){const on=calm||Math.floor(b*2+i)%2===0;circ(c,424+i*56,G+6,6,INK);circ(c,424+i*56,G+6,4,on?'#fff3a0':'#a8803a')}
  // there and back, and a pose in the middle distance
  const T=11;for(let i=0;i<2;i++){const q=((t/T+i*.5)%1),n=(Math.floor(t/T+i*.5)*2+i)%6;let x,back=0,s=t,pose=0;if(q<.42)x=436+q/.42*330;else if(q<.58){x=766;pose=1;s=.3}else{x=766-(q-.58)/.42*330;back=1}
   if(pose){const f=1-Math.abs(q-.5)/.08;glow(c,x,G-90,130,'#fff3c4',.7*f);if(!calm&&Math.floor(t*4)%3===0)circ(c,x-60+(Math.floor(t*4)*37)%120,G-40-(Math.floor(t*4)*53)%90,10,'#fff')}
   strut(c,x,G-14,1.12,n,s,back);if(!back&&q>.06){const w=LOOK[n].n.length*8.2+20;rr(c,x-w/2,G-196,w,24,4,INK);txt(c,LOOK[n].n,x,G-179,13,'#ffd23e')}}
  // front row. They flew in for this. From 4:30
  for(let i=0;i<4;i++){const x=516+i*66,y=G+40,ten=(Math.floor(t/5.5)+i)%4;adultAt(c,x,y,.8,{skin:SK[i],hair:HR[(i+1)%5],bun:i%2,top:'#1a1420',legs:'#1a1420',sad:i!==2,oo:0,arms:[[[-13,-82],[-20,-66],[-8,-56]],[[13,-82],[26,-92],[26,-112]]]});rr(c,x-11,y-90,22,8,3,INK);rr(c,x+7,y-122,28,28,3,INK);rr(c,x+9,y-120,24,24,2,'#fff');txt(c,['10','2','?','7'][ten],x+21,y-102,16,INK)}
  bub(c,cyc(t,4.2,['Darling. The DUST. Is it vintage?','I came in for a hat. I\'m a horse now.','It\'s giving... lost luggage.','Free? FREE? What\'s the catch? ...There\'s sequins.','Walk like you know where your camp is!','I wore that on Tuesday. It had two sleeves.','It doesn\'t fit. NOTHING fits. That\'s the look.','Is that a dress? It\'s a tent. She\'s WORKING it.']),600,358,16)}};
TOUCH.costume=(c,v,t)=>{critter(c,'cat',862,G,.9,t);ell(c,862,G-34,6,2,'#ff3f9c')};

/* ---------- The Hippie Trap. Come in for a minute. That was Thursday ---------- */
const HUE=[['#ff3f9c','#ffd23e','#2fb7a8','#a06bff'],['#7dffea','#ff7a1f','#d8ff3e','#5b2a9a'],['#ff8fd0','#3f6fff','#fff3a0','#d4145a']];
/* a painted disc: petals inside petals, each ring going the other way */
const wheelOf=(c,x,y,r,t,h,swirl)=>{const K=HUE[h%3];c.save();c.translate(x,y);circ(c,0,0,r+6,INK);circ(c,0,0,r,K[3]);c.beginPath();c.arc(0,0,r,0,TAU);c.clip();
  if(swirl)for(let a=0;a<8;a++){c.save();c.rotate(a*TAU/8+t*.5);c.fillStyle=K[a%4];c.beginPath();c.moveTo(0,0);for(let i=0;i<=16;i++){const q=i/16;c.lineTo(Math.cos(q*2.6)*q*r*1.02,Math.sin(q*2.6)*q*r*1.02)}for(let i=16;i>=0;i--){const q=i/16,z=q*2.6+TAU/8;c.lineTo(Math.cos(z)*q*r*1.02,Math.sin(z)*q*r*1.02)}c.fill();c.restore()}
  for(let j=swirl?2:0;j<5;j++){const R=r*(1-j*.2),n=12-j*(j>3?2:1),w=R*.23;c.save();c.rotate(t*(j%2?-.42:.3)*(1+j*.16));for(let i=0;i<n;i++){c.save();c.rotate(i*TAU/n);const z=R*(.82+Math.sin(t*1.3+j)*.03);ell(c,z,0,R*.2,w,INK);ell(c,z,0,R*.165,w*.8,K[(i+j)%2?j%4:(j+1)%4]);circ(c,z+R*.03,0,R*.05,'#fff');c.restore()}c.restore()}
  circ(c,0,0,r*.2,INK);circ(c,0,0,r*.17,'#fff');const e=Math.sin(t*.7)*r*.05;circ(c,e,0,r*.09,K[0]);circ(c,e,0,r*.05,INK);c.restore()};
const lying=(c,x,y,s,n,t,d=1)=>{const w=Math.sin(t*1.1+n)*7;c.save();c.translate(x,y);c.scale(s*d,s);c.rotate(-Math.PI/2);adultAt(c,0,0,1,{skin:SK[n%5],hair:HR[(n*2)%5],beard:n%3===1?11:0,top:[...LED][n%5],legs:['#4e5f8a','#7a4bd0','#c4527e','#5d6448'][n%4],oo:n%2,lx:Math.cos(t*.9+n)*1.5,legP:n%2?[[[-6,-44],[14,-28],[-6,-8]],[[6,-44],[8,-22],[8,-3]]]:[[[-6,-44],[-7,-22],[-7,-3]],[[6,-44],[8,-22],[8,-3]]],arms:n%3===0?[[[-13,-82],[-18,-66],[-14,-50]],[[13,-82],[34,-84+w],[52,-88+w]]]:[[[-13,-82],[-18,-66],[-14,-50]],[[13,-82],[20,-68],[14,-56]]]});c.restore()};
VENUE_ART.trap={still(c,v){sky(c,v,[[0,'#0c0630'],[.6,'#3a1466'],[1,'#8a2a7e']]);stars(c,v,200,480);hills(c,v,768,44,'#1c0a3c',917,240);playa(c,v,'#a07a9a','#4a2c5a');
  glow(c,600,470,420,'#ff5ac8',.45);
  // a tent with the side off, so the rest of us know what they're looking at
  poly(c,[[352,G+2],[378,300],[600,176],[822,300],[848,G+2]],INK);poly(c,[[360,G],[385,305],[600,186],[815,305],[840,G]],'#2a0f52');for(let i=0;i<9;i++){const x=378+i*55;poly(c,[[x,G],[x+27,G],[600+(x+27-600)*.86,300],[600+(x-600)*.86,300]],'#341562')}
  // rugs, and cushions with a past
  poly(c,[[372,G-10],[828,G-10],[850,G+30],[350,G+30]],INK);poly(c,[[376,G-7],[824,G-7],[844,G+27],[356,G+27]],'#b5305a');for(let i=0;i<15;i++)poly(c,[[384+i*31,G+10],[398+i*31,G],[412+i*31,G+10],[398+i*31,G+20]],i%2?'#ffd23e':'#2fb7a8')},
 live(c,v,t,b){const s=calm?t*.35:t;wheelOf(c,600,398,138,s,0,1);wheelOf(c,440,404,64,-s*1.2,1,0);wheelOf(c,760,404,64,s*1.3,2,0);
  for(let i=0;i<14;i++){const q=(s*.09+i/14)%1,x=400+(i*97)%400;c.save();c.globalAlpha=Math.sin(q*Math.PI)*.8;circ(c,x+Math.sin(s+i)*14,G-40-q*200,3+(i%3),HUE[i%3][i%4]);c.restore()}
  sign(c,600,166,300,46,'THE HIPPIE TRAP','#ffd23e',INK,32);sign(c,600,222,270,25,'JUST LIE DOWN FOR A MINUTE','#a06bff','#fff',14);
  // heads together, feet to the wind, thoughts elsewhere
  for(const[x,w,k]of[[450,310,'#7dcfe8'],[436,338,'#ff8fd0']]){const y=k==='#7dcfe8'?G-36:G-16;rr(c,x,y,w,22,8,INK);rr(c,x+3,y+3,w-6,16,6,k);for(let i=1;i<8;i++)circ(c,x+i*w/8,y+11,2,'#ffffffaa')}
  for(let i=0;i<3;i++){const x=[466,732,462][i],y=G+[-48,-48,-14][i],d=i%2?1:-1,h=x-d*126;ell(c,h,y+3,28,13,INK);ell(c,h,y+3,25,10,LED[(i+2)%5]);lying(c,x,y-9,1.14,i+(i>1?1:0),t,d)}
  // he only came in to fetch her
  {const q=(t%16)/16,x=q<.35?852-q/.35*112:740,dn=ease(clamp((q-.55)/.12,0,1));if(q<.95){c.save();c.globalAlpha=q>.88?(.95-q)/.07:1;c.translate(x,G+4-dn*28);c.rotate(-dn*Math.PI/2*.98);adultAt(c,0,0,1.08,{skin:SK[2],hair:HR[2],top:'#fff',legs:'#4e5f8a',oo:q>.35,arms:q>.35&&q<.55?[[[-13,-82],[-22,-64],[-18,-46]],[[13,-82],[22,-64],[18,-46]]]:[[[-13,-82],[-30,-90],[-44,-98]],[[13,-82],[22,-64],[18,-46]]]});c.restore();if(q<.88)bub(c,q<.3?'Babe, we\'re leaving.':q<.55?'...oh.':'Five more minutes.',Math.min(x,760)-(dn>.5?90:0),G-(dn>.5?112:166),14)}}
  if(t%16<14)bub(c,cyc(t,4.3,['Is it spinning, or are we?','I can hear purple. It\'s flat.','We came in on Tuesday. Bin day.','Don\'t look at the middle. The middle KNOWS.','I left my husband in the left one.','It\'s a paper plate on a fan, Moonbeam. SHHH.','I\'ve understood everything. ...It\'s gone.','Has anyone seen my legs? Those are mine? Lovely.']),590,584,15)}};
TOUCH.trap=(c,v,t)=>critter(c,'goat',884,G,.8,t);

DRAW.runway=(c,t)=>{rail(c,-62,0,124,t,2);sign(c,0,-138,116,24,'TAKE ONE','#ff3f9c','#fff',15)};
DRAW.mandala=(c,t)=>{line(c,[[0,0],[0,-110]],INK,10);line(c,[[0,0],[0,-110]],'#8a5a3b',5);wheelOf(c,0,-112,60,t,0,1);ell(c,0,-3,46,9,INK);ell(c,0,-4,42,7,'#b5305a')};
STAGES.push(
{name:'Costume Collective',art:'costume',id:'costume',song:0,tr:0,g:1,nocar:1,sky:9,dim:'#30102010',crowd:'#5a3450',hat:'cat',line:[0,14,5,3,6],
 build(a){a.b('suitcase',888,0,84,50);a.b('suitcase',888,50,68,42);a.k(10,888,92);let y=fr(a,'wood',[1000,1140],0,100);a.k(4,1070,0);a.b('mirror',1036,y,34,62);a.k(0,1104,y);a.b('couch',1262,0,140,64);a.k(9,1234,64);a.b('suitcase',1294,64,56,40);y=fr(a,'truss',[1386,1500],0,102);a.k(3,1443,0);a.b('disco',1443,y,48,48)}},
{name:'The Hippie Trap',art:'trap',id:'trap',song:0,tr:0,g:1,nocar:1,sky:9,dim:'#10063010',crowd:'#2a1244',hat:'',line:[8,0,15,16,2],
 build(a){a.b('drum',906,0,50,64);a.b('drum',966,0,50,64);a.b('wood',936,64,140,14);a.k(5,936,78);let y=fr(a,'candy',[1060,1200],0,104,'wood');a.k(12,1130,0);a.b('lantern',1094,y,36,44);a.k(7,1160,y);y=fr(a,'truss',[1300,1440],0,98);a.k(0,1370,0);a.b('disco',1336,y,48,48);a.b('disco',1404,y,48,48);a.b('plank',1370,y+48,150,14);a.k(3,1370,y+62)}});
LINES.signs.push('LOST IN THE HIPPIE TRAP','THIS WAS A CURTAIN','I WALKED THE CATWALK');LINES.party.push('WERK, DUSTY!');
}
