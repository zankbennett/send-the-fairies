'use strict';
/* Nowhere is the same twice. The first visit is the camp as its owners built it. After that they've had to rebuild it:
   a different arrangement, made from that camp's own bits, worked out from how many times you have saved the place. */
const WINS=(()=>{let w=store.get('stf-wins',null);if(!w){w={};for(const id of store.get('stf-won',[]))w[id]=1}return w})();
const TWISTS={
 white:{n:'WHITEOUT',p:'You can barely see them. Aim at the moaning.'},
 shh:{n:'SHHH',p:'There\'s a man asleep in there. Wake him and it\'s over.'},
 joy:{n:'MOVING TARGET',p:'They\'re on an art car and it isn\'t stopping.'},
 float:{n:'LOW GRAVITY',p:'Somebody took something and now everything floats.'}};
const NOTWIST=new Set(['void','moon','cheese','cloud','sea','dust','white','book','office','temple','exodus']);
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
function variant(s){if(s.id==='man')return s;const n=WINS[s.id]||0,tw=twistOn(s.id);let v=null;if(tw==='joy')v=rebuild(s,n,'joyride');else if(tw==='shh')v=rebuild(s,n+1,null);else if(n)v=n%3===2&&!s.noflip&&study(s).flat?flip(s,n):rebuild(s,n,null);if(!v&&!tw)return s;
  const o={...s,shots:s.shots,plan:v?.plan};if(v){o.build=v.build;const e=EXTRA[v.plan]||0;o.shots=Math.max(3,Math.round((v.plan==='flip'?s.shots:3+Math.min(study(s).K,6)*.55)+e))}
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
