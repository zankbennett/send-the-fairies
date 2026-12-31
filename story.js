'use strict';
/* The mud year, the map, and the bits between levels. */

/* Which voice sings the camp's tune where; anywhere not listed gets the one that suits the song */
for(const[m,ids]of Object.entries({filth:'whomp pulpo thunder warehouse volcano trash steam chomp',wonk:'cheese moon mirror cacao void slip',bell:'yoga breath camp rheart hearts cloud chapel',alone:'temple',square:'arcade airport mart gas daft'}))for(const id of ids.split(' ').filter(Boolean))STAGES.find(s=>s.id===id).mood=m;
STAGES.find(s=>s.id==='temple').song=10;

/* ---------- The mud year. They were there. They will tell you. ---------- */
{const add=(k,l)=>LINES[k].push(...l);
add('launch',['I survived the mud year!','This is NOTHING compared to the rain!','I hitchhiked out in \'23!','I brought NINE tarps!']);
add('party',['Honestly? The mud was easy.','You weren\'t there, man. You weren\'t THERE.','The rain year was the REAL burn.','I walked six miles in bread bags. Six. Now it\'s eleven.','I left on the Saturday. But spiritually I stayed.','We hitchhiked out with a guy called Falcon. Changed my life.','Mud year broke the weak ones. I cried twice an hour.','I\'m so prepared this time. I have a canoe.','It was epic. I was in an RV. With a bath.','The mud brought us together. Then I left everyone there.']);
add('sky',['MUD YEAR SURVIVORS\' LUNCH: BRING YOUR OWN TRAUMA','ASK ME ABOUT THE RAIN','NO SHOES COULD SAVE US']);
add('signs',['MUD YEAR VETERAN','I LEFT EARLY (EPICALLY)','ASK ME ABOUT MY TARPS','IT\'S NOT RAIN, IT\'S LORE','I HITCHHIKED, ACTUALLY','70% CHANCE OF ANECDOTE']);
add('arrive',['Forecast: dry. Kit packed: canoe.','Chance of rain: 2%. Chance of rain stories: 100%.']);
add('loseSub',['Still easier than the mud year, apparently.','A man in waders says he saw worse in the rain.']);
LINES.grump.forEach((g,i)=>g.push(...[['The mud year was easy. I alphabetised my socks.'],['In the rain year we had REAL problems.'],['You call this dust? You should have seen the mud.'],['I hitchhiked out. Two hours. It felt like a novel.'],['I now own eleven tarps and no friends.'],['I left halfway through. It was a boundary.'],['We were TRAPPED. For almost a whole day.'],['My boots weighed forty pounds. Fifty. Sixty.'],['I have a rain plan. It has appendices.'],['The mud was a teacher. I got a C.'],['Not to bring up the rain again, but the rain.']][i%11]))}

/* ---------- Where he was seen. id | what he was wearing or stood next to | what it says on the back ---------- */
let scene=null,sceneQ=[],sceneEnd=null,year=1;try{year=+localStorage.getItem('stf-year')||1}catch{}

function iceBag(c,x,y,s,melt){c.save();c.translate(x,y);c.scale(s,s);if(melt)ell(c,0,20,30,6,'#8fe0ffaa');poly(c,[[-13,-14],[13,-14],[17,18],[-17,18]],INK);poly(c,[[-11,-12],[11,-12],[14.5,16],[-14.5,16]],'#e6f8ff');rr(c,-7,-22,14,9,3,'#4aa3c9');txt(c,'ICE',0,8,13,'#1c6fc4');c.restore()}
/* What a venue looks like when you get there: tower, targets and all. Builds it off to one side and puts everything back. */
const pics=new Map();
function stagePic(i){const s=STAGES[i],W=960,H=540;let q=pics.get(s.id);if(q)return q;q=document.createElement('canvas');q.width=W;q.height=H;const c=q.getContext('2d'),v={x0:0,x1:1600,y0:0,y1:900};
  aside(i,()=>{c.save();c.scale(W/1600,W/1600);const o=manT;VENUE_ART[s.art].still(c,v);c.save();VENUE_ART[s.art].live(c,v,2.6,.2,false,false);c.restore();TOUCH[s.art]?.(c,v,2.6,.2);manT=o;pieces(c,2.6,.2);c.restore()});
  pics.set(s.id,q);if(pics.size>24)pics.delete(pics.keys().next().value);return q}
const wrap=(c,s,w)=>{const L=[];let l='';for(const x of s.split(' ')){if(l&&c.measureText(l+' '+x).width>w){L.push(l);l=x}else l=l?l+' '+x:x}L.push(l);return L};
const plural=n=>n+' stop'+(n===1?'':'s');

/* ---------- The map ---------- */
const MAPLINES=[[[40,868],[230,800],[400,850],[520,760],[640,800]],[[760,850],[930,790],[1080,850],[1200,770]],[[1360,800],[1480,700],[1370,610],[1230,640]],[[1130,560],[1290,480],[1480,500],[1500,370]],[[1360,310],[1450,190],[1290,130],[1130,190],[1060,110]],[[900,170],[760,100],[620,170],[480,100],[330,170],[250,270]],[[130,380],[280,450],[120,560],[300,620],[480,560],[560,450],[740,470]],[[840,310]],[[1000,480],[1040,700]],[[1560,860]],[[200,700],[150,560],[70,500]]];
const stops=[];{let k=0,last=null;const D=Object.keys(DAYS).map(Number).sort((a,b)=>a-b);D.forEach((s,d)=>{const n=(D[d+1]??STAGES.length)-s,P=last?[last,...MAPLINES[d]]:MAPLINES[d],Q=[];for(let i=0;i<P.length-1;i++){const p=P[Math.max(0,i-1)],a=P[i],b=P[i+1],q=P[Math.min(P.length-1,i+2)];for(let u=0;u<20;u++){const t=u/20,f=j=>.5*(2*a[j]+(b[j]-p[j])*t+(2*p[j]-5*a[j]+4*b[j]-q[j])*t*t+(3*a[j]-p[j]-3*b[j]+q[j])*t*t*t);Q.push([f(0),f(1)])}}Q.push(P.at(-1));
   const L=[0];for(let i=1;i<Q.length;i++)L.push(L[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));for(let i=0;i<n;i++){const w=L.at(-1)*(last?(i+1)/n:n>1?i/(n-1):1);let j=L.findIndex(z=>z>=w);if(j<0)j=L.length-1;stops.push({x:Q[j][0],y:Q[j][1],day:d,road:Q.slice(i?stops.at(-1).j:0,j+1),j})}last=P.at(-1)})}
const dayOf=i=>stops[i].day,dayName=i=>DAYS[Object.keys(DAYS).map(Number).filter(k=>k<=i).at(-1)];
let paper=null;
function mapPaper(){if(paper)return paper;paper=document.createElement('canvas');paper.width=2400;paper.height=1350;const c=paper.getContext('2d'),r=rng(5150),v={x0:0,x1:1600,y0:0,y1:900};c.scale(1.5,1.5);c.fillStyle='#ead2a4';c.fillRect(0,0,1600,900);
  for(let i=0;i<900;i++){c.globalAlpha=.05+r()*.07;circ(c,r()*1600,r()*900,2+r()*26,r()>.5?'#b98a52':'#fff3d6')}c.globalAlpha=1;for(const x of[400,800,1200])line(c,[[x,0],[x,900]],'#b9935a55',3);for(const y of[300,600])line(c,[[0,y],[1600,y]],'#b9935a55',3);
  // house rules
  c.save();c.translate(446,440);c.scale(.62,.62);c.rotate(-.04);rr(c,-150,-34,300,92,4,'#fff6e0');['NO MOOP.','CONSENT IS KEY.','NO DARKWADS.'].forEach((q,i)=>txt(c,q,0,-8+i*26,20,'#a0244a'));c.restore();
  // coffee
  for(const[x,y,z]of[[1180,390,62],[1204,404,62]]){c.strokeStyle='#8a5a3044';c.lineWidth=7;c.beginPath();c.arc(x,y,z,r()*3,r()*3+4.6);c.stroke()}
  const I='#6b4426',pen=(p,w=3)=>line(c,p,I,w),W=(s,x,y,z=20,a=0,k=I)=>{c.save();c.translate(x,y);c.rotate(a);c.font='700 '+z+'px "Bradley Hand","Segoe Print","Comic Sans MS",cursive';c.textAlign='center';c.fillStyle=k;c.fillText(s,0,0);c.restore()};
  for(let i=0;i<13;i++){const x=20+i*128,h=30+r()*34;pen([[x-50,64],[x-14,64-h],[x+6,64-h*.6],[x+26,64-h*.9],[x+64,64]],2.5)}
  // city streets, badly
  c.strokeStyle='#b98f58';for(const[z,w]of[[190,5],[245,4],[300,4]]){c.lineWidth=w;c.beginPath();c.arc(800,440,z,.5,Math.PI-.3);c.stroke()}for(let i=0;i<8;i++){const a=.55+i*.3;line(c,[[800+Math.cos(a)*190,440+Math.sin(a)*190],[800+Math.cos(a)*300,440+Math.sin(a)*300]],'#b98f58',3)}
  c.save();c.translate(800,464);c.scale(.27,.27);c.translate(-590,-GROUND);bigMan(c,590,1,0);c.restore();W('THE BIG GUY',800,494,18);
  for(let l=0;l<4;l++)pen([[840-34+l*8,300-l*18],[840+34-l*8,300-l*18],[840+24-l*8,284-l*18],[840-24+l*8,284-l*18],[840-34+l*8,300-l*18]],2.5);W('TEMPLE (SHH)',936,268,17);
  c.save();c.translate(1000,340);bit(c,'duck',26);c.restore();W('very large duck',1000,384,16);
  c.save();c.translate(410,316);c.scale(1.4,1.4);critter(c,'raccoon',0,0,1,1);c.restore();W('do not feed Dave',430,346,16);
  for(let x=60;x<1560;x+=46)pen([[x,78],[x,98]],2.5);pen([[60,84],[1530,84]],2);pen([[60,93],[1530,93]],2);W('trash fence: end of world',1410,120,17);
  c.save();c.translate(620,300);rr(c,-15,-34,30,44,3,I);rr(c,-12,-31,24,38,2,'#4aa3c9');c.restore();W('toilets (no)',620,334,16);
  c.save();c.translate(1230,300);heart(c,0,0,26,'#c9405f');c.restore();W('daft punk here (lie)',640,398,19,-.06,'#a0244a');W('ICE. there is none.',1330,412,17,.04);W('mud (2023, ask nobody)',330,716,18,-.03);c.save();c.globalAlpha=.35;ell(c,330,742,120,17,'#6b4426');c.restore();
  // compass
  c.save();c.translate(112,210);for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);poly(c,[[0,-54],[9,-9],[-9,-9]],i?I:'#c9405f');c.restore()}c.restore();W('NOPE',112,148,18);W('dust',176,216,15);W('also dust',46,216,15);W('beer',112,284,15);
  W('you are lost here',150,770,18,-.1,'#a0244a');rr(c,500,8,600,50,6,'#ead2a4');W('WHERE THE FUCK ARE WE?',800,46,42,0,'#a0244a');W('exit, showers, consequences',1420,888,17,0);
  const g=c.createRadialGradient(800,450,480,800,450,960);g.addColorStop(0,'#0000');g.addColorStop(1,'#6b442688');c.fillStyle=g;c.fillRect(0,0,1600,900);return paper}
/* the trail, up to stop n (may be fractional), over the paper */
function mapTrail(c,n,t,names){for(let i=1;i<stops.length;i++)if(!STAGES[i].vet)line(c,stops[i].road.length>1?stops[i].road:[stops[i-1],stops[i]].map(s=>[s.x,s.y]),'#8a5a3055',3);
  c.save();c.setLineDash([3,11]);for(let i=1;i<=Math.min(stops.length-1,Math.ceil(n));i++){if(STAGES[i].vet)continue;let R=stops[i].road;if(i>n)R=R.slice(0,Math.max(2,Math.ceil(R.length*(n-i+1))));if(R.length>1)line(c,R,'#c4205e',7)}c.restore();
  stops.forEach((s,i)=>{if(locked(STAGES[i]))return;const w=won.has(STAGES[i].id),on=i<=n;circ(c,s.x,s.y,17,on?'#c4205e':'#6b4426');circ(c,s.x,s.y,13.5,w?'#d8ff3e':'#fff6e0');txt(c,i+1,s.x,s.y+5,14,INK);if(false){c.save();c.translate(s.x+15,s.y-15);c.rotate(.2);rr(c,-7,-8,14,17,1,INK);rr(c,-6,-7,12,15,1,'#fff');rr(c,-4.5,-5.5,9,8,0,'#ff9a2e');c.restore()}});
  const k=Math.floor(clamp(n,0,stops.length-1)),a=stops[k],R=stops[Math.min(k+1,stops.length-1)].road,p=n>k&&R.length>1?R[Math.min(R.length-1,Math.floor(R.length*(n-k)))]:[a.x,a.y];c.save();c.translate(p[0],p[1]-44+Math.sin(t*4)*4);c.scale(.62,.62);fairy(c,0,t,'dance',t*2);c.restore()}
let mapDirty=true;const dirtyMap=()=>{mapDirty=true};
function openMap(){const m=$('map');m.hidden=!m.hidden;if(m.hidden)return;if(mode==='hunt'&&RUN)return huntMap();if(!m.dataset.done){m.innerHTML='';m.dataset.done=1;const sh=document.createElement('div'),q=document.createElement('canvas'),tip=document.createElement('div'),pc=document.createElement('canvas'),b2=document.createElement('b');sh.className='sheet';q.width=2400;q.height=1350;q.id='paper';tip.id='tip';tip.hidden=true;pc.width=600;pc.height=712;const shot=document.createElement('canvas'),why=document.createElement('p');shot.width=960;shot.height=540;shot.className='shot';pc.className='pic';tip.append(b2,shot,pc,why);sh.append(q);
   STAGES.forEach((s,i)=>{if(locked(s))return;const b=document.createElement('button'),o=stops[i];b.dataset.id=s.id;b.style.left=o.x/16+'%';b.style.top=o.y/9+'%';b.setAttribute('aria-label',dayName(i)+', '+(i+1)+'. '+s.name);b.onclick=()=>go(i);
     const on=()=>{b2.textContent=(i+1)+'. '+s.name;pc.hidden=true;shot.getContext('2d').drawImage(stagePic(i),0,0);const prev=STAGES[i-1];why.textContent='';tip.hidden=false;const w=sh.clientWidth,h=sh.clientHeight,W=tip.offsetWidth,H=tip.offsetHeight,X=o.x/1600*w,Y=o.y/900*h,up=Y-H-26>4,down=Y+26+H<h-4;tip.style.left=clamp(up||down?X-W/2:X+(X>w/2?-W-30:30),4,w-W-4)+'px';tip.style.top=clamp(up&&(!down||Y>h/2)?Y-H-26:down?Y+26:Y-H/2,4,Math.max(4,h-H-4))+'px'},off=()=>{tip.hidden=true};b.onmouseenter=b.onfocus=on;b.onmouseleave=b.onblur=off;sh.append(b)});sh.append(tip);m.append(sh)}
  const c=$('paper').getContext('2d');c.setTransform(1,0,0,1,0,0);c.drawImage(mapPaper(),0,0);c.setTransform(1.5,0,0,1.5,0,0);mapTrail(c,si,1);const b=m.querySelector('[data-id="'+S.id+'"]');b?.scrollIntoView({block:'center',inline:'center'})}

/* ---------- The bits between ---------- */
const cap=(c,s,y=862,z=34)=>{if(!s)return;c.font=`800 ${z}px "Avenir Next",sans-serif`;c.textAlign='center';const w=c.measureText(s).width+56;rr(c,800-w/2,y-z*1.12,w,z*1.75,12,'#12062be8');c.fillStyle='#fff';c.fillText(s,800,y+2)};
const beatOf=(t,A)=>{let s=null;for(const[at,l]of A)if(t>=at)s=l;return s};
/* Our car, side on, boot at the left. open: 0..1. inside: what to draw in the boot */
function wagon2(c,x,y,open,t,inside){c.save();c.translate(x,y);for(const u of[-150,170]){circ(c,u,-34,44,INK);circ(c,u,-34,20,'#c3c8d6')}
  poly(c,[[-262,-60],[-258,-150],[-214,-262],[90,-262],[176,-160],[286,-142],[296,-60]],INK);poly(c,[[-254,-66],[-250,-148],[-208,-254],[86,-254],[172,-152],[280,-134],[288,-66]],'#2fb7a8');rr(c,-250,-100,536,12,0,'#fff6e0');
  for(const[a,b]of[[-110,-24],[-12,74]])poly(c,[[a,-160],[a,-240],[b,-240],[b+(b>50?48:0),-160]],'#12303a');
  // the boot
  poly(c,[[-246,-70],[-244,-148],[-206,-246],[-126,-246],[-126,-70]],'#1a1226');c.save();c.beginPath();c.moveTo(-300,-66);c.lineTo(-300,-330);c.lineTo(-126,-330);c.lineTo(-126,-66);c.clip();inside?.();c.restore();
  c.save();c.translate(-210,-256);c.rotate(open*1.9);poly(c,[[4,-4],[6,4],[-34,106],[-38,188],[-52,188],[-50,100]],INK);poly(c,[[0,0],[-38,102],[-42,182],[-47,182],[-45,100]],'#2fb7a8');c.restore();
  if(open<.05){poly(c,[[-254,-66],[-250,-148],[-208,-254],[-122,-254],[-122,-66]],'#2fb7a8');rr(c,-250,-100,128,12,0,'#fff6e0');poly(c,[[-236,-156],[-202,-240],[-136,-240],[-136,-156]],'#12303a')}
  // roof rack: everything we own
  rr(c,-190,-296,250,36,6,'#7a4bd0');rr(c,-120,-330,110,36,6,'#ffb52e');line(c,[[-190,-268],[60,-268]],INK,7);c.save();c.translate(20,-318);c.scale(1.4,1.4);bit(c,'duck',20);c.restore();circ(c,282,-112,9,'#fff3c4');rr(c,-262,-122,10,22,3,'#ff3a3a');txt(c,'WASH ME (NO)',20,-112,20,'#fff');c.restore()}
const crew=(c,t,xs,y=GROUND)=>xs.forEach((x,i)=>{c.save();c.translate(x,y-FEET*1.25-Math.abs(Math.sin(t*3+i))*5);c.scale(1.25,1.25);fairy(c,i%4,t+i,'dance',t*1.6+i*.5);c.restore()});
const INTERLUDES={
 temple:{d:19,song:10,tr:0,mood:'alone',draw(c,v,t,o){if(!o.bg){o.bg=document.createElement('canvas');o.bg.width=1600;o.bg.height=900;const q=o.bg.getContext('2d');const w={x0:0,x1:1600,y0:0,y1:900};VENUE_ART.temple.still(q,w);o.bare=document.createElement('canvas');o.bare.width=1600;o.bare.height=900;const e=o.bare.getContext('2d');sky(e,w,[[0,'#1a1440'],[.6,'#8a4a7a'],[1,'#ffb98a']]);stars(e,w,170,420);hills(e,w,765,50,'#3a2450',221,280);playa(e,w,'#b98a72','#6e4a4c');board(e,40,330,250,100,'#fff1da',['TEMPLE OF UNSENT TEXTS','SHHH (SOBBING OK)']);o.ids=['I CAME ALONE','SORRY, MUM','I QUIT MY JOB','HE WAS A GOOD GOAT','I NEVER LIKED TECHNO','DAVE, CALL ME','I WAS THE BUZZKILL','IT WAS ME. THE FART.','MY EX\'S PASSWORD']}c.drawImage(o.bg,v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);if(t>10.6){c.globalAlpha=ease((t-10.6)/1.8);c.drawImage(o.bare,v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);c.globalAlpha=1}c.fillStyle='#0a0418a8';c.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);
   // it takes the tiers one at a time, holds them all for a moment, and lets go
   const q=clamp((t-5)/3,0,1),fall=ease((t-12.4)/2.6),out=1-.55*clamp((t-15)/3,0,1);
   glow(c,610,GROUND-60-200*q*(1-fall),820*q*out,'#ff7a1f',.85);glow(c,610,GROUND-40,420*q*out,'#ffd98a',.6);
   for(let l=4;l>=0;l--){const k=ease((t-5-l*1.05)/1.5);if(!k)continue;const w=300-l*52,y=GROUND-l*88*(1-fall)+(l?fall*4:0),n=9-l,lean=fall*(l*34)*(1-fall);if(fall<1&&fall>0||k>.1){c.save();c.globalAlpha=1-fall;for(let i=0;i<=8-l;i++){const x=610-w/2+i*w/(8-l)+lean;line(c,[[x,y],[x+Math.sin(i)*fall*30,y-76*(1-fall)]],'#1a0a10',10);line(c,[[x,y],[x+Math.sin(i)*fall*30,y-76*(1-fall)]],'#ff9a3e',3)}poly(c,[[610-w/2-34+lean,y-72],[610+w/2+34+lean,y-72],[610+w/2+6+lean,y-92],[610-w/2-6+lean,y-92]],'#2a0f14');c.restore()}
    for(let i=0;i<n;i++){const x=610-w/2+w*(i+.5)/n+lean,h=(104+Math.sin(t*6+i*2+l)*24+(l===4?70:0))*k*(1-fall*.35)*out;for(const[z,o2]of[[1,'#ff5a1a'],[.62,'#ffb52e'],[.32,'#fff0a0']])poly(c,[[x-24*z,y],[x-15*z,y-h*z*.45],[x+Math.sin(t*5+i+l)*12,y-h*z],[x+15*z,y-h*z*.4],[x+24*z,y]],o2)}}
   for(let i=0;i<70;i++){const p=(t*.12+i*.137)%1;c.globalAlpha=(1-p)*q;circ(c,610+Math.sin(i*2.4+p*5)*(60+p*320),GROUND-60-p*780,2+i%3,i%4?'#ffb03e':'#fff0a0')}c.globalAlpha=1;
   o.ids.forEach((id,i)=>{const u=t-5.4-i*.62;if(u<0||u>4.4)return;const x=1130-ease(u/2)*(520+Math.sin(i*2.3)*90),y=560-Math.sin(ease(u/2)*Math.PI)*170+ease((u-1)/1.4)*70,s=.62*(1-ease((u-2)/2.2));c.save();c.translate(x,y);c.rotate(Math.sin(u*2+i)*.4);c.globalAlpha=1;if(s>.01){c.scale(s*1.5,s*1.5);rr(c,-104,-46,208,92,3,INK);rr(c,-101,-43,202,86,2,'#fffdf0');txt(c,id,0,8,Math.min(24,300/id.length),INK);c.scale(1/s/1.5,1/s/1.5)};if(u>1.8)glow(c,0,0,170*s+30,'#ff8a2a',1);c.restore()});
   for(let i=0;i<9;i++){const x=960+i*62;circ(c,x,GROUND-52-(i%3)*6,11,'#0d0616');rr(c,x-13,GROUND-42-(i%3)*6,26,60,9,'#0d0616')}
   cap(c,beatOf(t,[[.4,'Sunday night. For once, nobody says anything.'],[4.6,'You\'d written "I came alone" on the wall.'],[9.2,'Then you look at who\'s standing next to you, and cross it out.'],[14,'Dave farts.'],[15.8,'It is the best moment of the whole week.']]))}}};
function play(list,then){sceneQ=[...list];sceneEnd=then;pull=release=null;$('map').hidden=true;$('msg').classList.remove('on');$('bar').hidden=true;nextScene()}
function nextScene(){if(scene)INTERLUDES[scene.k].end?.();const n=sceneQ.shift();if(!n){scene=null;$('bar').hidden=false;const f=sceneEnd;sceneEnd=null;f?.();trans={fn(){},out:.01,t:.01,done:true};return}scene={k:n[0],t:0,...n[1]};const Q=INTERLUDES[scene.k];scene.d??=Q.d;if(Q.song!=null){Sound.world(Q.song,Q.tr,Q.mood);if(Q.lv)Sound.layers(Q.lv);if(Q.drop)Sound.drop()}}
function drawScene(c){const Q=INTERLUDES[scene.k],t=scene.t;c.setTransform(V.s*V.d,0,0,V.s*V.d,V.ox*V.d,V.oy*V.d);c.globalAlpha=1;c.save();Q.draw(c,V,t,scene);c.restore();c.textAlign='right';c.font='600 18px "Avenir Next",sans-serif';c.fillStyle='#ffffffcc';c.globalAlpha=Q.plays?0:clamp(t-.8,0,.8);c.fillText('click to skip',V.x1-24,V.y1-22);c.globalAlpha=clamp(Math.max(1-t/.5,(t-scene.d+.5)/.5),0,1);c.fillStyle='#0a0418';c.fillRect(V.x0,V.y0,V.x1-V.x0,V.y1-V.y0);c.globalAlpha=1}
const advance=n=>mode==='hunt'?huntNext():S.id==='temple'?play([['exodus']],()=>go(STAGES.findIndex(s=>s.id==='exodus'),true)):go(((n)=>{for(let k=0;k<STAGES.length&&locked(STAGES[n%STAGES.length]);k++)n++;return n})(n),true);
