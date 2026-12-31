'use strict';
/* Nowhere is the same twice. The first visit is the camp as its owners built it. After that they've had to rebuild it:
   a different arrangement, made from that camp's own bits, worked out from how many times you have saved the place. */
const WINS=(()=>{let w=store.get('stf-wins',null);if(!w){w={};for(const id of store.get('stf-won',[]))w[id]=1}return w})();
const TWISTS={
 white:{n:'WHITEOUT',p:'You can barely see them. Aim at the moaning.'},
 shh:{n:'SHHH',p:'There\'s a man asleep in there. Wake him and it\'s over.'},
 joy:{n:'MOVING TARGET',p:'They\'re on an art car and it isn\'t stopping.'},
 float:{n:'LOW GRAVITY',p:'Somebody took something and now everything floats.'}};
const NOTWIST=new Set(['void','moon','cheese','cloud','sea','dust','white','book','office','temple','exodus','skydive']);
const POSTS=new Set(['wood','charred','truss','ice','glass','column','gilt','concrete','candy','plank','book','bamboo']),FLAT=new Set('b k hang float sub shroom net screen gate button rv lift mov on jet fan seesaw ufo bumper'.split(' '));
const BOOMY=[['speaker',56,60],['keg',46,46],['crate',48,48],['boomer',46,46],['disco',56,56],['potty',58,98]],notes=new Map();
function study(s){let n=notes.get(s.id);if(n)return n;const calls=[];s.build(new Proxy({},{get:(_,k)=>(...a)=>{calls.push([k,a])}}));const B=calls.filter(q=>q[0]==='b').map(q=>q[1]),count=B.reduce((m,q)=>(m[q[0]]=(m[q[0]]||0)+1,m),{});
  const P=Object.keys(count).filter(k=>POSTS.has(k)).sort((a,b)=>count[b]-count[a]),C=B.filter(([k,,,w,h])=>!POSTS.has(k)&&!ROUND_[k]&&w>=36&&w<=92&&h>=30&&h<=104&&!['tent','tri','cone','tutu','swan','coupe','mask','heartbus'].includes(k)).map(q=>[q[0],q[3],q[4]]);
  n={calls,K:calls.filter(q=>q[0]==='k').length||4,kinds:calls.filter(q=>q[0]==='k').map(q=>q[1][0]),post:P.filter(k=>k!=='concrete')[0]||'wood',beam:P[1]&&P[1]!=='concrete'?P[1]:P[0]&&P[0]!=='concrete'?P[0]:'truss',C,keep:calls.filter(q=>['fan','well','portal'].includes(q[0])),flat:calls.every(q=>FLAT.has(q[0]))};
  if(calls.some(q=>q[0]==='wheel'))n.K=4;notes.set(s.id,n);return n}
const ROUND_={pellet:1,tire:1,bead:1,vinyl:1,gong:1,mat:1,disco:1,keg:1,roll:1};
/* each of these stacks things in one particular way and hands back the good places to stand, best first */
const PLANS={
 towers(g){const S=[];for(const[x,n]of[[945,2],[1330,3]]){let y=0;for(let i=0;i<n;i++){S.push([x,y,i]);y=fr(g.a,g.P,[x-46,x+46],y,86,g.Q)}S.push([x,y,9])}g.chunk(1085,0);g.boom(1190,0);S.push([1085,g.top,5],[1450,0,1]);return S},
 pyramid(g){const S=[],a=g.a;let y=fr(a,g.P,[930,1040,1150,1260,1370],0,88,g.Q);for(const x of[985,1095,1205,1315])S.push([x,0]);let z=fr(a,g.P,[985,1095,1205,1315],y,84,g.Q);for(const x of[1040,1260])S.push([x,y]);g.boom(1150,y);const w=fr(a,g.P,[1105,1195],z,80,g.Q);S.push([1150,z],[1150,w],[1030,z]);return[S[6],S[0],S[5],S[2],S[4],S[7],S[3],S[1],S[8]]},
 street(g){const S=[],X=[925,1065,1205,1345,1470];X.forEach((x,i)=>{if(i===4){g.chunk(x,0);S.push([x,g.top]);return}const y=fr(g.a,g.P,[x-44,x+44],0,84+(i%2)*30,g.Q);if(i%2){g.boom(x,0);S.push([x,y])}else{S.push([x,0]);if(i)g.boom(x,y);else g.chunk(x,y)}});S.push([995,0],[1275,0]);return S},
 stairs(g){const S=[],up=g.r()<.5;for(let i=0;i<4;i++){const x=940+i*118,k=up?i:3-i;let y=fr(g.a,g.P,[x-36,x+36],0,58+k*44,g.Q,18);if(k>1&&i%2)g.boom(x,0);S.push([x,y])}g.chunk(1440,0);S.push([1440,g.top],[999,0],[1235,0]);return[S[3],S[0],S[4],S[2],S[1],S[5],S[6]]},
 chandeliers(g){const S=[];g.a.b(g.P,890,0,34,96);g.a.b(g.P,890,96,34,70);[965,1105,1245,1385].forEach((x,i)=>{S.push([x,0]);g.a.hang(['disco','speaker','keg','disco'][i],x,210+i%2*40,190,58,58)});const y=fr(g.a,g.P,[1035,1175,1315],0,110,g.Q);S.push([1105,y],[1245,y],[1460,0]);return[S[0],S[4],S[2],S[3],S[5],S[1],S[6]]},
 clouds(g){const S=[],a=g.a;for(const[x,y]of[[950,190],[1180,300],[1410,190]]){a.float(x,y,150);S.push([x-30,y+20]);S.push([x+36,y+20])}const y=fr(a,g.P,[1125,1235],0,100,g.Q);S.push([1180,0]);g.boom(1180,y);g.chunk(950,0);g.chunk(1410,0);return[S[0],S[3],S[6],S[4],S[1],S[5],S[2]]},
 fort(g){const S=[],a=g.a;for(const y of[0,92])a.b(g.P,905,y,34,92);a.b(g.Q,905,184,74,16);const y=fr(a,g.P,[1010,1120,1230],0,96,g.Q);S.push([1065,0],[1175,y],[1065,y]);g.boom(1175,0);const z=fr(a,g.P,[1340,1440],0,120,g.Q),w=fr(a,g.P,[1345,1435],z,84,g.Q);S.push([1390,w],[1390,0],[1390,z],[905,200]);return[S[0],S[3],S[1],S[5],S[2],S[4],S[6]]},
 swing(g){const S=[],a=g.a;a.lift(1165,216,180,95);S.push([1130,236],[1200,236]);for(const x of[930,1400]){const y=fr(a,g.P,[x-44,x+44],0,90,g.Q);S.push([x,0]);if(x<1000){g.chunk(x,y)}else S.push([x,y])}g.boom(1165,0);S.push([1090,0],[1240,0]);return[S[0],S[2],S[4],S[1],S[3],S[5],S[6]]},
 joyride(g){const S=[],a=g.a;a.rv(1190,210,92,125,.62);S.push([1140,92],[1240,92]);a.float(1190,300,170);S.push([1155,320],[1230,320]);const y=fr(a,g.P,[884,950],0,84,g.Q,18);S.push([917,y]);g.chunk(1475,0);S.push([1475,g.top]);return[S[0],S[1],S[2],S[4],S[5],S[3]]}};
const hashOf=s=>[...s].reduce((h,q)=>(h*31+q.charCodeAt(0))%99991,7);
function rebuild(s,n,plan){const N=study(s),r=rng(hashOf(s.id)+n*173);const names=Object.keys(PLANS).filter(k=>k!=='joyride');plan??=names[(hashOf(s.id)+n*5)%names.length];
  return{plan,build(a){const g={a,r,P:N.post,Q:N.beam,top:0,chunk(x,y){const[k,w,h]=N.C.length?N.C[Math.floor(r()*N.C.length)]:['crate',52,52],W=Math.max(46,w);a.b(k,x,y,W,h);this.top=y+h},boom(x,y){const[k,w,h]=BOOMY[Math.floor(r()*(y?5:6))];a.b(k,x,y,w,h)}};
    for(const[k,q]of N.keep)a[k](...q);const spots=PLANS[plan](g);for(let i=0;i<Math.min(N.K,spots.length);i++)a.k(N.kinds[i%N.kinds.length]??i,spots[i][0],spots[i][1])}}}
/* the same camp the other way round, with its walls made of something else */
function flip(s,n){const N=study(s),X=N.calls.filter(q=>q[0]==='b'||q[0]==='k').map(q=>q[1][q[0]==='b'?1:1]),lo=Math.min(...X),hi=Math.max(...X),m=x=>lo+hi-x,sw={wood:'truss',truss:'wood',glass:'ice',ice:'glass'};
  const T={b:a=>[sw[a[0]]||a[0],m(a[1]),...a.slice(2)],k:a=>[a[0],m(a[1]),a[2]],hang:a=>[a[0],m(a[1]),...a.slice(2)],mov:a=>[a[0],m(a[1]),...a.slice(2)],fan:a=>[m(a[0]),a[1],a[2],a[3],-a[4],a[5]]};return{plan:'flip',build(a){for(const[k,q]of N.calls)a[k](...(T[k]?T[k](q):[m(q[0]),...q.slice(1)]))}}}
/* some parties ARE the thing you're climbing on: the wagon, the 747, the ship, the train. Those never get knocked down and
   rebuilt. They stay where they are, and what's piled on top gets sillier instead */
const STAR=new Set(['mov','ship','rv','arm','wheel']),starred=s=>study(s).calls.some(q=>STAR.has(q[0]));
function dressed(s,lv,seed){if(lv<1)return null;return{plan:'star',lv,build(a){const r=rng(seed+3),W=wallsAt(lv).filter(w=>w[1]>1&&w[2]<=20||w[0]==='ice'),post={},T=study(s).calls,odd=['fur','jelly','crate'].concat(lv>3?['safe','goat']:[]);
   for(const[k,q]of T){if(k==='b'){const[t,x,y,w,h]=q,up=POSTS.has(t)&&h>w,lid=POSTS.has(t)&&w>=96&&h<=18;let n=t;
      if(up)n=post[y]??=r()<.2+lv*.05?take(r,W)[0]:t;else if(lid&&lv>2&&r()<.4)n='steel';else if(!POSTS.has(t)&&w>=44&&w<=64&&h>=40&&h<=56&&!T.some(o=>o[0]==='k'&&Math.abs(o[1][1]-x)<w/2&&o[1][2]>y)&&r()<.15+lv*.05)n=take(r,odd);
      a.b(n,x,y,w,h);continue}
     if(k==='k'){const roof=T.some(o=>o[0]==='b'&&Math.abs(o[1][1]-q[1])<o[1][3]/2+30&&o[1][2]>q[2]+20);a.k(...q,!roof&&lv>3&&q[2]>0&&r()<.5?take(r,['pru','kev']):null);continue}
     a[k](...q)}
   s.more?.(a,lv)}}}
function variant(s){if(s.id==='man')return s;const n=WINS[s.id]||0,tw=twistOn(s.id);let v=null;if(starred(s))v=dressed(s,Math.max(wildness(s),Math.min(n,3)),hashOf(s.id)+n*173);else if(tw==='joy')v=rebuild(s,n,'joyride');else if(tw==='shh')v=rebuild(s,n+1,null);else if(n)v=n%3===2&&!s.noflip&&study(s).flat?flip(s,n):rebuild(s,n,null);if(!v&&!tw)return s;
  const o={...s,shots:s.shots,plan:v?.plan,lv:v?.lv};if(v){o.build=v.build;const e=EXTRA[v.plan]||0;o.shots=v.plan==='star'?s.shots+(wildness(s)>3)+(wildness(s)>6):Math.max(3,Math.round((v.plan==='flip'?s.shots:3+Math.min(study(s).K,6)*.55)+e))}
  if(tw==='white'){o.storm=o.blind=true;o.shots++}if(tw==='float')o.g=s.g*.5;if(tw==='shh'){const f=o.build,side=hashOf(s.id)%2;o.shots++;o.build=a=>{f(a);a.sleep(side?842:1556)}}return o}
const EXTRA={stairs:-2,chandeliers:-1,clouds:1,swing:1,pyramid:1,joyride:1};
/* Zzz */
PIECES.sleeper=(c,b,w,h,x,y,t)=>{const up=S.woke,n=up?0:Math.sin(t*1.6)*2;rr(c,x,y+20,w,h-20,7,INK);rr(c,x+3,y+23,w-6,h-26,5,'#c9d8ff');rr(c,x+5,y+9,28,18,6,'#fff');circ(c,x+20,y+8,12,INK);circ(c,x+20,y+8,10,SK[2]);if(up){for(const d of[-1,1]){circ(c,x+20+d*4,y+6,3.4,'#fff');circ(c,x+20+d*4,y+6,1.6,'#d4283c')}circ(c,x+20,y+13,3,INK)}else for(const d of[-1,1])line(c,[[x+17+d*4,y+7],[x+23+d*4-3,y+7]],INK,1.8);
  c.fillStyle='#7a4bd0';c.beginPath();c.moveTo(x+30,y+28);c.quadraticCurveTo(x+58,y-2-n,x+w-2,y+26);c.lineTo(x+w-2,y+32);c.lineTo(x+30,y+32);c.fill();if(!up)for(let i=0;i<3;i++){const q=(t*.35+i/3)%1;c.globalAlpha=1-q;txt(c,'Z',x+14-q*20,y-10-q*60,14+q*18,'#fff')}c.globalAlpha=1;sign(c,0,y-34,74,20,up?'OH NO':'SHHH','#fffdf0',INK,13)};
function wake(b){if(S.woke)return;if(state!=='play'){b.dead=false;b.hp=1e9;return}S.woke=1;b.dead=false;b.hp=1e9;say(b.body.position.x,b.body.position.y-70,pick(['WHO THE FUCK IS THAT?','I\'d JUST got off!','I have a SHIFT at SIX!','Is it Tuesday?']),3.4);if(kills.length)lose('YOU WOKE HIM','He\'s up. He\'s telling you about his dream. Party\'s over.')}
/* ---------- Things that set each other off ---------- */
const FUEL=new Set(['keg','crate','boomer','potty','magnum','aircan']);
function heatUp(o){if(FUEL.has(o.type)&&!o.fuse){o.fuse=26;burst(o.body.position.x,o.body.position.y-o.h/2,10,['#ffd23e','#ff7a1f'],4);if(!heatUp.said||time-heatUp.said>6){heatUp.said=time;say(o.body.position.x,o.body.position.y-70,pick(['That\'s warm. Should that be warm?','PROPANE!','Um. Fire. Keg. FIRE. KEG.']),1.6)}}}
function douse(x,y,rad){let n=0;for(const o of blocks)if(o.burn&&Math.hypot(o.body.position.x-x,o.body.position.y-y)<rad){o.burn=0;n++;puff(o.body.position.x,o.body.position.y,5)}for(const f of flyers)if((f.fire||f.phoenix>0)&&Math.hypot(f.body.position.x-x,f.body.position.y-y)<rad){f.fire=false;f.phoenix=0;n++}if(n){Sound.fx('squish');say(x,y-70,'TSSSSS.',1.4)}}
/* a disco ball that gets lasered passes it on */
function sparkle(o){o.lit--;o.spun=(o.spun||0)+.03;const p=o.body.position;o.rays=[];for(let i=0;i<5;i++){const a=o.spun+i*TAU/5,e={x:p.x+Math.cos(a)*230,y:Math.min(GROUND,p.y+Math.sin(a)*230)};o.rays.push(e);for(const h of Query.ray([...blocks,...kills].map(q=>q.body),p,e,4)){const q=(h.body||h.bodyA).parent.G;if(!q||q.dead||q===o)continue;if(q.t==='kill')convert(q);else if(q.max&&q.type!=='sleeper'){q.hp-=.4;if(q.hp<=0)later.push(()=>smash(q))}}}if(o.lit<=0)o.rays=null}
function rays(c){for(const o of blocks)if(o.rays){const p=o.body.position;c.save();c.globalCompositeOperation='lighter';o.rays.forEach((e,i)=>{line(c,[[p.x,p.y],[e.x,e.y]],LED[i%5]+'66',13);line(c,[[p.x,p.y],[e.x,e.y]],LED[i%5],5);line(c,[[p.x,p.y],[e.x,e.y]],'#fff',1.8)});c.restore();glow(c,p.x,p.y,90,'#fff',.8)}}
LINES.arrive.push('Lasers and disco balls. Just a thought.','Loud things make other loud things louder.','Water puts out fires. Including Ember.');

/* ---------- It gets out of hand ---------- */
/* The longer the week goes on, and the more years you come back, the more people pile things up. Early on a camp grows an extra
   floor. After that they build contraptions, out of whatever was lying about, and there's always something heavy at the top. */
const CALMER=new Set(['man','temple','first']);
const wildness=s=>CALMER.has(s.id)||s.vet?0:mode==='hunt'&&RUN?Math.min(12,Math.floor((RUN.stop+1)/3)+(LIFE.year-1)*3):Math.min(12,Math.floor(STAGES.indexOf(s)/12)+(WINS[s.id]||0)*2);
const HEAVY=[['piano',112,84],['tub',118,60],['anvil',76,50],['bigmingo',86,116],['safe',70,70]];
/* what a wall can be made of, and from which level somebody thinks it's a good idea */
const WALLS=[['ice',1,20],['flamingo',1,30],['steel',2,18],['fur',3,34],['candy',3,20],['jelly',4,34],['gnome',5,30]];
const wallsAt=lv=>WALLS.filter(w=>lv>=w[1]);
const take=(r,A)=>A[Math.floor(r()*A.length)];
/* one floor: two or three legs, a lid, and room for something in the middle */
function floorOf(g,x,w,y,h){const{a,r}=g,odd=r()<.35+g.lv*.06?take(r,g.walls):null,[T,,tw]=odd||[g.P,0,20],d=w/2-tw/2;
  const lid=r()<.25+g.lv*.03&&g.lv>2?'steel':r()<.12&&T!=='ice'?'ice':g.Q;
  for(const u of[-d,d]){if(T==='gnome'||T==='jelly'||T==='fur'){const n=Math.round(h/34);for(let i=0;i<n;i++)a.b(T,x+u,y+i*h/n,tw,h/n)}else a.b(T,x+u,y,tw,h)}
  a.b(lid,x,y+h,w+14,16);g.spots.push({x,y,room:w-tw*2-10,h});return y+h+16}
function towerOf(g,x,w,n){let y=0;for(let i=0;i<n;i++){y=floorOf(g,x,w,y,86+Math.floor(g.r()*3)*7);if(w>124&&g.r()<.5)w-=10}g.tops.push({x,y,w});return y}
const CONTRAPTIONS={
 // a block of flats. Nobody asked the council
 flats(g){const{a,r}=g,X=[925,1035,1145,1255],F=2+(g.lv>4)+(g.lv>6);let y=0,bays=3;for(let f=0;f<F;f++){const h=88,odd=r()<.6?take(r,g.walls):null,from=f&&bays<3?1:0,xs=X.slice(from,from+bays+1);xs.forEach((x,i)=>{const[T,,tw]=odd&&i%2?odd:[g.P,0,20];if(T==='gnome'||T==='jelly'||T==='fur')for(let k=0;k<2;k++)a.b(T,x,y+k*44,tw,44);else a.b(T,x,y,tw,h)});
    if(f%2||bays===1)a.b(g.lv>3?'steel':g.Q,(xs[0]+xs.at(-1))/2,y+h,xs.at(-1)-xs[0]+30,16);else for(let i=0;i<bays;i++)a.b(g.Q,(xs[i]+xs[i+1])/2,y+h,108,16);
    for(let i=0;i<bays;i++)g.spots.push({x:(xs[i]+xs[i+1])/2,y,room:66,h});y+=h+16;if(f===0&&F>2||f===1)bays=Math.max(1,bays-1)}
   g.tops.push({x:(X[1]+X[1+bays])/2,y,w:100});towerOf(g,1410,110,1+(g.lv>5))},
 // two towers, and somebody has put a bridge between them
 twins(g){const{a,r}=g,n=2+(g.lv>5),h=92;for(const x of[950,1390]){let y=0;for(let i=0;i<n;i++){const odd=r()<.5?take(r,g.walls):null,[T,,tw]=odd||[g.P,0,20];for(const d of[-1,1])if(T==='gnome'||T==='jelly'||T==='fur')for(let k=0;k<2;k++)a.b(T,x+d*(58-tw/2),y+k*h/2,tw,h/2);else a.b(T,x+d*(58-tw/2),y,tw,h);a.b(g.Q,x,y+h,130,16);g.spots.push({x,y,room:46+(20-tw)*2,h});y+=h+16}}
   const Y=n*(h+16);a.b('steel',1170,Y,560,16);g.spots.push({x:1100,y:Y+16,room:80,h:200},{x:1240,y:Y+16,room:80,h:200});g.tops.push({x:950,y:Y+16,w:80},{x:1390,y:Y+16,w:80});g.dangle.push([1170,Y+16]);g.heap(1170,0)},
 // one very tall one, with side aisles
 cathedral(g){const n=2+(g.lv>3)+(g.lv>6);const y=towerOf(g,1190,150,n);towerOf(g,985,112,1+(g.lv>4));towerOf(g,1395,112,1+(g.lv>5));if(y<330)g.dangle.push([1190,y])},
 // trays, balanced. For now
 waiter(g){const{a,r}=g;for(const[x,s]of[[1020,0],[1350,1]]){const B=take(r,['fur','fur','crate','hay']),n=2+(s&&g.lv>4),k=take(r,[['flamingo',30,70],['candy',26,56],['ice',30,60],['gnome',30,44]]);for(let i=0;i<n;i++)a.b(B,x,i*54,96,54);let y=n*54;a.b('steel',x,y,270,16);y+=16;for(const d of[-1,1])a.b(k[0],x+d*108,y,k[1],k[2]);
     if(g.lv>3){g.spots.push({x,y,room:120,h:88});for(const d of[-1,1])a.b(g.P,x+d*66,y,18,90);a.b(g.Q,x,y+90,164,16);y+=106}g.tops.push({x,y,w:120});if(s||g.lv<5)g.spots.push({x:x-100,y:0,room:60,h:100})}g.spots.push({x:1185,y:0,room:80,h:300})},
 // you know exactly what to do
 dominoes(g){const{a,r}=g,T=take(r,['book','plank','ice','candy']);for(let i=0;i<5;i++)a.b(T,894+i*66,0,18,112+i*8);g.spots.push({x:927,y:0,room:44,h:300},{x:1059,y:0,room:44,h:300});const y=towerOf(g,1300,136,2+(g.lv>4)+(g.lv>6));if(g.lv>4&&y<330)g.dangle.push([1300,y]);towerOf(g,1450,96,1)},
 // everybody takes a turn
 jenga(g){const{a,r}=g,n=Math.min(7,3+Math.floor(g.lv/2)),M=['ice','fur','jelly','candy','steel','crate','hay','cheddar'];let y=0;for(let i=0;i<n;i++){const T=take(r,M),U=take(r,M);for(const d of[-1,0,1])a.b(d?T:U,1190+d*62,y,54,40);y+=40;a.b(i%2?g.Q:'steel',1190,y,200,16);y+=16}g.tops.push({x:1190,y,w:60});g.spots.push({x:1112,y,room:40,h:200},{x:1268,y,room:40,h:200});towerOf(g,975,116,1+(g.lv>4));towerOf(g,1405,116,1+(g.lv>3))},
 // the pharaohs had fewer flamingos
 ziggurat(g){const{a,r}=g,R=g.lv>4?4:3,s=58,M=[...new Set(['crate','fur','ice','jelly','hay','cooler',g.P==='wood'?'cheddar':'candy'])];for(let i=0;i<R;i++){const n=(R-i)*2-1;for(let k=0;k<n;k++){const T=take(r,M);a.b(T,1190+(k-(n-1)/2)*(s+2),i*s,s,s)}if(i<R-1)for(const d of[-1,1])g.spots.push({x:1190+d*(n-1)/2*(s+2),y:(i+1)*s,room:50,h:200})}g.tops.push({x:1190,y:R*s,w:58});g.spots.push({x:935-(R>3?20:0),y:0,room:60,h:200},{x:1470,y:0,room:60,h:200})}};
/* never the same sort of pile twice in a row, or three times in four. Trying again gets you the same one back */
function freshPlan(s,names,u){if(mode!=='hunt'||!RUN||RUN.phase!=='play'||RUN.cur?.id!==s.id)return names[Math.floor(u*names.length)];const key=s.id+RUN.stop,had=RUN.piles??=[];let q=had.find(q=>q[0]===key);
  if(!q){const L=names.filter(n=>!had.slice(-3).some(q=>q[1]===n));q=[key,L[Math.floor(u*L.length)]];had.push(q);if(had.length>4)had.shift()}return q[1]}
/* and something out in front that changes how you have to throw */
const TRICKY={
 // a lookout, going up and down in the world. Mostly sideways
 lookout(g){g.a.lift(792,150,104,30);g.a.k(g.kind(),792,170)},
 // one got away
 balloon(g){g.a.float(792,250,112);g.a.k(g.kind(),792,270,g.lv>5?'pru':null)},
 // over it, or round it. Not through it
 wall(g){g.a.b('concrete',800,0,46,120);g.a.b(g.lv>5?'steel':'ice',800,120,40,g.lv>8?96:64)},
 // give it back
 bouncer(g){g.a.bumper(800,150,78);if(g.lv>7)g.a.bumper(800,330,70)},
 // somebody's left the air conditioning on
 draught(g){g.a.fan(740,0,150,520,g.r()<.5?-.03:0,-.075)}};
function tricky(g){if(g.lv<3||g.r()>.45+g.lv*.04)return null;const k=take(g.r,Object.keys(TRICKY));TRICKY[k](g);return k}
function contraption(s,lv,seed){const N=study(s),r=rng(seed*7919);for(let i=0;i<3;i++)r();const names=Object.keys(CONTRAPTIONS),plan=freshPlan(s,names,r()),K=Math.min(9,N.K+(lv>3)+(lv>6)+(lv>9));
  const o={plan,K,build(a){const r=rng(seed+7),g={a,r,lv,P:N.post,Q:N.beam==='glass'||N.beam==='ice'||N.beam==='book'?'wood':N.beam,walls:wallsAt(lv),spots:[],tops:[],dangle:[],heap(x,y){const[k,w,h]=this.thing();a.b(k,x-50,y,w,h);const[q,u,v]=this.thing();a.b(q,x+50,y,u,v)},
      thing(max=80){const L=[...N.C,...BOOMY.slice(0,5),['fur',58,46],['jelly',50,46],['tub',92,50],['goat',62,54],['flamingo',34,72]].filter(q=>q[2]<=max&&q[1]<=94);return take(r,L)}};
    CONTRAPTIONS[plan](g);
    // who lives where
    const S=g.spots.map(p=>({...p,o:r()})).sort((p,q)=>p.o-q.o),T=g.tops.sort((p,q)=>q.y-p.y);let k=0;const kind=()=>N.kinds[k%N.kinds.length]??k,who=(p,role)=>{a.k(kind(),p.x,p.y,role);k++};
    T.forEach((p,i)=>{if(i===0&&lv>2&&!g.dangle.length&&r()<.6){const[h,w,z]=take(r,HEAVY);if(w<=p.w+40)return a.b(h,p.x,p.y,w,z)}if(k<K-2){const role=lv>3&&r()<.6?take(r,p.w>=100?['kev','pru']:['pru']):null;return who(p,role)}const[q,w,h]=g.thing();a.b(q,p.x,p.y,w,h)});
    for(const p of S){if(k<K&&p.room>=40){who(p,p.y===0&&p.h>=200&&p.room>=80&&lv>3&&r()<.6?'zorb':null);continue}const[q,w,h]=g.thing(p.h-6);if(w<=p.room&&r()<.75)a.b(q,p.x,p.y,w,h)}
    g.kind=()=>N.kinds[k++%N.kinds.length]??k;g.r=rng(seed+31);o.tricky=tricky(g);
    for(const[x,y]of g.dangle){const[h,w,z]=take(r,HEAVY),bottom=y+100,len=Math.max(40,GROUND-70-bottom-z);a.hang(h,x,GROUND-bottom-z-Math.min(len,170),Math.min(len,170),w,z)}}};return o}
/* the camp as built, plus a floor nobody signed off */
const FIXEDISH=new Set(['b','k','sub','shroom','fan','button','gate','net','jet','bumper','portal','well']),ROOMY=new Set(['float','hang','lift','ufo','mov','belt','screen','rv','ship','arm','gear']);
function loftOf(s,lv,seed){const N=study(s);if(N.calls.some(([k])=>!FIXEDISH.has(k)&&!ROOMY.has(k)))return null;
  const r=rng(seed),B=N.calls.filter(q=>q[0]==='b').map(([,[k,x,y,w,h]])=>({k,x,y,w,h})),M=N.calls.filter(q=>q[0]==='k').map(([,[,x,y]])=>({x,y,w:38,h:66})),no=N.calls.filter(q=>ROOMY.has(q[0])||q[0]==='jet'||q[0]==='portal').flatMap(([k,q])=>k==='portal'?[[q[0],120],[q[2],120]]:[[k==='hang'||k==='mov'||k==='screen'?q[1]??q[0]:q[0],260]]),add=[],P=N.post,Q=N.beam==='glass'||N.beam==='ice'||N.beam==='book'?'wood':N.beam;
  let K=N.K,up=0;const want=Math.min(4,1+Math.floor(lv/2));
  for(let i=0;i<want;i++){const C=[];for(const b of B){if(b.w<96||b.h>26||b.y<50||b.y>330)continue;const t=b.y+b.h;if(no.some(([x,w])=>Math.abs(x-b.x)<w/2+b.w/2))continue;const over=[...B,...M].filter(o=>o!==b&&Math.abs(o.x-b.x)<(o.w+b.w)/2&&o.y+o.h>t+2);if(over.some(o=>o.y<t-2||o.y>t+2||o.h>92||Math.abs(o.x-b.x)+o.w/2>b.w/2-26))continue;C.push({b,t,h:Math.max(80,...over.map(o=>o.h+10))})}
    if(!C.length)break;const{b,t,h}=take(r,C),w=take(r,wallsAt(lv).filter(w=>w[2]<=20||w[0]==='flamingo'&&b.w>130).concat([[P,0,18]])),tw=Math.min(w[2],b.w>130?30:18),d=b.w/2-tw/2-3;for(const u of[-d,d]){const p={k:w[0],x:b.x+u,y:t,w:tw,h};B.push(p);add.push(p)}const lid={k:lv>2&&r()<.4?'steel':Q,x:b.x,y:t+h,w:b.w,h:16};B.push(lid);add.push(lid);up++;
    b.done=lid}
  if(!up)return null;
  const tops=add.filter(p=>p.h===16&&!add.some(o=>o!==p&&o.y===p.y+16&&Math.abs(o.x-p.x)<p.w/2)),extra=[];tops.forEach((p,i)=>{if(!i&&K<7)extra.push(['k',i+3,p.x,p.y+16,lv>3&&r()<.5?take(r,['pru','zorb']):null]),K++;else{const L=HEAVY.filter(h=>h[1]<=p.w+20),[k,w,h]=lv>1&&L.length?take(r,L):['crate',50,50];extra.push(['b',k,p.x,p.y+16,w,h])}});
  return{plan:'loft',up,K,build(a){for(const[k,q]of N.calls)a[k](...q);for(const p of add)a.b(p.k,p.x,p.y,p.w,p.h);for(const[k,...q]of extra)a[k](...q)}}}
function wilder(s){const lv=wildness(s),tw=twistOn(s.id),n=WINS[s.id]||0;if(lv<1||tw==='joy'||starred(s))return variant(s);
  const seed=hashOf(s.id)+n*173+(mode==='hunt'?LIFE.year*911+(RUN?.stop||0)*37:0)+(tw==='shh'?5:0),plain=study(s).calls.every(q=>q[0]==='b'||q[0]==='k');
  // the first time you see a place it's mostly how its owners built it, unless it's late in the week and they've stopped listening
  const wild=lv>=3&&(plain||n)||lv>=4||lv>1&&hashOf(s.id)%(5-lv)===0;let v=wild||n?null:loftOf(s,lv,seed);if(!v&&(wild||n||plain&&lv>=2))v=contraption(s,Math.max(lv,2),seed);if(!v)return variant(s);
  const o={...s,plan:v.plan,lv,build:v.build};o.shots=v.plan==='loft'?s.shots+Math.ceil(v.up/2):Math.max(4,Math.round(4.7+v.K*.5-lv*.1)+({jenga:1,ziggurat:-1}[v.plan]||0));
  if(tw==='white'){o.storm=o.blind=true;o.shots++}if(tw==='float')o.g=s.g*.5;if(tw==='shh'){const f=o.build,side=hashOf(s.id)%2;o.shots++;o.build=a=>{f(a);a.sleep(side?842:1556)}}return o}

/* ---------- What they're building with now ---------- */
Object.assign(PIECES,{
 steel(c,b,w,h,x,y){rr(c,x,y,w,h,2,INK);const g=w>h;rr(c,x+2,y+2,w-4,h-4,1,'#6f8296');if(g){rr(c,x+2,y+2,w-4,4,1,'#b9c8d6');rr(c,x+2,-y-6,w-4,4,1,'#4c5b6c')}else{rr(c,x+2,y+2,4,h-4,1,'#b9c8d6');rr(c,-x-6,y+2,4,h-4,1,'#4c5b6c')}const L=g?w:h,n=Math.max(2,L/30|0);for(let i=0;i<n;i++){const q=(i+.5)/n*L-L/2;circ(c,g?q:0,g?0:q,2.2,'#e6eef5')}},
 fur(c,b,w,h,x,y,t){const k=['#8a5a3a','#ff6fb8','#f3ead8','#5a4a8a','#d98a3a'][b.c],n=Math.max(4,w/9|0),m=Math.max(3,h/9|0),s=i=>Math.sin(t*1.5+i*1.7)*1.5;for(const[z,q]of[[4,INK],[1.5,k]]){for(let i=0;i<=n;i++)for(const e of[-1,1])circ(c,(x+4)+(w-8)*i/n+s(i),e*(h/2-4),4+z,q);for(let i=0;i<=m;i++)for(const e of[-1,1])circ(c,e*(w/2-4),(y+4)+(h-8)*i/m+s(i+4),4+z,q);rr(c,x+3-z/2,y+3-z/2,w-6+z,h-6+z,6,q)}
  for(let i=0;i<w*h/190;i++){const u=x+7+(i*23+b.n*11)%Math.max(4,w-14),v=y+7+(i*17+b.n*7)%Math.max(4,h-14);line(c,[[u,v],[u+2+s(i),v+6]],i%2?shade(k,.35):shade(k,-.25),2)}if(b.n%4===0&&w>40)for(const d of[-1,1]){circ(c,d*8,-2,5,'#fff');circ(c,d*8+Math.sin(t)*1.6,-2,2.4,INK)}},
 flamingo(c,b,w,h,x,y,t){const s=h/72,k='#ff6fb0',q=Math.sin(t*2+b.n)*1.5;for(const d of[-1,1])line(c,[[d*5*s,-y-1],[d*4*s,-y-30*s]],INK,5),line(c,[[d*5*s,-y-1],[d*4*s,-y-30*s]],'#c3c8d6',2.4);const N=[[7*s,-y-40*s],[13*s,-y-52*s],[5*s,-y-59*s],[8*s,y+6*s]];line(c,N,INK,10*s);ell(c,0,-y-37*s,15.5*s,12*s,INK);ell(c,0,-y-37*s,13.5*s,10*s,k);line(c,N,k,6*s);ell(c,-4*s,-y-38*s,8*s,5.5*s,'#ff9bcb',-.2);circ(c,8*s,y+7*s,6.4*s,INK);circ(c,8*s,y+7*s,5*s,k);poly(c,[[11*s,y+5*s],[17*s,y+12*s+q],[10*s,y+11*s]],INK);circ(c,9*s,y+6*s,1.4*s,INK)},
 bigmingo(c,b,w,h,x,y,t){PIECES.flamingo(c,b,w,h,x,y,t);const s=h/72;poly(c,[[1*s,y+3*s],[8*s,y-9*s],[14*s,y+2*s]],'#ffd23e');txt(c,'BIG',-4*s,-y-35*s,9*s,'#fff');txt(c,'MARGE',-3*s,-y-29*s,5*s,'#fff')},
 jelly(c,b,w,h,x,y,t){const k=['#5dff9e','#ff5a8a','#ffb03e','#7dc8ff','#b06bff'][b.c],q=Math.sin(t*5+b.n)*(1+(b.sq||0)*2.5);c.save();c.scale(1+q*.012,1-q*.012);c.globalAlpha=.9;rr(c,x,y,w,h,Math.min(w,h)*.26,INK);c.globalAlpha=1;rr(c,x+2,y+2,w-4,h-4,Math.min(w,h)*.22,k);c.globalAlpha=.3;rr(c,x+5,-y-h*.36,w-10,h*.28,5,INK);c.globalAlpha=.65;rr(c,x+6,y+5,w*.4,4,2,'#fff');rr(c,x+6,y+5,4,h*.4,2,'#fff');c.globalAlpha=1;if(w>40){c.save();c.rotate(b.n);bit(c,['cherry','sock','duck','briefs'][b.n%4],8);c.restore()}c.restore()},
 tub(c,b,w,h,x,y,t){for(let i=0;i<w/13;i++)circ(c,x+10+i*13,y+4+Math.sin(t*2+i)*2,8+i%3*2,INK);for(let i=0;i<w/13;i++)circ(c,x+10+i*13,y+4+Math.sin(t*2+i)*2,6+i%3*2,i%2?'#fff':'#dff6ff');c.fillStyle=INK;c.beginPath();c.roundRect(x,y+8,w,h-16,[5,5,h*.45,h*.45]);c.fill();c.fillStyle='#fffaf4';c.beginPath();c.roundRect(x+3,y+11,w-6,h-22,[3,3,h*.4,h*.4]);c.fill();rr(c,x-3,y+6,w+6,9,4,INK);rr(c,x-1,y+8,w+2,5,2,'#ffe08a');for(const d of[-1,1]){circ(c,d*w*.3,-y-6,6.5,INK);circ(c,d*w*.3,-y-6,4,GOLD)}c.save();c.translate(-w*.22,y+1);bit(c,'duck',8);c.restore();txt(c,'OCCUPIED',0,h*.2,Math.min(12,w/9),'#d4609a')},
 anvil(c,b,w,h,x,y){const P=k=>[[x+k,y+k],[-x-k,y+k],[-x-k,y+h*.3-k],[w*.2-k,y+h*.45],[w*.18-k,-y-h*.25],[w*.36-k,-y-k],[-w*.36+k,-y-k],[-w*.18+k,-y-h*.25],[-w*.2+k,y+h*.45],[x+k,y+h*.2]];poly(c,P(0),INK);poly(c,P(3),'#4a5366');rr(c,x+4,y+4,w-8,4,1,'#8d9ab0');txt(c,'1 TON',0,y+h*.32,h*.2,'#fff')},
 safe(c,b,w,h,x,y,t){boxy(c,x,y,w,h,'#5a6a80',5);rr(c,x+8,y+8,w-16,h-16,3,INK);rr(c,x+10,y+10,w-20,h-20,2,'#7f90a6');circ(c,0,-2,w*.18,INK);circ(c,0,-2,w*.14,GOLD);const a=t*.7;line(c,[[0,-2],[Math.cos(a)*w*.12,-2+Math.sin(a)*w*.12]],INK,2.5);txt(c,'SNACKS',0,-y-14,9,'#fff')},
 goat(c,b,w,h,x,y,t){const s=h/54,j=b.sq?Math.sin(t*50)*2:0,m=Math.sin(t*2.4+b.n)*2;c.save();c.translate(j,0);for(const u of[-17,-9,9,17]){line(c,[[u*s,6*s],[u*s,-y-2]],INK,8*s);line(c,[[u*s,6*s],[u*s,-y-3]],'#e9e0d0',4*s);rr(c,(u-3.5)*s,-y-6*s,7*s,6*s,1,INK)}rr(c,-25*s,-13*s,48*s,25*s,11*s,INK);rr(c,-22.5*s,-10.5*s,43*s,20*s,9*s,'#f7f0e2');line(c,[[-23*s,-8*s],[-30*s,-15*s]],INK,6*s);ell(c,21*s,-14*s,12*s,10*s,INK,.35);ell(c,21*s,-14*s,9.6*s,7.6*s,'#f7f0e2',.35);for(const d of[0,6])line(c,[[(15+d)*s,-21*s],[(11+d)*s,-29*s],[(5+d)*s,-30*s]],INK,4*s);circ(c,23*s,-16*s,3*s,'#ffd23e');rr(c,21*s,-16.6*s,4*s,1.4*s,0,INK);poly(c,[[24*s,-6*s],[30*s,-6*s],[27*s,(3+m)*s]],'#c9b898');rr(c,-10*s,-13*s,20*s,14*s,2,'#ff3f9c');txt(c,'STAFF',0,-4*s,6*s,'#fff');c.restore()}});
/* ---------- And who they've got living in it ---------- */
/* kev needs telling twice, pru has an umbrella, gary is in a ball */
const ODDBODS={
 kev:{w:56,h:94,lives:2,tall:26,hi:'I\'m BIG KEV. You\'ll have to tell me TWICE.',hurt:['My TROUSERS!','Right. That\'s ONE.','I\'m TELLING my MUM!','Is that all you\'ve GOT?'],say:['I\'m the deputy assistant fire marshal. TREMBLE.','I bench a portaloo.','I don\'t fall. The floor comes UP.','These are my smart trousers.'],
  draw(c,k,t,b,o){c.save();c.scale(1.42,1.42);target(c,k,t,b);for(const d of[-1,1]){c.fillStyle=INK;c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(d*10,0,d*20,9);c.quadraticCurveTo(d*24,4,d*22,0);c.quadraticCurveTo(d*25,15,d*10,13);c.quadraticCurveTo(d*3,12,0,8);c.fill()}if(o.lives>1){rr(c,-29,15,58,11,1,'#23407a');rr(c,-5,15,10,8,1,GOLD)}else{rr(c,-29,13,58,14,3,INK);rr(c,-27,14,54,11,2,'#fff');for(let i=0;i<5;i++)heart(c,-20+i*10,19,3,'#ff2e7e');rr(c,-24,29,20,7,2,'#23407a');rr(c,4,29,20,7,2,'#23407a')}c.restore()}},
 pru:{w:38,h:66,tall:44,tough:6,hi:'Umbrella Pru. I don\'t fall. I DESCEND.',say:['I checked the forecast. Fun, with a chance of glitter.','Practically perfect. Practically leaving.','Put that spoon of sugar DOWN.','I shall be writing to the wind.'],
  draw(c,k,t,b,o){const v=vel(o.body).y,open=o.open=(o.open||0)+((v>.7?1:.25)-(o.open||0))*.12,w=14+open*38;target(c,k,t,b);line(c,[[31,8],[31,-66]],INK,6);line(c,[[31,8],[31,-66]],'#e8b93e',2.6);c.save();c.translate(31,-58);const n=6;c.fillStyle=INK;c.beginPath();c.moveTo(-w-3,6);c.quadraticCurveTo(-w*.8,-34,0,-37);c.quadraticCurveTo(w*.8,-34,w+3,6);c.closePath();c.fill();for(let i=0;i<n;i++){const u=-w+i*w*2/n,z=-w+(i+1)*w*2/n;c.fillStyle=i%2?'#fff':'#b06bff';c.beginPath();c.moveTo(0,-33);c.quadraticCurveTo(u*.95,-26,u,3);c.quadraticCurveTo((u+z)/2,-4,z,3);c.quadraticCurveTo(z*.95,-26,0,-33);c.fill()}c.restore()}},
 zorb:{w:80,h:80,round:1,tall:14,tough:4,hi:'Safety Gary. NOTHING can touch me in here.',say:['It\'s for my allergies. I\'m allergic to FUN.','I have been in here since the car park.','I need a wee.','Please don\'t roll me. I had soup.'],
  draw(c,k,t,b,o){c.globalAlpha=.3;circ(c,0,0,40,'#bff4ff');c.globalAlpha=1;c.save();c.scale(.78,.78);target(c,k,t,b);c.restore();c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(0,0,39,0,TAU);c.stroke();c.strokeStyle='#dffaff';c.lineWidth=2.4;c.beginPath();c.arc(0,0,39,0,TAU);c.stroke();c.lineWidth=5;c.beginPath();c.arc(0,0,31,3.5,4.5);c.stroke();c.lineWidth=1.4;for(let i=0;i<6;i++){const a=i*TAU/6;line(c,[[Math.cos(a)*33,Math.sin(a)*33],[Math.cos(a)*39,Math.sin(a)*39]],'#7dffea',4)}}}};
const moan=k=>k.role&&Math.random()<.6?pick(ODDBODS[k.role].say):gripe(k.kind);
/* the first time you meet one, they introduce themselves */
function meetThem(){const met=store.get('stf-met',[]),k=kills.find(k=>k.role&&!met.includes(k.role));if(!k)return;met.push(k.role);store.set('stf-met',met);const p=k.body.position;say(p.x,p.y-130,ODDBODS[k.role].hi,4.5)}
/* leave the goat alone */
function butt(o){if(o.cross>ticks||o.butts>3)return;o.cross=ticks+50;o.butts=(o.butts||0)+1;o.sq=4;const p=o.body.position;blast(p.x,p.y,135,5,o);ring(p.x,p.y,135,'#fff');Sound.fx('yelp',2);say(p.x,p.y-70,pick(['MEHHHH.','You woke BRIAN.','Brian\'s had ENOUGH.','That goat has a wristband.']),1.6)}
LINES.arrive.push('Whoever built this wasn\'t an engineer. He was a Kevin.','Hit the bottom. The top will sort itself out.','That\'s a load-bearing flamingo.','Cut the rope. Go on. You know you want to.');
LINES.signs.push('LOAD-BEARING FLAMINGO','BUILT WITHOUT A SPIRIT LEVEL','DO NOT FEED BRIAN','THE PIANO IS FINE UP THERE');
