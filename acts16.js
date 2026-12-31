'use strict';
/* The drop zone. A plane that shouldn't be flying goes over, and people fall out of it in their pants, or in less than that with
   something ridiculous in the way. Hit them on the way down, pop their parachute, or wait until they've landed. All of it counts.
   They're ordinary buzzkills with a role, made at the start and kept far above the sky (k.wait) until the plane has got to them.
   Everything that's going on up there lives on engine.sky, so a picture of the level can be made without disturbing a real one. */
{
const G=GROUND,PARK=-2400,OPEN=34;
const CLOTH=[['#ff3fa4','#fff'],['#ffd23e','#7a4bd0'],['#7dffea','#ff7a1f'],['#d8ff3e','#23407a'],['#ff9a2e','#fff'],['#a06bff','#ffd23e']];
const HOWL=['MY CHUTE!','That was a RENTAL!','Oh, that\'s not GOOD!','I can see my TENT!','WHO THREW THAT?','Reserve? What RESERVE?'];
const THUD=['Nailed it.','I meant to land there.','Nobody look. NOBODY LOOK.','Is there a towel? Any towel?','I would like my trousers now.','The ground is very warm.','Where\'s the desk? I want the desk.','It\'s cold up there. That\'s all I\'ll say.'];
const flying=k=>k.air&&!k.landed,busy=()=>kills.some(k=>k.wait||flying(k));
const plane_y=()=>V.y0+150;

/* ---------- Who's coming, and when ---------- */
function begin(){const lv=S.lv||0,all=kills.filter(k=>k.role==='diver'),size=lv>8?4:lv>3?3:2;
  // a different order every time, but nobody jumps with somebody who's landing on the same bale
  const deal=()=>{const L=[...all].sort(()=>Math.random()-.5),q=[L.splice(0,lv>3?2:1)];while(L.length)q.push(L.splice(0,size));return q},near=q=>Math.min(999,...q.flatMap(w=>w.flatMap((a,i)=>w.slice(i+1).map(b=>Math.abs(a.body.position.x-b.body.position.x)))));
  const q=Array.from({length:12},deal).sort((a,b)=>near(b)-near(a))[0];
  all.forEach((k,i)=>{k.wait=1;k.land=k.body.position.x;k.c=i%CLOTH.length;k.wear=(i*3+(tries+S.shots)*5)%WEAR.length;k.ph=i*1.7;k.body.collisionFilter.group=-9;Body.setPosition(k.body,{x:k.land,y:PARK})});
  engine.sky={q,all,plane:null,next:100,loose:[],drop:1.25+Math.min(lv,12)*.1,gap:Math.max(200,430-lv*22)}}
function tick(){const s=engine.sky;if(!s)return;const hurry=spent&&state==='play';
  for(const k of s.all)if(k.wait){Body.setPosition(k.body,{x:k.land,y:PARK});Body.setVelocity(k.body,{x:0,y:0});Body.setAngle(k.body,0)}
  if(s.q.length&&!s.plane&&(ticks>s.next||hurry||ticks>100&&!kills.some(k=>!k.wait))){s.plane={x:V.x0-170,load:hurry?s.q.splice(0).flat():s.q.shift()};Sound.fx('launch')}
  if(s.plane){const p=s.plane;p.x+=hurry?11:7.5;for(const k of p.load)if(k.wait&&p.x>k.land-40){k.wait=0;k.air=k.high=1;Body.setPosition(k.body,{x:p.x-10,y:plane_y()+34});Body.setVelocity(k.body,{x:2.4,y:.6})}
    if(p.x>V.x1+190){s.plane=null;s.next=ticks+s.gap}}
  // no banners while there's a plane about: it's busy enough up there
  if(s.q.length||s.plane)flyAt=Math.max(flyAt,time+4);
  for(const k of kills)if(flying(k))fall(k,s,hurry);
  // bend your knees: a couple of seconds to get their balance, unless somebody has knocked them for six
  for(const k of kills)if(k.landed&&ticks-k.landed<130&&Math.abs(k.body.angle)<.5){const b=k.body,v=vel(b);Body.setAngularVelocity(b,Body.getAngularVelocity(b)*.6-b.angle*.08);if(Math.abs(v.x)<1.2)Body.setVelocity(b,{x:v.x*.7,y:v.y})}
  for(const k of s.all)if(k.dead&&!k.left&&flying(k)&&!k.rip){k.left=1;const p=k.body.position;s.loose.push({x:p.x,y:p.y,c:k.c,a:k.body.angle,t:0})}
  for(const o of s.loose){o.t++;o.x+=1.1+wind*160;o.y-=.9;o.a+=Math.sin(o.t*.05)*.01}s.loose=s.loose.filter(o=>o.t<420);
  // out of throws, but somebody's still up there: wait until you've seen where they come down
  if(hurry&&busy())lostT=0}
function fall(k,s,hurry){const b=k.body,p=b.position,v=vel(b);k.air++;
  if(k.rip){b.torque=0;if(b.bounds.max.y>G-5||k.air-k.rip>20&&Math.abs(v.y)<.6)later.push(()=>{if(!k.dead){puff(p.x,G,9);convert(k)}});return}
  k.open=clamp((k.air-OPEN)/26,0,1);const want=k.open<.5?3.4:s.drop*(hurry?1.8:1);
  const low=clamp((G-190-p.y)/190,0,1);Body.setVelocity(b,{x:v.x+(clamp((k.land-p.x)*.012,-.7,.7)+(Math.cos(time*1.3+k.ph)*.55+wind*70)*low-v.x)*.08,y:v.y+(want-v.y)*.14});
  Body.setAngle(b,(Math.sin(time*1.3+k.ph)*.2+wind*14)*low);Body.setAngularVelocity(b,0);k.tall=125;k.high=p.y<V.y0+340;
  // straight through the parachute: that works too
  if(k.open>.6)for(const f of flyers){const q=f.body.position,a=b.angle,cx=p.x+Math.sin(a)*142,cy=p.y-Math.cos(a)*142;if(f.dead||f.landed||Math.abs(q.x-cx)>66||Math.abs(q.y-cy)>40)continue;
    k.rip=k.air;k.high=0;k.tall=30;const w=vel(f.body);Body.setVelocity(f.body,{x:w.x*.8,y:w.y*.8});burst(cx,cy,26,CLOTH[k.c],6,30);Sound.fx('smash',1,'canopy');say(p.x,p.y-70,pick(HOWL),1.8);Body.setAngularVelocity(b,.05);return}
  k.slow=v.y<want*.3&&k.open===1?(k.slow||0)+1:0;
  if(b.bounds.max.y>G-4||k.slow>6){k.landed=ticks;k.high=0;k.tall=12;puff(p.x,b.bounds.max.y,5);Body.setVelocity(b,{x:0,y:0});if(state==='play'&&Math.random()<.5)say(p.x,p.y-110,pick(THUD),2)}}

/* ---------- What they've got on, which isn't much ---------- */
const pants=(c,k,w=21)=>{poly(c,[[-w,9],[w,9],[w-1,20],[5,27],[-5,27],[-w+1,20]],INK);poly(c,[[-w+2,11],[w-2,11],[w-3,19],[4,25],[-4,25],[-w+3,19]],k)};
const WEAR=[
 c=>{rr(c,-13,3,26,27,5,INK);rr(c,-11,8,22,20,4,'#bfe88a');for(const[x,y]of[[-5,17],[1,20],[6,15]])ell(c,x,y,2.8,6.5,'#4f9a3a',x*.05);rr(c,-13,2,26,7,2,'#ffd23e');txt(c,'PICKLES',0,15,5.4,INK)},
 c=>{pants(c,'#fff');for(let i=0;i<4;i++)heart(c,-12+i*8,14+i%2*2,3,'#ff2e7e');rr(c,-19,9,38,3,1,'#ff3fa4')},
 c=>{poly(c,[[-19,30],[-16,25],[-5,-3],[5,-3],[16,25],[19,30]],INK);poly(c,[[-14,26],[-4,-1],[4,-1],[14,26]],'#ff7a1f');poly(c,[[-10,16],[-6.5,7],[6.5,7],[10,16]],'#fff');rr(c,-17,25,34,4,1,'#ff7a1f')},
 c=>{rr(c,-24,0,48,25,8,INK);rr(c,-22,2,44,21,7,'#ffc4dc');for(let i=0;i<8;i++)circ(c,-18+i*5.2,10+i%2*6,1.7,'#d4609a');for(const d of[-1,1])for(let i=0;i<3;i++)circ(c,d*(9+i*5),24,3,'#fff');rr(c,-22,1,44,4,2,'#fff')},
 c=>{ell(c,-1,17,18,12,INK);ell(c,-1,17,15.6,9.8,'#ffd23e');circ(c,9,4,10,INK);circ(c,9,4,7.8,'#ffd23e');poly(c,[[15,2],[25,6],[15,9]],INK);poly(c,[[16,4],[22,6],[16,8]],'#ff7a1f');circ(c,11,2,1.8,INK);c.strokeStyle='#d99a1e';c.lineWidth=2;c.beginPath();c.arc(-5,15,6,.2,2.6);c.stroke()},
 c=>{rr(c,-27,1,54,25,3,INK);rr(c,-25,3,50,21,2,'#fff8e0');txt(c,'SORRY',0,19,14.5,'#d4145a')},
 c=>{pants(c,'#23407a');for(const d of[-1,1])line(c,[[d*17,11],[-d*4,24]],'#fff',4);rr(c,-19,14,38,5,0,'#fff');rr(c,-3,10,6,15,0,'#fff');rr(c,-18,15.4,36,2.4,0,'#d4145a');rr(c,-1.3,10,2.6,15,0,'#d4145a')},
 c=>{pants(c,'#f0b04a');for(let i=0;i<9;i++)circ(c,-15+(i*11)%31,13+(i*5)%9,2,'#5a2f1e');rr(c,-19,9,38,3,1,'#1b0a35')},
 c=>{line(c,[[0,30],[0,-2]],INK,5);for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.72;for(const[l,w,k]of[[21,8,INK],[18.5,6,'#4fae4a']])petal(c,0,17,a,l,w,k)}line(c,[[0,29],[0,4]],'#2c6b34',2)}];
const body=(c,k)=>{const R='#ff3a2f',D='#b80f1b',limb=(P,w)=>{line(c,P,'#fff',w+9);return P};
  const A=[-1,1].map(d=>k.landed||k.wait?[[d*17,2],[d*27,12],[d*15,21]]:k.rip?[[d*17,2],[d*34,-10+Math.sin(time*30+d)*9],[d*42,-32+Math.sin(time*26)*12]]:[[d*17,2],[d*29,-14],[d*25,-44]]),kick=flying(k)?Math.sin(time*(k.rip?28:4)+k.ph)*(k.rip?9:4):0,B=[-1,1].map(d=>[[d*8,20],[d*9+d*kick*.4,30],[d*10+kick,38]]);
  for(const P of[...A,...B])limb(P,9);rr(c,-22,-7,44,37,13,'#fff');
  for(const P of B){line(c,P,INK,13);line(c,P,R,8);const[x,y]=P[2];rr(c,x-8,y-4,16,8,3,INK);rr(c,x-6,y-7,12,5,1,'#fff')}
  for(const P of A){line(c,P,INK,12);line(c,P,R,7.5);circ(c,...P[2],6,INK);circ(c,...P[2],4,R)}
  rr(c,-19,-5,38,33,11,INK);rr(c,-16.6,-3,33.2,29,9,R);ell(c,0,15,14,10,'#ff5a4c');for(const u of[-6,0,6])line(c,[[u-2,5],[u,8],[u+2,5]],D,1.6)};
const canopy=(c,cl,w,h,t,holes)=>{const[a,b]=CLOTH[cl],n=6,X=i=>-w+i*2*w/n,dome=o=>{c.beginPath();c.moveTo(-w-o,8+o*.4);c.bezierCurveTo(-w*.95-o,-h*1.25-o,w*.95+o,-h*1.25-o,w+o,8+o*.4);for(let i=n;i>0;i--)c.quadraticCurveTo((X(i)+X(i-1))/2,-6+Math.sin(t*5+i)*2,X(i-1)-(i===1?o:0),8+o*.4);c.closePath()};
  c.fillStyle='#fff';dome(6);c.fill();c.fillStyle=INK;dome(3);c.fill();c.save();dome(0);c.clip();c.fillStyle=a;c.fillRect(-w,-h*1.2,w*2,h*1.5);for(let i=0;i<n;i+=2){c.fillStyle=b;c.beginPath();c.moveTo(0,-h);c.quadraticCurveTo(X(i)*.9,-h*.7,X(i),14);c.lineTo(X(i+1),14);c.quadraticCurveTo(X(i+1)*.9,-h*.7,0,-h);c.fill()}
  c.globalAlpha=.25;ell(c,-w*.35,-h*.62,w*.3,h*.14,'#fff',-.35);c.globalAlpha=.16;ell(c,w*.6,-h*.1,w*.4,h*.8,INK);c.restore()};
const cords=(c,w,h,y)=>{for(const d of[-1,1])for(const u of[1,.45])line(c,[[d*25,y],[d*w*u,h]],'#fffdf0',1.8)};
const DIVER={w:38,h:78,tall:0,tough:6,wait:1,hi:'Is this the queue for the changing room?',say:['I signed up for a TANDEM.','I paid extra for the trousers. Where are they?','Do NOT zoom in.','I\'m a regional manager. Avert your eyes.','They said dress for the drop.','It\'s a medical pickle jar.'],
 draw(c,k,t,b,o){const s=o.open||0;
  if(o.landed){const q=clamp((ticks-o.landed)/45,0,1);c.save();c.rotate(-o.body.angle);if(q<1){c.globalAlpha=1-q*q;c.translate(q*46,-142+q*170);c.rotate(q*.7);canopy(c,o.c,66*(1-q*.2),62*(1-q*.75),t)}c.restore();
    c.save();c.globalAlpha=q;c.translate(0,39);for(const[z,f]of[[4,INK],[0,CLOTH[o.c][0]]]){c.fillStyle=f;c.beginPath();c.moveTo(14-z,1);c.quadraticCurveTo(24,-19-z,37,-9-z);c.quadraticCurveTo(50,-21-z,58,-7-z);c.quadraticCurveTo(68,-9-z,70+z,1);c.fill()}line(c,[[36,-7],[34,-1]],CLOTH[o.c][1],5);line(c,[[56,-6],[53,-1]],CLOTH[o.c][1],5);c.restore()}
  else if(o.rip){for(let i=0;i<3;i++)line(c,[[-14+i*14,-34],[-20+i*20+Math.sin(t*22+i)*8,-70],[-14+i*16+Math.sin(t*19+i*2)*15,-116-i%2*18]],INK,11),line(c,[[-14+i*14,-34],[-20+i*20+Math.sin(t*22+i)*8,-70],[-14+i*16+Math.sin(t*19+i*2)*15,-116-i%2*18]],CLOTH[o.c][i%2],7)}
  else if(o.air){const w=12+54*s,h=30+32*s;cords(c,w,-134,-44);c.save();c.translate(0,-142);canopy(c,o.c,w,h,t);c.restore()}
  body(c,o);WEAR[o.wear||0](c);
  c.save();c.beginPath();c.rect(-60,-130,120,130.5);c.clip();c.translate(0,-22);c.scale(.76,.76);target(c,k,t,b);c.restore()}};

/* ---------- The drop zone ---------- */
/* one careful owner, one careless one */
const plane=(c,x,y,t,party)=>{c.save();c.translate(x,y+Math.sin(t*2.3)*5);c.rotate(Math.sin(t*1.7)*.025);
  poly(c,[[-138,-62],[-104,-62],[-72,-14],[-128,-10]],INK);poly(c,[[-133,-57],[-107,-57],[-80,-16],[-124,-14]],'#ff3f9c');
  c.fillStyle=INK;c.beginPath();c.moveTo(-142,-18);c.quadraticCurveTo(-40,-42,60,-38);c.quadraticCurveTo(122,-34,124,-2);c.quadraticCurveTo(118,30,50,32);c.lineTo(-40,30);c.closePath();c.fill();
  c.fillStyle='#fff4dc';c.beginPath();c.moveTo(-132,-15);c.quadraticCurveTo(-40,-36,60,-33);c.quadraticCurveTo(116,-29,118,-2);c.quadraticCurveTo(112,25,50,27);c.lineTo(-38,25);c.closePath();c.fill();
  poly(c,[[-96,2],[118,6],[111,15],[-78,12]],'#ff9a2e');poly(c,[[62,-34],[88,-32],[104,-12],[62,-12]],INK);poly(c,[[66,-30],[86,-28],[97,-15],[66,-15]],'#8fe0ff');circ(c,78,-19,6,'#e0a878');rr(c,71,-23,13,4,2,INK);
  // the door. It came off in June
  rr(c,-34,-24,48,50,5,INK);rr(c,-30,-20,40,44,3,'#3a2050');burnerArm(c,t);
  txt(c,'BARELY AIRWAYS',-79,-1,8.4,'#c4205e');for(const[u,v]of[[34,-20],[46,-20]])circ(c,u,v,5,INK),circ(c,u,v,3,'#8fe0ff');rr(c,24,17,24,9,1,'#c3c8d6');line(c,[[26,19],[46,24]],INK,1.6);
  poly(c,[[-30,-42],[70,-46],[88,-38],[70,-32],[-34,-31]],INK);poly(c,[[-24,-39],[69,-42],[80,-38],[68,-35],[-26,-34]],'#7dffea');
  for(const u of[-6,64]){line(c,[[u,28],[u-4,44]],INK,6);circ(c,u-4,47,9,INK);circ(c,u-4,47,3.6,'#c3c8d6')}
  circ(c,124,-3,8,INK);circ(c,124,-3,5,'#ffd23e');c.globalAlpha=.45;ell(c,130,-3,5,42,'#fff');c.globalAlpha=1;line(c,[[130,-3-40*Math.sin(t*40)],[130,-3+40*Math.sin(t*40)]],INK,4);
  for(let i=0;i<4;i++){const q=(t*1.5+i/4)%1;c.globalAlpha=(1-q)*.5;circ(c,-140-q*90,-6-q*16,6+q*13,'#4a4058')}c.globalAlpha=1;
  if(party){line(c,[[-140,-18],[-186,-10]],'#fff',2);sign(c,-362,-32+Math.sin(t*3)*3,350,42,'PANTS ARE A LIFESTYLE','#ff3f9c','#fff',25)}c.restore()};
const burnerArm=(c,t)=>{circ(c,-12,-7,8,INK);circ(c,-12,-7,6,'#b87a50');rr(c,-20,-12,16,5,2,'#ffd23e');rr(c,-20,0,17,24,5,'#a06bff');line(c,[[-8,4],[6+Math.sin(t*9)*4,8]],'#b87a50',6)};
/* somebody else's trousers */
const trews=(c,x,y,k,t,i)=>{const w=Math.sin(t*2.6+i)*4+wind*900;poly(c,[[x-16,y-3],[x+16,y-3],[x+19+w,y+59],[x+3+w,y+59],[x,y+20],[x-3+w,y+59],[x-19+w,y+59]],INK);poly(c,[[x-13,y],[x+13,y],[x+15+w,y+56],[x+6+w,y+56],[x+1,y+13],[x-1,y+13],[x-6+w,y+56],[x-15+w,y+56]],k);rr(c,x-13,y,26,4,0,'#0004');for(const d of[-9,9])rr(c,x+d-2,y-8,4,11,1,'#ffe08a')};
const sock=(c,x,y,s,t)=>{c.save();c.translate(x,y);c.scale(s,s);const droop=.34-Math.min(.3,Math.abs(wind)*50),dir=wind<-.0008?-1:1;c.scale(dir,1);c.rotate(droop+Math.sin(t*3)*.05);const L=5;for(let i=0;i<L;i++){const y0=Math.sin(t*5-i*.9)*i*1.6,y1=Math.sin(t*5-(i+1)*.9)*(i+1)*1.6,a=27-i*3,b=24-i*3;poly(c,[[i*30-1,y0-a-3],[i*30+32,y1-b-3],[i*30+32,y1+b+3],[i*30-1,y0+a+3]],INK);poly(c,[[i*30,y0-a],[i*30+31,y1-b],[i*30+31,y1+b],[i*30,y0+a]],i%2?'#fff':'#ff5a1f')}ell(c,0,0,8,28,INK);ell(c,1,0,4.6,23,'#7a2a10');c.restore()};
VENUE_ART.skydive={still(c,v){sky(c,v,[[0,'#2f8fd6'],[.55,'#8fd0ea'],[.85,'#ffe6bd'],[1,'#ffcf96']]);circ(c,1420,170,54,'#fff6cf');hills(c,v,746,64,'#c79a8a',611,250);hills(c,v,778,34,'#b5836f',612,200);playa(c,v,'#e8cda4','#b08a68');
  // the control tower, such as it is
  for(const[a,b]of[[448,470],[594,572]])line(c,[[a,G],[b,520]],INK,15),line(c,[[a,G],[b,520]],'#c98a52',9);for(let i=0;i<3;i++){const y=G-26-i*84,q=(G-y)*.078;line(c,[[450+q,y],[592-q,y-70]],INK,9);line(c,[[592-q,y],[450+q,y-70]],INK,9);line(c,[[450+q,y],[592-q,y-70]],'#a86a3b',5);line(c,[[592-q,y],[450+q,y-70]],'#a86a3b',5)}
  rr(c,436,510,170,18,3,INK);rr(c,439,513,164,12,2,'#c98a52');for(const x of[446,596])line(c,[[x,512],[x,404]],INK,9);poly(c,[[424,408],[520,366],[618,408]],INK);poly(c,[[436,404],[520,371],[606,404]],'#ff3f9c');for(let i=0;i<4;i++)poly(c,[[454+i*38,404],[472+i*38,404],[520,371]],'#ffd23e');
  sign(c,521,536,150,28,'AIR TRAFFIC, OUT OF CONTROL','#23407a','#fff',9);
  // where to land. Somebody did
  line(c,[[646,G],[700,640]],INK,13);line(c,[[792,G],[738,640]],INK,13);for(const[r,k]of[[106,INK],[101,'#fff'],[82,'#ff2a4f'],[60,'#fff'],[38,'#ff2a4f']])circ(c,719,644,r,k);
  const H='#5b2a3f';c.save();c.translate(728,646);c.rotate(.22);circ(c,0,-40,17,H);rr(c,-19,-26,38,46,9,H);for(const d of[-1,1]){line(c,[[d*14,-18],[d*40,-40],[d*36,-64]],H,13);line(c,[[d*9,14],[d*24,52]],H,15)}for(const[a,b,x,y]of[[-24,-2,-44,8],[22,8,42,22],[4,-60,12,-80]])line(c,[[a,b],[(a+x)/2+4,(b+y)/2-5],[x,y]],INK,3);c.restore();
  sign(c,676,762,124,26,'X MARKS THE BOTTOM','#fff8e0','#c4205e',9.8)},
 live(c,v,t,b,hot,party){const s=v===V?engine.sky:null;
  // a photograph has to have somebody in it
  if(v!==V)kills.forEach((k,i)=>{if(k.role==='diver'){k.wait=0;k.air=99;k.open=1;Body.setPosition(k.body,{x:890+i*137,y:300+(i*3%5)*92});Body.setAngle(k.body,Math.sin(i*2)*.18)}});
  for(let i=0;i<5;i++)cloud(c,v.x0+((i*390+t*9)%(v.x1-v.x0+260))-160,170+i%3*84,1+i%2*.4,'#ffffffc8');
  line(c,[[606,470],[606,300]],INK,11);line(c,[[606,470],[606,300]],'#fff',6);sock(c,608,318,.92,t);
  // everybody hangs their trousers up first. It's a civilised drop zone
  line(c,[[612,520],[735,508],[866,524]],'#fff8e0',3);line(c,[[868,G],[868,508]],INK,11);line(c,[[868,G],[868,508]],'#c98a52',6);[['#5b8def',640,517],['#c4527e',686,513],['#4e5f8a',782,514],['#d8ff3e',832,520]].forEach(([k,x,y],i)=>trews(c,x,y,k,t,i));
  adultAt(c,500,511,.86,{skin:SK[1],hair:HR[0],beard:9,top:'#ffd23e',legs:'#7a4bd0',lx:Math.sin(t)*2,arms:[[[-13,-82],[-30,-96],[-34,-122+Math.sin(t*6)*8]],[[13,-82],[24,-92],[17,-104]]]});c.save();c.translate(516,411);poly(c,[[0,4],[34,-11],[34,21]],INK);poly(c,[[4,5],[30,-6],[30,16]],'#ff5a3e');c.restore();burner(c,562,511,.8,3,t,b*.5);
  sign(c,566,206,356,58,'DROP ZONE','#ffd23e','#c4205e',44);sign(c,566,270,326,28,'CLOTHES ARE EXCESS BAGGAGE','#c4205e','#fff',17);
  if(s){for(const o of s.loose){c.save();c.globalAlpha=clamp((420-o.t)/90,0,1);c.translate(o.x,o.y);c.rotate(o.a);cords(c,60,-134,-62);c.translate(0,-142);canopy(c,o.c,66,62,t);c.restore()}if(s.plane&&!party)plane(c,s.plane.x,plane_y(),t)}else if(!party)plane(c,1240,150,t);
  if(party){const w=v.x1-v.x0+900;plane(c,v.x0-100+(partyT*210)%w,v.y0+235,t,1);for(let i=0;i<9;i++){const u=(t*.075+i/9)%1,x=v.x0+80+((i*367)%1500);c.save();c.translate(x+Math.sin(t+i)*26,v.y0-60+u*(G-v.y0));c.rotate(Math.sin(t*1.3+i)*.16);c.scale(.62,.62);cords(c,60,-134,-62);c.save();c.translate(0,-142);canopy(c,i%6,66,62,t);c.restore();c.translate(0,-42);c.scale(1.9,1.9);bit(c,['briefs','duck','pickle'][i%3],14);c.restore()}}
  else bub(c,cyc(t,4.4,['Left a bit! LEFT! ...Your other left!','Cleared to land. Not cleared for that.','Trousers down, wheels up!','That\'s a big chute for a small man.','Who packed these? KEVIN packed these?','Wind: some. Pants: none.','Bend your knees! And cover up!','They\'re not lost. They\'re descending.']),462,344,15)}};
TOUCH.skydive=(c,v,t)=>critter(c,'dog',842,G+4,.95,t);
PIECES.dropbar=(c,b,w,h,x,y,t)=>{rr(c,x,y,w,h,5,INK);rr(c,x+3,y+3,w-6,h-6,3,'#7a4bd0');for(let i=0;i<w/20-1;i++)rr(c,x+6+i*20,y+15,10,h-22,1,'#6438b8');rr(c,x-6,y,w+12,13,4,INK);rr(c,x-3,y+3,w+6,7,2,'#ffb03e');sign(c,0,y+24,w-26,24,'LANDING FEE: 1 SHOT','#fff8e0','#c4205e',12.5)};
DRAW.windsock=(c,t)=>{line(c,[[0,0],[0,-196]],INK,11);line(c,[[0,-2],[0,-194]],'#fff',6);for(const d of[-1,1])line(c,[[0,-30],[d*30,0]],INK,7);sock(c,2,-172,.86,t)};
LOOT.skydive={z:'B',d:'windsock',n:'A windsock',why:'Now you know which way the smell\'s coming from.'};
STAGES.push({name:'Drop Zone (Trousers Optional)',art:'skydive',id:'skydive',song:0,tr:0,g:1,nocar:1,sky:9,noflip:1,dim:'#ffffff0c',crowd:'#7a4a3a',hat:'sun',line:[0,1,3,0,4,16,1],begin,tick,
 build(a){ODDBODS.diver??=DIVER;
  [[0,900],[4,1178],[2,1302],[7,1446],[1,985]].forEach(([k,x])=>a.k(k,x,G-PARK,'diver'));
  a.b('hay',985,0,84,50);a.b('crate',985,50,48,48);
  a.mov('dropbar',1180,0,180,70);a.b('keg',1114,70,46,46);a.b('cooler',1245,70,50,38);
  const y=fr(a,'wood',[1350,1460],0,92);a.b('suitcase',1405,0,66,42);a.b('hay',1380,y,60,42);a.b('speaker',1446,y,48,52)},
 // later on: more of them, and it gets blowy
 more(a,lv){if(lv>2)S.wind=true;const n=1+(lv>4)+(lv>7)+(lv>10);[[3,1380],[5,1055],[0,1508],[2,840]].slice(0,n).forEach(([k,x])=>a.k(k,x,G-PARK,'diver'))}});
LINES.signs.push('LOST: TROUSERS, 10,000FT','GRAVITY IS A CAMP TOO');LINES.sky.push('THE PLANE IS FINE. THE PILOT IS KEVIN');
jokes('skydive',`
launch|Going up! Mind the bottoms!
launch|I packed a parachute! I packed it in a TENT!
launch|Clear the drop zone!
launch|Up there? With THEM? Dressed like THAT?
grump|This is a rash guard. The rash is winning.
grump|I was told there'd be a jumpsuit.
grump|The draught up here is unregulated.
grump|I've come down in the world. In my pants.
grump|My trousers took a different flight.
grump|I ticked "no" on the nudity form. TWICE.
grump|That dog has seen everything.
grump|I have a safety concern and it's chafing.
won|I'm a BIRD! I'm a big pink BIRD!
won|Forget the trousers! Burn the trousers!
won|Again! Again! Push me out AGAIN!
won|I've never felt such a breeze!
party|I've got windburn where there's never been wind.
party|Whose pickle jar is this? Don't tell me.
party|I landed on a man called Clive. We're moving in.
party|Terminal velocity, darling. Terminal everything.
party|I can see my house from here! It's a tent!
signs|PULL THE CORD. NOT THAT CORD
signs|BLUE SKIES, RED CHEEKS
signs|IF YOU CAN READ THIS, COVER UP
signs|NO FLASH PHOTOGRAPHY. ENOUGH FLASHING
sky|NAKED JUMPS HALF PRICE. WE KEEP THE CLOTHES
sky|MAN OVERBOARD. AND ANOTHER
arrive|Look up. Not for too long.
arrive|Hit them in the air. Hit them on the ground. Pop the parachute.
arrive|They jumped out in their pants. On purpose. Before lunch.
win|HAPPY LANDINGS
win|EVERYBODY DOWN, NOBODY DRESSED
lose|THEY LANDED. THEY WANT THEIR TROUSERS
lose|MISSED THEM BY A BUM CHEEK
`);
}
