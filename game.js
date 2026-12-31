'use strict';
const {Engine,Bodies,Body,Composite,Constraint,Events,Bounds,Query}=Matter;
const $=id=>document.getElementById(id), cv=$('c'), ctx=cv.getContext('2d');
const SLING={x:300,y:590}, MAXPULL=150, R=26;
/* All speeds are px per 1/60 s. Things in flight fall gently, so arcs are slow and readable;
   everything else falls about twice as hard, so collapses have weight. */
const G_FLY=.052, G_FALL=.11, VMAX=8.4, F=1/(1000/60)**2;
const vel=b=>Body.getVelocity(b); // Matter's body.velocity is per sub-step
const pick=a=>a[Math.random()*a.length|0];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const HP={exting:24,cask:16,egg:9,steel:70,fur:20,flamingo:7,bigmingo:30,jelly:16,tub:26,anvil:400,safe:90,goat:60,charred:13,sleeper:16,drum:28,podium:34,trophy:12,speaker:26,truss:19,wood:17,crate:8,potty:20,hay:15,book:20,glass:5,ice:10,disco:22,concrete:110,keg:9,roll:12,fridge:45,tent:9,canopy:16,gate:7,ramp:26,gong:60,crystal:7,mat:14,cone:6,couch:18,cooler:12,boomer:8,tri:18,head:18,screen:16,suitcase:14,cake:12,pancake:10,tire:22,duck:16,bead:12,pillow:16,vinyl:9,desk:18,copier:30,candy:11,gum:12,cheddar:14,jug:8,gnome:6,bike:14,cot:14,boot:14,sushi:10,mirror:5,lantern:6,monitor:9,pew:18,plank:24,blanket:14,standee:9,tutu:12,mask:40,wireheart:12,aircon:20,column:16,gilt:17,chandelier:16,goldloo:18,swan:9,coupe:5,piano:18,magnum:8,aircan:7,chocbar:13,mug:13,marsh:14,tiedcouch:18,knot:15,ringy:14,crash:16,trunk:11,brie:14,toaster:12,pellet:12};
const DENS={exting:.001,cask:.0011,egg:.0005,steel:.0016,fur:.0005,flamingo:.0005,bigmingo:.0012,jelly:.0006,tub:.0016,anvil:.005,safe:.0028,goat:.0009,charred:.0007,sleeper:.001,speaker:.001,truss:.001,wood:.0008,crate:.0007,potty:.0006,hay:.0005,book:.0009,glass:.0006,ice:.0008,disco:.001,concrete:.0022,keg:.0011,roll:.0004,fridge:.0012,tent:.0004,canopy:.0005,float:.0012,raft:.0006,wreck:.0013,spinner:.003,gong:.0012,crystal:.0009,mat:.0004,cone:.0004,couch:.0006,cooler:.0008,boomer:.0006,tri:.0009,head:.0007,suitcase:.0007,cake:.0006,pancake:.0005,tire:.0008,duck:.0004,bead:.0005,pillow:.0003,vinyl:.0006,desk:.0009,copier:.0012,candy:.0008,gum:.0006,cheddar:.0007,jug:.0008,gnome:.0008,bike:.0005,cot:.0005,boot:.0006,sushi:.0006,mirror:.0006,lantern:.0004,monitor:.0008,pew:.0009,plank:.0006,blanket:.0003,standee:.0006,tutu:.0003,mask:.0007,wireheart:.0005,aircon:.0009,column:.0009,gilt:.0009,chandelier:.001,goldloo:.0011,swan:.0008,coupe:.0005,piano:.0008,magnum:.0008,aircan:.0005,chocbar:.0008,mug:.0008,marsh:.0004,tiedcouch:.0007,knot:.0005,ringy:.0006,crash:.0004,trunk:.0006,brie:.0006,toaster:.0007,pellet:.0004};
const DEBRIS={exting:'#ffffff',cask:'#a01848',egg:'#ff8fd8',steel:'#9fb2c4',fur:'#d98a5a',flamingo:'#ff6fb0',bigmingo:'#ff6fb0',jelly:'#ff8ab0',tub:'#fffaf4',anvil:'#4a5366',safe:'#7f90a6',goat:'#f7f0e2',charred:'#3a2620',sleeper:'#fff',speaker:'#5c4f96',truss:'#b8b4dc',wood:'#cf8a55',crate:'#ffe9a8',potty:'#2fb8ec',hay:'#e8bd55',book:'#fff1d6',glass:'#c8fbff',ice:'#d8f7ff',disco:'#ffffff',concrete:'#b7b3c4',keg:'#dfe3ee',roll:'#ffffff',fridge:'#ff9e8f',tent:'#ffd23e',canopy:'#ff6f91',gate:'#e2352f',ramp:'#9aa3b8',gong:'#f2c65a',crystal:'#d9a6ff',mat:'#7dffea',cone:'#ff7a1f',couch:'#b5476f',cooler:'#ffffff',boomer:'#ff5a3e',tri:'#d5d8ea',head:'#d9a066',screen:'#8f7bff',suitcase:'#5b8def',cake:'#ffd1e8',pancake:'#d9964a',tire:'#2a2a38',duck:'#ffd23e',bead:'#ff3fa4',pillow:'#ffffff',vinyl:'#14101f',desk:'#a9825a',copier:'#c9ccd8',candy:'#ff4f7a',gum:'#a06bff',cheddar:'#ffb52e',jug:'#a6e2f7',gnome:'#e2352f',bike:'#7dffea',cot:'#dfe9ea',boot:'#6b4630',sushi:'#fffaf0',mirror:'#d7e6ff',lantern:'#ffe0a0',monitor:'#3a4468',pew:'#8a4f2e',plank:'#c98f55',blanket:'#c4527e',standee:'#e0a878',tutu:'#ff8fd0',mask:'#ff4a3a',wireheart:'#ff4f8a',aircon:'#eef2f6',column:'#f7f3ea',gilt:'#e8b93e',chandelier:'#dff6ff',goldloo:'#e8b93e',swan:'#c9f1ff',coupe:'#ffe9a0',piano:'#1d1a28',magnum:'#2f6b45',aircan:'#cfeefa',chocbar:'#8a5030',mug:'#d9704a',marsh:'#ffffff',tiedcouch:'#93b57e',knot:'#e3b078',ringy:'#ffd23e',crash:'#3a8fe0',trunk:"#e8b93e",brie:"#fff3d6",toaster:"#c3c8d6",pellet:"#ffe6c4"};
const ROUND={pellet:1,tire:1,bead:1,vinyl:1,bumper:1,gong:1,mat:1,gear:1,disco:1,keg:1,roll:1,wreck:1};
/* What each thing is good at breaking */
const VS=[{wood:1.6,book:1.5,canopy:2},{glass:2.5,ice:2.4},{speaker:1.6,truss:1.4},{wood:1.6,hay:2,book:1.6,tent:2},{},{speaker:1.4,truss:1.4},{},{concrete:2.5,truss:1.8,fridge:1.8,potty:2},{truss:1.6,glass:1.6,ice:1.4,mirror:1.6},{},{glass:1.6,candy:1.8},{cake:2,pillow:1.6},{pancake:2,cheddar:2},{speaker:1.4,truss:1.5,concrete:1.8,desk:1.6},{wood:1.5,concrete:1.7,glass:1.5,desk:1.5,tutu:1.6},{glass:1.6,crate:1.6,wood:1.4,tutu:1.6},{glass:1.7,crate:1.6,tent:1.8,wood:1.4}];
const SPILL={safe:['pickle','cheese','can'],tub:['duck','sock'],fur:['fluff','sock'],suitcase:['sock','briefs','duck'],crate:['can'],fridge:['cheese','can','pickle'],potty:['tp'],couch:['fluff','sock','can'],cooler:['can','pickle'],pillow:['fluff'],blanket:['sock','cheese','fluff'],cot:['fluff'],boot:['sock'],tent:['sock','briefs'],desk:['can','pickle'],cake:['cherry'],gum:['cherry'],cheddar:['cheese'],sushi:['pickle']};
const BURNS=new Set('wood charred hay book crate canopy tent couch head boomer mat pillow cot suitcase lantern boot pew desk plank blanket standee tutu fur flamingo bigmingo'.split(' ')), SPLITS=new Set('steel wood charred truss ice book concrete canopy couch candy pew desk'.split(' '));
const UPRIGHT={8:1,16:1};
/* how the odd materials behave */
const FEEL={jelly:{restitution:.75,friction:.95},steel:{friction:.55},fur:{friction:1}};
for(const[k,o]of[[0,{flamingo:1.8}],[1,{jelly:1.6}],[3,{fur:2.4,flamingo:1.8}],[7,{steel:2,safe:2}],[8,{steel:1.6}],[13,{steel:2,safe:2}],[14,{steel:1.6}],[15,{jelly:2,fur:1.4}],[16,{flamingo:2}]])Object.assign(VS[k],o);

let zones=[],wells=[],portals=[],jets=[],belts=[],spans=[],seesaws=[],scorch=[],slowmo=0,hype=0;
let whams=[],engine,si=0,S=STAGES[0],blocks=[],kills=[],flyers=[],anchors=[],parts=[],rings=[],waves=[],bubbles=[],dancers=[],rockets=[],booms=[],later=[],total=0,pool=null,wheel=null,rampAt=null;
let qi=0,ready=true,hop=0,active=null,pull=null,release=null,dots=[],oldDots=[],twang=0;
let time=0,ticks=0,state='play',dropIn=0,naked=false,playing=false,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,shake=0,wind=0,V={},still=null,grumbleAt=3;
let tries=1,spent=false,lostT=0,partyT=0,trans=null,auto=true,cast=[],flyby=null,flyAt=6,msgT=0,chatAt=0;
try{auto=localStorage.getItem('stf-auto')!=='0'}catch{}
let fullArc=false;try{fullArc=localStorage.getItem('stf-arc')==='1'}catch{}
const kindAt=i=>i<S.shots||state==='party'?S.line[i%S.line.length]:null, cur=()=>kindAt(qi);
const left=()=>Math.max(0,S.shots-qi-(ready||spent?0:1));

/* ---------- Building a venue ---------- */
function load(n,again){
  si=(n+STAGES.length)%STAGES.length;if(!again){tries=1;cast=[];flyby=null;STAGES[si].signs=Array.from({length:7},()=>line1('signs'))}else tries++;S=wilder(STAGES[si]);S.signs??=[];
  spent=false;lostT=partyT=0;engine=Engine.create({positionIterations:10,velocityIterations:8});engine.gravity.y=S.g;engine.gravity.scale=G_FALL*F;
  blocks=[];kills=[];flyers=[];anchors=[];parts=[];rings=[];waves=[];bubbles=[];dancers=[];rockets=[];booms=[];later=[];if(!Sound.quiet)whams=[];pool=wheel=rampAt=null;zones=[];wells=[];portals=[];jets=[];belts=[];spans=[];seesaws=[];scorch=[];slowmo=hype=0;
  qi=0;ready=true;hop=0;active=pull=release=null;dots=[];oldDots=[];ticks=0;state='play';naked=false;closeup=null;still=null;grumbleAt=time+3;
  const W=engine.world,ground=Bodies.rectangle(800,GROUND+100,6000,200,{isStatic:true,friction:.9});ground.G={t:'ground'};Composite.add(W,ground);
  let base=0;
  const add=(o,b)=>{o.body=b;b.G=o;blocks.push(o);Composite.add(W,b);return o};
  const box=(type,x,y0,w,h,opt={})=>{const y=GROUND-base-y0-h/2,o={t:'block',type,w,h,hp:HP[type]||1e9,max:HP[type],c:blocks.length%5,n:blocks.length},m={density:DENS[type]||.001,friction:.75,frictionStatic:1.1,restitution:.04,...FEEL[type],...opt};
    if(ROUND[type])return add(o,Bodies.circle(x,y,w/2,{...m,restitution:.15,frictionStatic:2}));
    if(type==='tent'||type==='tri'){const b=Bodies.fromVertices(x,y,[[{x:-w/2,y:h/2},{x:0,y:-h/2},{x:w/2,y:h/2}]],m);Body.setPosition(b,{x,y:GROUND-base-y0-h/3});return add(o,b)}
    return add(o,Bodies.rectangle(x,y,w,h,m))};
  const fixed=(type,x,y0,w,h,more)=>Object.assign(box(type,x,y0,w,h,{isStatic:true,friction:.95}),more);
  S.build({
    on(x,w,h,tone){base=0;fixed('plinth',x,0,w,h,{tone});base=h},
    b(type,x,y0,w,h){if(w)box(type,x,y0,w,h)},
    k(kd,x,y0,role){const i=kills.length,B=ODDBODS[role],bw=B?.w||38,bh=B?.h||66;cast[i]??=Math.random()<.45?Math.random()*KILLS.length|0:kd;const m={density:.0009,friction:.85,restitution:.05},o={t:'kill',kind:cast[i],down:0,wet:0,role:B&&role,lives:B?.lives||1,tall:B?.tall||0,tough:B?.tough||3,body:B?.round?Bodies.circle(x,GROUND-base-y0-bh/2,bw/2,{...m,density:.0005,restitution:.3,frictionStatic:2}):Bodies.rectangle(x,GROUND-base-y0-bh/2,bw,bh,{...m,chamfer:{radius:6}})};o.body.G=o;kills.push(o);Composite.add(W,o.body)},
    sleep(x){const b=base;base=0;fixed('sleeper',x,0,96,42);base=b},
    sub(x,w){fixed('sub',x,0,w,58,{bouncy:9})},
    shroom(x,w){const o=add({t:'block',type:'shroom',w,h:w*.8,hp:1e9,c:0,bouncy:9},Bodies.fromVertices(x,GROUND-60,[Array.from({length:12},(_,i)=>({x:Math.cos(Math.PI+i/11*Math.PI)*w/2,y:Math.sin(Math.PI+i/11*Math.PI)*w*.4}))],{isStatic:true}));o.cx=x;o.cy=GROUND-34;Body.setPosition(o.body,{x,y:o.body.position.y+(GROUND-34-o.body.bounds.max.y)})},
    float(x,y0,w){const b0=base;base=0;const o=box('float',x,y0,w,20,{frictionAir:.03});base=b0;for(const d of[-1,1]){const p={x:x+d*w*.42,y:GROUND-y0-170};Composite.add(W,Constraint.create({pointA:p,bodyB:o.body,pointB:{x:d*w*.42,y:-8},stiffness:.9,damping:.1}));anchors.push({p,o,d,w})}},
    hang(type,x,top,len,w,h){const o=box(type,x,0,w,h,{frictionAir:.006});Body.setPosition(o.body,{x,y:top+len+h/2});o.rope=Constraint.create({pointA:{x,y:top},bodyB:o.body,pointB:{x:0,y:-h/2},length:len,stiffness:1,damping:.05});Composite.add(W,o.rope)},
    wheel(cx,cy,r,n,riders){wheel={cx,cy,r,a:0,seats:[]};for(let i=0;i<n;i++){const a=i/n*TAU,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,o=fixed('gond',x,0,84,14);Body.setPosition(o.body,{x,y});o.a=a;wheel.seats.push(o);if(riders[i]!=null)this.k(riders[i],x,GROUND-y+7)}},
    ship(x,w){fixed('ship',x,32,w,110,{home:x,sway:45,rate:.35})},
    lift(x,y0,w,sway){const b=base;base=0;fixed('lift',x,y0,w,20,{home:x,sway,rate:.45});base=b},
    ufo(x,y0,w,bob){const b=base;base=0;fixed('ufo',x,y0,w,18,{homeY:GROUND-y0-9,bob,rate:.6});base=b},
    water(x0,x1,h){pool={x0,x1,y:GROUND-h+18};fixed('wall',x0-12,0,24,h);fixed('wall',x1+12,0,24,h)},
    raft(x,w){box('raft',x,84,w,30,{frictionAir:.02})},
    ramp(x,y0,w,ang){const o=fixed('ramp',x,y0,w,16);Body.setAngle(o.body,ang);rampAt={x,y:o.body.position.y,w,ang}},
    gear(x,y0,d,turn){const b=base;base=0;fixed('gear',x,y0,d,d,{turn});base=b},
    arm(x,y0,w,turn){const b=base;base=0;fixed('arm',x,y0,w,22,{turn});base=b},
    mov(type,x,y0,w,h,{sway,bob,rate=.6,ph=0}={}){const b=base;base=0;const o=fixed(type,x,y0,w,h,{rate,ph});if(sway)Object.assign(o,{home:x,sway});if(bob)Object.assign(o,{homeY:GROUND-y0-h/2,bob});base=b},
    fan(x,y0,w,h,fx,fy){zones.push({x0:x-w/2,x1:x+w/2,y0:GROUND-y0-h,y1:GROUND-y0,fx,fy})},
    well(x,y0,r,pull){wells.push({x,y:GROUND-y0,r,pull})},
    portal(x1,y1,x2,y2){portals.push({x:x1,y:GROUND-y1},{x:x2,y:GROUND-y2})},
    jet(x,y0,h,rate=.35,ph=0){jets.push({x,y:GROUND-base-y0,h,rate,ph,on:false})},
    belt(x,y0,w,speed,rate=0){const o=fixed('belt',x,y0,w,24);belts.push({o,x0:x-w/2,x1:x+w/2,y:o.body.bounds.min.y,speed,rate,now:0,run:0});o.belt=belts.at(-1)},
    bumper(x,y0,d){const b=base;base=0;fixed('bumper',x,y0,d,d);base=b},
    button(x,y0,act){fixed('button',x,y0,54,26,{act})},
    seesaw(x,y0,w){const o=box('plank',x,y0+44,w,18);o.hp=o.max=1e9;Composite.add(W,Constraint.create({pointA:{x,y:o.body.position.y},bodyB:o.body,length:0,stiffness:1}));seesaws.push(o);o.foot=GROUND-base},
    bridge(x0,x1,y0,n){const L=(x1-x0)/n,y=GROUND-y0;let prev=null;for(let i=0;i<n;i++){const o=box('plank',x0+L*(i+.5),y0-14-base,L-4,14,{frictionAir:.03});if(prev)Composite.add(W,Constraint.create({bodyA:prev.body,pointA:{x:L/2-2,y:0},bodyB:o.body,pointB:{x:-L/2+2,y:0},length:4,stiffness:.95}));else Composite.add(W,Constraint.create({pointA:{x:x0,y:y+7},bodyB:o.body,pointB:{x:-L/2+2,y:0},length:3,stiffness:.95}));prev=o}Composite.add(W,Constraint.create({pointA:{x:x1,y:y+7},bodyB:prev.body,pointB:{x:L/2-2,y:0},length:3,stiffness:.95}));spans.push([x0,y+7],[x1,y+7])},
    net(x,h){fixed('net',x,0,62,h)},
    screen(x,y0,w,h,bob){fixed('screen',x,y0,w,h,{homeY:GROUND-y0-h/2,bob,rate:.9})},
    rv(x,w,h,sway,rate){fixed('rv',x,0,w,h,{home:x,sway,rate})},
    gate(x,y0,w,h){fixed('gate',x,y0,w,h)},
    rampItem(type,i,d){const{x,y,w,ang}=rampAt,u=-w/2+d*.5+i*(d+1)+38,c=Math.cos(ang),s=Math.sin(ang),n=-(8+d/2);const o=box(type,0,0,d,d);Body.setPosition(o.body,{x:x+u*c-n*s,y:y+u*s+n*c})}
  });
  S.begin?.();total=kills.length;Events.on(engine,'collisionStart',e=>{for(const p of e.pairs){const a=p.bodyA.parent,b=p.bodyB.parent;touch(a,b,p);touch(b,a,p)}});
  $('next').classList.remove('hot');if(!Sound.quiet){Sound.layers(0);huntLoad();meetThem()}
}
function touch(me,ot,p){
  const G=me.G,O=ot.G;if(!G||!O||G.dead||O.dead)return;
  const n=p.collision.normal,va=vel(me),vb=vel(ot),rv=Math.abs((va.x-vb.x)*n.x+(va.y-vb.y)*n.y),m=ot.isStatic?1:Math.min(1,ot.mass/2.5),hit=rv*m,by=O.t==='fly'||O.t==='ball',flying=G.t==='fly'||G.t==='ball';
  if(ticks<80&&!by&&!flying)return;
  if(G.type==='button'&&!G.done&&(by||hit>2.5)){G.done=true;later.push(()=>press(G))}
  if(G.t==='kill'){if(hit>(by?1.1:G.tough))convert(G)}
  else if(G.t==='block'&&G.max&&hit>2){
    const k=by?(O.t==='ball'?1:VS[O.k][G.type]||1):1;G.hp-=hit*hit*(by?.29*k:.55);
    if(by&&hit>3.2&&!(O.wham>ticks)){O.wham=ticks+(O.whams?22:14);O.whams=(O.whams||0)+1;const s=p.collision.supports?.[0]||me.position,x=s.x,y=s.y,q=Math.min(1,hit/11)*(O.whams>2?.5:1),T=G.type;later.push(()=>wham(x,y,q,T,vb,O))}
    if(hit>3)Sound.fx('hit',hit,G.type);if(hit>4)burst(me.position.x,me.position.y,4,[DEBRIS[G.type]],3,G.w*.3);
    if(G.type==='jelly')G.sq=3;if(G.type==='goat'&&hit>2.5)later.push(()=>{if(!G.dead)butt(G)});
    if(G.type==='gong'&&by&&!(G.rung>ticks)){G.rung=ticks+50;const p=me.position;later.push(()=>{blast(p.x,p.y,235,6,O);for(let i=0;i<3;i++)ring(p.x,p.y,235-i*50,'#ffe08a',i*.08);Sound.fx('gong');say(p.x,p.y-80,line1('gong'),2)})}
    if(G.rope&&by&&G.type!=='gong'&&hit>3.5&&G.type!=='wreck')later.push(()=>snap(G));
    // solid pieces stop her dead (the solver does that); only brittle ones let her carry on
    if(G.hp<=0)later.push(()=>{if(by&&!O.dead&&(G.type==='glass'||G.type==='ice'||G.type==='tent'||G.type==='crystal'))Body.setVelocity(ot,{x:vb.x*.6,y:vb.y*.6});smash(G)})}
  else if(flying){
    if(!G.landed){G.landed=true;G.hitAt=time;if(G.t==='fly'&&hit>3){puff(me.position.x,me.position.y,5);if(!calm)shake=Math.max(shake,3)}later.push(()=>{if(!G.dead){if(G.t==='fly'&&G.k<4)Body.setAngle(me,G.va);me.frictionAir=.01}})}
    if(G.fire&&O.t==='block')ignite(O);
    if(G.k===3&&!G.boomed&&!O.bouncy){G.boomed=true;const full=G.phoenix!=null;booms.push({at:ticks+1,x:me.position.x,y:me.position.y,rad:full?104:86,pow:full?4.4:3.6,col:'#ff7a1f',hot:1})}
    if(G.ember){G.ember=0;booms.push({at:ticks+1,x:me.position.x,y:me.position.y,rad:62,pow:2.6,col:'#ff9a2e',hot:1});later.push(()=>leave(G))}
    if(G.bomb){G.bomb=false;booms.push({at:ticks+1,x:me.position.x,y:me.position.y,rad:150,pow:7,col:'#ff8fe0'});burst(me.position.x,me.position.y,50,LED,9);later.push(()=>leave(G))}
    if(G.stick&&!G.fuse){G.stick=false;G.fuse=48;Sound.fx('squish');const d={x:me.position.x-ot.position.x,y:me.position.y-ot.position.y};later.push(()=>{if(!G.dead&&!O.dead)Composite.add(engine.world,G.glue=ot.isStatic?Constraint.create({bodyA:me,pointB:{x:me.position.x,y:me.position.y},length:0,stiffness:.6}):Constraint.create({bodyA:me,bodyB:ot,pointB:d,length:0,stiffness:.6}))})}
    if(O.type==='bumper'&&!(G.bt>ticks)){G.bt=ticks+8;O.sq=3;const dx=me.position.x-ot.position.x,dy=me.position.y-ot.position.y,d=Math.hypot(dx,dy)||1,s=8.5*Math.sqrt(S.g);G.landed=true;G.hitAt=time;later.push(()=>{if(!G.dead)Body.setVelocity(me,{x:dx/d*s,y:dy/d*s-1});Sound.fx('ding');ring(ot.position.x,ot.position.y,80,LED[O.c])})}
    if(G.slam){G.slam=false;booms.push({at:ticks+1,x:me.position.x,y:me.position.y+30,rad:170,pow:7.5,col:'#2fb8ec'});for(let i=0;i<60;i++)jet(me.position.x,me.position.y,i%3?'#1f8fe0':'#b7e26a',11);say(me.position.x,me.position.y-90,line1('flush'),1.6)}
    if(O.bouncy&&me.position.y<ot.bounds.min.y+20&&!(G.bt>ticks)){G.bt=ticks+12;O.sq=3;later.push(()=>{Body.setVelocity(me,{x:va.x*.95,y:-Math.max(O.bouncy*Math.sqrt(S.g),Math.abs(va.y)*.9)});Sound.fx('boing');ring(me.position.x,me.position.y,90,LED[O.c])})}
  }
}
/* Somebody has arrived. How much of a fuss is made depends on how hard: q runs 0 to 1 */
function wham(x,y,q,type,v,by){
  whams.push({x,y,q,age:0,a:Math.random()*TAU,c:pick(LED)});ring(x,y,50+q*115,'#ffffff');if(q>.45)ring(x,y,34+q*70,pick(LED),.06);
  puff(x,y,3+q*7|0);burst(x,y,8+q*22|0,[DEBRIS[type]||'#fff','#fff3c4',pick(LED)],3+q*6);
  for(let i=0;i<4+q*9&&room();i++){const a=Math.atan2(-v.y,-v.x)+(Math.random()-.5)*2.4,s=3+Math.random()*7*q+2;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,l:1,d:.009+Math.random()*.008,c:DEBRIS[type]||'#fff',s:6+Math.random()*9*q+3,h:4+Math.random()*7,g:.13,rot:Math.random()*TAU,vr:(Math.random()-.5)*.5,shard:1})}
  if(q>.6)for(let i=0;i<7;i++)flame(x,y,5);
  // a small shove for the neighbours; it hurts nobody
  for(const o of[...blocks,...kills]){if(o.dead||o.body.isStatic||o===by)continue;const p=o.body.position,dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)||1,R=60+q*60;if(d>R)continue;const f=1.5*q*(1-d/R)/Math.max(.8,Math.sqrt(o.body.mass/4)),w=vel(o.body);Body.setVelocity(o.body,{x:w.x+dx/d*f,y:w.y+dy/d*f*.6-f*.3})}
  if(!calm)shake=Math.max(shake,2+q*7)}
function snap(o){if(!o.rope)return;Composite.remove(engine.world,o.rope);o.rope=null;Sound.fx('smash');burst(o.body.position.x,o.body.position.y-o.h/2,14,['#ffd23e','#fff'],5)}
/* The big red button: whatever a venue has wired it to */
function press(o){Sound.fx('ding');ring(o.body.position.x,o.body.position.y,120,'#ff3a3a');const each=(t,f,gap=7)=>blocks.filter(b=>b.type===t).forEach((b,i)=>later.push(()=>{b.fuse=8+i*gap}));
  if(o.act==='disco')each('disco');if(o.act==='boom')each('boomer');if(o.act==='drop')for(const b of blocks)if(b.rope&&b.type!=='wreck')snap(b);
  if(o.act==='open')for(const b of[...blocks])if(b.type==='gate'){b.dead=true;Composite.remove(engine.world,b.body);blocks=blocks.filter(q=>q!==b);puff(b.body.position.x,b.body.position.y,8)}
  say(o.body.position.x,o.body.position.y-50,line1('button'),1.8)}
/* everybody who has turned up so far. Some of them are still in a plane */
const here=()=>{const a=kills.filter(k=>!k.wait);return a.length?a:kills};
/* If you can't see them you can't aim at them, so anybody who leaves the picture has been got, there and then, however many lives they had.
   The same goes for landing in your own camp, behind the sling. Up is different: they usually come back down, so give them a moment */
function gone(k){if(k.wait)return false;const{x,y}=k.body.position;k.up=y<V.y0+20?(k.up||0)+1:0;return!(x>SLING.x+50&&x<V.x1-20&&y<GROUND+60)||k.up>50}
function convert(k){if(k.dead||k.safe>ticks)return;if(k.lives>1){k.lives--;k.safe=ticks+45;k.down=0;const p=k.body.position;later.push(()=>{Sound.fx('yelp',k.kind);burst(p.x,p.y,20,['#23407a','#ff2a22','#fff'],6);say(p.x,p.y-90,pick(ODDBODS[k.role].hurt),1.8)});return}k.dead=true;hype=1;Sound.fx('yelp',k.kind);later.push(()=>{const p=k.body.position;Composite.remove(engine.world,k.body);kills=kills.filter(q=>q!==k);
  dancers.push({kind:k.kind,x:p.x,y:p.y,tx:560+(dancers.length*197)%900,t:0,move:Math.random()*8|0});say(p.x,p.y-60,line1('won'),2.6);burst(p.x,p.y,30,LED,7);Sound.fx('glitter');Sound.layers(Math.round((total-kills.length)/total*4));
  if(!kills.length&&state==='play'){state='build';if(!calm)slowmo=.9;dropIn=Sound.drop();Sound.fx('cheer')}})}
function smash(b){if(b.dead)return;b.dead=true;if(b.type==='sleeper')return wake(b);if(b.rope)snap(b);if(b.type==='ramp')rampAt=null;Composite.remove(engine.world,b.body);blocks=blocks.filter(q=>q!==b);
  const p=b.body.position,x=p.x,y=p.y,v=vel(b.body),T=b.type;shards(b,v);puff(x,y,4+b.w/50|0);Sound.fx('smash',1,T);if(SPILL[T]&&!b.chunk)for(let i=0;i<5&&room();i++)parts.push({x:x+(Math.random()-.5)*b.w*.6,y:y+(Math.random()-.5)*b.h*.6,vx:v.x*.4+(Math.random()-.5)*7,vy:-2-Math.random()*6,l:1,d:.0045,bit:pick(SPILL[T]),s:9+Math.random()*4,g:.13,rot:Math.random()*TAU,vr:(Math.random()-.5)*.3});
  if(T==='lantern')for(const o of blocks)if(Math.hypot(o.body.position.x-x,o.body.position.y-y)<70)ignite(o);if(T==='jug'||T==='cooler'||T==='tub'){for(let i=0;i<14;i++)jet(x,y,'#a6e2f7',6);later.push(()=>douse(x,y,150))}
  const boom=(rad,pow,col,wait=6)=>booms.push({at:ticks+wait+(Math.random()*6|0),x,y,rad,pow,col});
  if(T==='cask')for(let i=0;i<22;i++)jet(x,y,i%4?'#a01848':'#e0476f',7);if(T==='egg')burst(x,y,26,LED,8);
  if(T==='speaker')boom(105,4,'#ff3fa4',8);if(T==='disco')boom(125,5.5,'#ffffff');
  if(T==='keg'||T==='crate'){boom(T==='keg'?145:125,T==='keg'?7:6,'#ffb03e');for(let i=0;i<20;i++)jet(x,y,'#ffe9a8',6);say(x,y-40,line1('beer'),1.4)}
  if(T==='boomer'){boom(150,7.5,'#ffd23e');for(let i=0;i<5;i++)rockets.push({x:x+(Math.random()-.5)*60,y,v:9+Math.random()*7,c:pick(LED),l:22+Math.random()*24});say(x,y-50,line1('boomer'),2)}
  if(T==='potty'){later.push(()=>douse(x,y,170));boom(100,4.5,'#2fb8ec');for(let i=0;i<40;i++)jet(x,y,i%3?'#1f8fe0':'#8fe0ff',9);say(x,y-50,line1('potty'),2)}
  // long pieces snap in two and stay behind as rubble
  if(!b.chunk&&!b.burn&&Math.max(b.w,b.h)>46&&SPLITS.has(T))for(const d of[-1,1]){const L=b.w>b.h,w=L?b.w*.42:b.w*.8,h=L?b.h*.8:b.h*.42,q=d*(L?b.w:b.h)*.25,c=Math.cos(b.body.angle),s=Math.sin(b.body.angle),nb=Bodies.rectangle(x+(L?q*c:-q*s),y+(L?q*s:q*c),w,h,{density:DENS[T],friction:.8,angle:b.body.angle+d*.08}),o={t:'block',type:T,w,h,hp:HP[T]*.45,max:HP[T],c:b.c,chunk:1,body:nb};nb.G=o;Composite.add(engine.world,nb);Body.setVelocity(nb,{x:v.x*.6+d*.8,y:v.y*.5-.6});blocks.push(o)}}
/* she has grown some feathers. They are on fire */
function phoenix(c,t,k){glow(c,0,0,190*k,'#ff7a1f',.7);c.save();c.scale(k,k);const flap=Math.sin(t*17)*.3;for(const[z,col]of[[1.16,INK],[1.1,'#e8242f'],[.86,'#ff7a1f'],[.6,'#ffd23e'],[.34,'#fff6d0']]){
  for(const d of[-1,1])for(let i=0;i<6;i++){c.save();c.scale(d,1);c.translate(8,-4);c.rotate(-.95+i*.36+flap);const L=(132-i*13)*z+Math.sin(t*23+i*2)*5,w=(19-i)*z;c.fillStyle=col;c.beginPath();c.moveTo(0,-w*.5);c.quadraticCurveTo(L*.55,-w*1.5,L,-w*.4);c.quadraticCurveTo(L*.7,w*.5,L*.62,w*.9);c.quadraticCurveTo(L*.3,w*1.1,0,w*.5);c.closePath();c.fill();c.restore()}
  for(let i=-2;i<3;i++){c.save();c.rotate(i*.2+Math.sin(t*13+i)*.09);const L=(150-Math.abs(i)*24)*z,w=13*z;c.fillStyle=col;c.beginPath();c.moveTo(-w*.6,20);c.quadraticCurveTo(-w*1.5,20+L*.6,0,20+L);c.quadraticCurveTo(w*1.5,20+L*.6,w*.6,20);c.closePath();c.fill();c.restore()}}c.restore()}
function fireball(c,v){glow(c,0,0,58,'#ff7a1f',.9);c.rotate(Math.atan2(v.y,v.x)-Math.PI/2);for(const[r,l,k]of[[16,46,INK],[13.5,41,'#ff5a1a'],[9.5,28,'#ffb02e'],[5,14,'#fff6d0']]){c.fillStyle=k;c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(-r*.7,-l*.6,0,-l);c.quadraticCurveTo(r*.7,-l*.6,r,0);c.arc(0,0,r,0,Math.PI);c.fill()}}
function explode(o){if(o.hot)scorchAll(o.x,o.y,o.rad*.55);rings.push({x:o.x,y:o.y,r:o.rad*1.25,col:'#fff3c4',age:0,fill:1});if(o.y>GROUND-150)scorch.push([o.x,o.rad*.55]);for(let i=0;i<6&&room();i++)parts.push({x:o.x+(Math.random()-.5)*60,y:o.y,vx:(Math.random()-.5)*1.4,vy:-.8-Math.random(),l:1,d:.009,c:'#3a2c46',s:22+Math.random()*22,g:-.012,puff:.5});const big=(has('brenda')?1.3:1)*(boomy()?1.25:1);blast(o.x,o.y,o.rad*big,o.pow*big);ring(o.x,o.y,o.rad*big,o.col);ring(o.x,o.y,o.rad*.6,'#ffffff');whams.push({x:o.x,y:o.y,q:Math.min(1.5,o.rad/110),age:0,a:Math.random()*TAU,c:o.col});for(let i=0;i<22;i++)flame(o.x+(Math.random()-.5)*60,o.y+(Math.random()-.5)*60,8);for(let i=0;i<8;i++)jet(o.x+(Math.random()-.5)*30,o.y,i%2?'#ffd23e':o.col,8);puff(o.x,o.y,8);burst(o.x,o.y,18,[o.col,'#fff'],8);if(!calm)shake=Math.max(shake,o.rad/14);Sound.fx('boom')}
function ignite(b){if(!b.burn&&BURNS.has(b.type)){b.burn=1;Sound.fx('fire')}}
/* anything properly solid between you and the bang will do. Unless you're sitting on it */
const SOLID=new Set(['steel','safe','anvil','concrete']),sheltered=(x,y,o)=>{const p=o.body.position,W=blocks.filter(b=>SOLID.has(b.type)&&!b.dead).map(b=>b.body);return W.length>0&&Query.ray(W,{x,y},p,3).some(h=>!Matter.Bounds.contains((h.body||h.bodyA).bounds,{x,y}))};
function blast(x,y,rad,pow,not){for(const o of[...blocks,...kills,...flyers]){if(o===not||o.dead)continue;const p=o.body.position,dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)||1;if(d>rad)continue;const k=1-d/rad*.75;
    if(!o.body.isStatic){const f=pow*k/Math.max(.7,Math.sqrt(o.body.mass/4)),v=vel(o.body);Body.setVelocity(o.body,{x:v.x+dx/d*f,y:v.y+dy/d*f-f*.35});if(o.t!=='fly')Body.setAngularVelocity(o.body,(Math.random()-.5)*.12*k)}
    if(o.t==='kill'&&d<rad*.8&&(d<62||!sheltered(x,y,o)))convert(o);if(o.rope&&d<rad*.7&&o.type!=='wreck')later.push(()=>snap(o));
    if(o.max){o.hp-=pow*2.3*k;if(o.hp<=0)later.push(()=>smash(o))}}}

/* ---------- Flinging ---------- */
function fire(vx,vy){
  const k=cur(),P=LINEUP[k],opt={density:P.dens?P.dens*.5:.0028,friction:.6,frictionAir:0,restitution:k===13?.7:k===6?.45:.18},b=P.w?Bodies.rectangle(SLING.x,SLING.y,P.w,P.h,{...opt,chamfer:{radius:6}}):Bodies.circle(SLING.x,SLING.y,P.r||R,opt);
  b.collisionFilter.group=-7;const f={t:'fly',k,body:b,age:0,uses:(k===5||k===11?2:1)+(has('ray')?1:0),sc:1,trail:[],va:Math.atan2(vy,vx)+Math.PI/2,main:true};b.G=f;Composite.add(engine.world,b);Body.setVelocity(b,{x:vx,y:vy});if(k>3&&!UPRIGHT[k])Body.setAngularVelocity(b,.02);
  for(const q of flyers)q.main=false;flyers.push(f);active=f;ready=false;oldDots=dots;dots=[];twang=1;
  say(SLING.x+30,SLING.y-90,S.shots-qi===1&&state==='play'?line1('last'):k<4?line1('launch'):pickLine('prop'+k,'prop'+k,LINES.prop[k-4]),1.8);Sound.fx('launch');burst(SLING.x,SLING.y,14,[P.wing[0],'#fff'],4)}
function leave(f){if(f.dead)return;f.dead=true;if(f.glue)Composite.remove(engine.world,f.glue);Composite.remove(engine.world,f.body);flyers=flyers.filter(q=>q!==f);const p=f.body.position;burst(p.x,p.y,f.t==='fly'?14:5,[LINEUP[f.k||0].wing[0],'#fff'],4);if(f.t==='fly')puff(p.x,p.y,5)}
const canTrick=f=>f.t==='fly'&&f.uses>0&&(!f.landed||f.k===4||f.k===6||f.k===12||f.k===13);
/* Tricks never look at the pointer: whatever is in the air carries on the way it was already going */
const headingOf=f=>{const v=vel(f.body);return Math.hypot(v.x,v.y)>.6?Math.atan2(v.y,v.x):f.va-Math.PI/2};
function trick(){
  const f=[...flyers].reverse().find(canTrick);if(!f)return false;f.uses--;const p=f.body.position,b=f.body,g=Math.sqrt(S.g),a=headingOf(f);if(f.main)dots.push([p.x,p.y,9]);
  if(f.k===0){Body.setVelocity(b,{x:Math.cos(a)*11.5*g,y:Math.sin(a)*11.5*g});f.dash=1;burst(p.x,p.y,22,['#ff8ff0','#7de9ff','#fff'],6);Sound.fx('launch')}
  if(f.k===1){const v=vel(b),q0=Math.atan2(v.y,v.x),s=Math.max(6.6*g,Math.hypot(v.x,v.y)*1.1);for(let i=0;i<6;i++){const q=q0+(i-2.5)*.17,n=Bodies.circle(p.x+Math.cos(q)*28,p.y+Math.sin(q)*28,14,{collisionFilter:{group:-7,category:1,mask:4294967295},density:.006,restitution:.35,friction:.2,frictionAir:0}),o={t:'ball',body:n,age:0,trail:[]};n.G=o;Composite.add(engine.world,n);Body.setVelocity(n,{x:Math.cos(q)*s,y:Math.sin(q)*s});flyers.push(o)}burst(p.x,p.y,34,['#fff','#c9ccff','#ff9bdc'],8);Sound.fx('glitter')}
  if(f.k===2){blast(p.x,p.y,190,8,f);for(let i=0;i<4;i++)ring(p.x,p.y,190-i*35,i%2?'#5dff9e':'#b06bff',i*.05);if(!calm)shake=12;Sound.fx('bass');say(p.x,p.y-60,'WUB.',1)}
  if(f.k===3){const v=vel(b),q=Math.max(7*g,Math.min(10*g,Math.hypot(v.x,v.y)));f.fire=true;f.phoenix=50;f.dir=Math.max(-.5,Math.min(.42,a));Body.setVelocity(b,{x:Math.cos(f.dir)*q,y:Math.sin(f.dir)*q});for(let i=0;i<50;i++)flame(p.x+(Math.random()-.5)*70,p.y+(Math.random()-.5)*60,7);ring(p.x,p.y,150,'#ff9a2e');ring(p.x,p.y,90,'#fff3c4',.06);say(p.x,p.y-90,line1('phoenix'),1.5);Sound.fx('fire');Sound.fx('launch')}
  if(f.k===4){explode({x:p.x,y:p.y,rad:160,pow:7.5,col:'#ffffff'});for(let i=0;i<40&&parts.length<1100;i++){const q=i/40*TAU,s=4+Math.random()*6;parts.push({x:p.x,y:p.y,vx:Math.cos(q)*s,vy:Math.sin(q)*s,l:1,d:.012,c:pick(['#fff','#c9ccff','#ff9bdc','#7dffea']),s:9,h:9,g:.1,rot:q,vr:.3,shard:'page'})}leave(f)}
  if(f.k===5)bassShot(f,f.dir??=a);
  if(f.k===6){f.grow=20;blast(p.x,p.y,130,3.5,f);ring(p.x,p.y,150,'#ff8fc8');Sound.fx('boing');say(p.x,p.y-90,'SHE LIVES!',1.4)}
  if(f.k===7){f.slam=true;Body.setAngle(b,0);Body.setAngularVelocity(b,0);Body.setVelocity(b,{x:0,y:12*g});puff(p.x,p.y-40,8);Sound.fx('launch')}
  if(f.k===8){f.rocket=70;f.dir=a;puff(p.x,p.y,8);Sound.fx('smash')}
  if(f.k===9){f.laser=85;Sound.fx('launch')}
  if(f.k===10){f.back=68;f.dir=a;f.age=0;Sound.fx('launch');for(let i=0;i<3;i++)ring(p.x,p.y,60+i*26,LED[i],i*.05)}
  if(f.k===11){const v=vel(b),n=Bodies.circle(p.x,p.y+34,15,{collisionFilter:{group:-7,category:1,mask:4294967295},density:.004,frictionAir:0}),o={t:'ball',egg:1,bomb:true,body:n,age:0,trail:[]};n.G=o;Composite.add(engine.world,n);Body.setVelocity(n,{x:v.x*.35,y:Math.max(v.y,0)+4*g});flyers.push(o);Body.setVelocity(b,{x:v.x*1.04,y:v.y-2.2*g});burst(p.x,p.y+20,26,LED,6);Sound.fx('squish');say(p.x,p.y-70,line1('poop'),1.4)}
  if(f.k===12){if(f.landed)f.fuse=1;else{f.stick=true;burst(p.x,p.y,16,['#ffb52e','#ffe08a'],4);Sound.fx('squish')}}
  if(f.k===13){Body.setDensity(b,.0075);b.restitution=.05;const v=vel(b);f.heavy=true;Body.setVelocity(b,{x:v.x*1.2,y:v.y*1.2+(f.landed?0:.6)});ring(p.x,p.y,90,'#1a1230');burst(p.x,p.y,20,LED,5);Sound.fx('clunk')}
  if(f.k===15){f.spear=21;f.dir=a;Sound.fx('squish');say(p.x,p.y-70,line1('spear'),1.8)}
  if(f.k===16){const s=Math.max(8.4*g,Math.hypot(vel(b).x,vel(b).y)*1.35);for(const d of[-1,1]){const n=Bodies.circle(p.x+Math.cos(a)*30-Math.sin(a)*d*15,p.y+Math.sin(a)*30+Math.cos(a)*d*15,14,{collisionFilter:{group:-7,category:1,mask:4294967295},density:.0085,restitution:.2,friction:.4,frictionAir:0}),o={t:'ball',junk:'wboot',body:n,age:0,trail:[]};n.G=o;Composite.add(engine.world,n);Body.setVelocity(n,{x:Math.cos(a)*s,y:Math.sin(a)*s});flyers.push(o)}burst(p.x,p.y,34,['#ff9be6','#fff3b0','#fff'],7);Sound.fx('glitter');say(p.x,p.y-70,line1('kick'),1.8)}
  if(f.k===14){f.dump=42;Sound.fx('clunk');puff(p.x,p.y,5);say(p.x,p.y-70,line1('bucket'),1.8)}
  return true}
function bassShot(f,a){const p=f.body.position,ux=Math.cos(a),uy=Math.sin(a),L=330,v=vel(f.body);
  for(const o of[...blocks,...kills]){if(o.dead)continue;const q=o.body.position,dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1;if(d>L||(dx*ux+dy*uy)/d<.84)continue;const k=1-d/L*.6;if(!o.body.isStatic){const w=vel(o.body),s=7*k/Math.max(.7,Math.sqrt(o.body.mass/4));Body.setVelocity(o.body,{x:w.x+ux*s,y:w.y+uy*s-.6})}if(o.t==='kill'&&d<L*.7)convert(o);else if(o.max){o.hp-=12*k;if(o.type==='speaker'&&!o.sung){o.sung=1;o.sing=16;o.aim=a}if(o.hp<=0&&!o.sing)later.push(()=>smash(o))}}
  Body.setVelocity(f.body,{x:v.x*.9,y:v.y*.9});waves.push({x:p.x,y:p.y,a,age:0});if(!calm)shake=Math.max(shake,8);Sound.fx('bass')}
/* fire that means it: everything near catches, whatever it is made of */
function scorchAll(x,y,rad,hurt=0){for(const o of blocks){const n=o.body.bounds,d=Math.hypot(Math.max(n.min.x-x,0,x-n.max.x),Math.max(n.min.y-y,0,y-n.max.y));if(d<rad){ignite(o);if(o.type==='boomer'&&!o.fuse)o.fuse=14;heatUp(o);if(hurt&&o.max&&!BURNS.has(o.type)){o.hp-=hurt;if(o.hp<=0)later.push(()=>smash(o))}}}for(const k of kills)if(Math.hypot(k.body.position.x-x,k.body.position.y-y)<rad+14)convert(k)}
function oddities(f){const b=f.body,p=b.position;
  if(f.phoenix>0){f.phoenix--;if(f.landed)f.phoenix=0;else{const v=vel(b),g=Math.sqrt(S.g);Body.setVelocity(b,{x:v.x,y:v.y-G_FLY*S.g*.86});for(let i=0;i<3;i++)flame(p.x-v.x*2+(Math.random()-.5)*60,p.y-v.y*2+(Math.random()-.5)*50,4);if(f.phoenix%3===0)scorchAll(p.x,p.y,28,1);
    if(f.phoenix%24===12){const n=Bodies.circle(p.x,p.y+34,11,{collisionFilter:{group:-7,category:1,mask:4294967295},density:.003,frictionAir:0}),o={t:'ball',ember:1,body:n,age:0,trail:[]};n.G=o;later.push(()=>{Composite.add(engine.world,n);flyers.push(o)});Body.setVelocity(n,{x:v.x*.5,y:4*g});Sound.fx('pop')}}}
  if(f.spear>0){f.spear--;if(f.spear%7===0){const q=f.dir,s=11*Math.sqrt(S.g),n=Bodies.circle(p.x+Math.cos(q)*30,p.y+Math.sin(q)*30,12,{angle:q+Math.PI/2,collisionFilter:{group:-7,category:1,mask:4294967295},density:.0065,friction:.4,frictionAir:0}),o={t:'ball',junk:'pickle',body:n,age:0,trail:[]};n.G=o;later.push(()=>{Composite.add(engine.world,n);flyers.push(o)});Body.setVelocity(n,{x:Math.cos(q)*s,y:Math.sin(q)*s});burst(p.x,p.y,9,['#8fce5a','#d8ff3e','#fff'],5);Sound.fx('launch')}}
  if(f.dump>0){f.dump--;if(f.dump%7===0){const v=vel(b),n=Bodies.circle(p.x+(Math.random()-.5)*16,p.y+32,12,{collisionFilter:{group:-7,category:1,mask:4294967295},density:.0055,friction:.4,frictionAir:0}),o={t:'ball',junk:JUNK[f.dump/7%JUNK.length],body:n,age:0,trail:[]};n.G=o;later.push(()=>{Composite.add(engine.world,n);flyers.push(o)});Body.setVelocity(n,{x:v.x*.7,y:Math.max(v.y,0)+4.5*Math.sqrt(S.g)});for(let i=0;i<4;i++)jet(p.x,p.y+20,i%2?'#ff7a1a':'#ffd0a0',3);Sound.fx('pop')}}
  if(f.grow>0){f.grow--;Body.scale(b,1.042,1.042);f.sc*=1.042}
  if(f.rocket>0){f.rocket--;const v=vel(b),a=f.dir;if(f.landed)f.rocket=0;else Body.setVelocity(b,{x:v.x*.92+Math.cos(a)*.85,y:v.y*.92+Math.sin(a)*.85});for(let i=0;i<3;i++)if(parts.length<1100)parts.push({x:p.x-v.x*3,y:p.y-v.y*3,vx:-v.x*.3+(Math.random()-.5)*2,vy:-v.y*.3+(Math.random()-.5)*2,l:1,d:.03,c:pick(['#fff','#ffe9a8']),s:5+Math.random()*5,g:.06})}
  if((f.k===8||f.k===16)&&!f.landed){const v=vel(b);if(Math.hypot(v.x,v.y)>1){Body.setAngle(b,Math.atan2(v.y,v.x)+Math.PI/2);Body.setAngularVelocity(b,0)}}
  if(f.back>0){f.back--;if(f.landed)f.back=0;else{const v=vel(b);Body.setVelocity(b,{x:v.x-Math.cos(f.dir)*.2,y:v.y-Math.sin(f.dir)*.2-G_FLY*S.g+.012});Body.setAngularVelocity(b,-.2)}}
  if(f.fuse>0&&--f.fuse===0){if(f.glue)Composite.remove(engine.world,f.glue);explode({x:p.x,y:p.y,rad:185,pow:8.5,col:'#ffb52e'});for(let i=0;i<34;i++)jet(p.x,p.y,i%3?'#ffb52e':'#ffe08a',8);say(p.x,p.y-60,line1('cheese'),1.6);leave(f);return}
  if(f.laser>0){f.laser--;f.still=0;const v=vel(b);const dr=Math.hypot(v.x,v.y)>2.4||f.landed?.965:1;Body.setVelocity(b,{x:v.x*dr,y:v.y*dr-(f.landed?G_FALL:G_FLY)*S.g});Body.setAngularVelocity(b,.036);f.beams=[];
    for(let i=0;i<3;i++){const a=b.angle+i*TAU/3,e={x:p.x+Math.cos(a)*155,y:Math.min(GROUND,p.y+Math.sin(a)*155)};f.beams.push(e);for(const h of Query.ray([...blocks,...kills].map(o=>o.body),p,e,4)){const o=(h.body||h.bodyA).parent.G;if(!o||o.dead)continue;if(o.t==='kill')convert(o);else if(o.type==='disco'){if(!o.lit){Sound.fx('glitter');say(o.body.position.x,o.body.position.y-60,'OOH, SHINY.',1.3)}o.lit=26}else if(o.max){o.hp-=.5;if(ticks%4===0)burst(o.body.position.x,o.body.position.y,1,['#ff2e7e','#fff'],5);if(o.hp<=0)smash(o)}}}}else f.beams=null}

/* ---------- Particles and speech ---------- */
const say=(x,y,text,ttl)=>{bubbles=bubbles.filter(b=>Math.hypot(b.x-x,b.y-y)>90);bubbles.push({x,y,text,ttl:ttl*1.3,age:0});if(bubbles.length>2)bubbles.shift()};
const ring=(x,y,r,col,wait=0)=>rings.push({x,y,r,col,age:-wait}), room=()=>parts.length<1000;
function burst(x,y,n,cols,sp,spread=8){for(let i=0;i<n&&room();i++){const a=Math.random()*TAU,s=Math.random()*sp;parts.push({x:x+(Math.random()-.5)*spread*2,y:y+(Math.random()-.5)*spread*2,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.4,l:1,d:.012+Math.random()*.02,c:pick(cols),s:2+Math.random()*4,g:.08})}}
function flame(x,y,sp=1.5){if(room())parts.push({x,y,vx:(Math.random()-.5)*sp,vy:-1-Math.random()*sp,l:1,d:.03+Math.random()*.02,c:Math.random()>.4?'#ff6a1f':'#ffd23e',s:16+Math.random()*14,g:-.03,fire:1})}
function puff(x,y,n){for(let i=0;i<n&&room();i++){const a=Math.random()*TAU;parts.push({x:x+Math.cos(a)*14,y:y+Math.sin(a)*14,vx:Math.cos(a)*1.8,vy:Math.sin(a)*1.8-.5,l:1,d:.026+Math.random()*.012,c:'#fff4fb',s:14+Math.random()*16,g:-.01,puff:1})}}
function jet(x,y,c,pow){if(room())parts.push({x,y,vx:(Math.random()-.5)*4,vy:-pow*(.4+Math.random()*.8),l:1,d:.011,c,s:4+Math.random()*5,g:.16})}
function shards(b,v){const n=Math.min(14,5+b.w*b.h/900|0),c=Math.cos(b.body.angle),s=Math.sin(b.body.angle);for(let i=0;i<n&&room();i++){const u=(Math.random()-.5)*b.w,q=(Math.random()-.5)*b.h,long=b.type==='wood'||b.type==='truss';parts.push({x:b.body.position.x+u*c-q*s,y:b.body.position.y+u*s+q*c,vx:v.x*.5+(Math.random()-.5)*6,vy:v.y*.4-Math.random()*4.5,l:1,d:.007+Math.random()*.008,c:i%4?DEBRIS[b.type]:'#ffffff',s:7+Math.random()*9,h:long?4:5+Math.random()*7,g:.11,rot:Math.random()*TAU,vr:(Math.random()-.5)*.35,shard:b.type==='book'||b.type==='roll'?'page':'chip'})}}
const won=(()=>{try{return new Set(JSON.parse(localStorage.getItem('stf-won'))||[])}catch{return new Set()}})();
/* Burn night: once the buzzkills give up, whatever you fling lights him. If you don't, somebody will */
function manParty(dt){if(manT){const was=manT;manT+=dt;
    // fireworks out of his chest first, then the fuel goes up, then he does
    if(manT<8&&Math.floor(manT*2.2)>Math.floor(was*2.2)){const x=590+(Math.random()-.5)*150;rockets.push({x,y:520,v:11+Math.random()*7,c:pick(LED),l:24+Math.random()*26})}
    for(const[at,x,y,r]of[[2.2,590,690,1.2],[4.6,560,470,1.5],[6.4,620,380,1.5]])if(was<at&&manT>=at){whams.push({x,y,q:r,age:0,a:Math.random()*TAU,c:'#ff7a1f'});ring(x,y,380,'#ffb03e');puff(x,y,10);for(let i=0;i<34;i++)jet(x+(Math.random()-.5)*90,y,i%3?'#ff8a2a':'#ffe27a',13);Sound.fx('boom');if(!calm)shake=13}
    if(manT>.6&&manT<11&&ticks%5===0)parts.push({x:590+(Math.random()-.5)*190,y:640-Math.random()*300,vx:(Math.random()-.5)*2,vy:-2.4-Math.random()*2.4,l:1,d:.006,c:pick(['#ffd23e','#ff9a3e','#ff5a1a']),s:3+Math.random()*4,g:-.012});
if(manT>8.2&&manT-dt<=8.2){shake=calm?0:18;Sound.fx('cheer');burst(590,640,150,['#ffd23e','#ff7a1f','#fff'],13,150)}return}
  const f=flyers.find(f=>f.t==='fly'&&Math.abs(f.body.position.x-590)<95&&f.body.position.y>300);if(partyT>5&&!f&&ready&&!hop&&!pull&&!release)fire(6.2,-2.6);
  if(f||partyT>9){manT=.01;Sound.fx('fire');Sound.fx('cheer');ring(590,560,420,'#ffb03e');ring(590,560,640,'#ffffff',.12);whams.push({x:590,y:560,q:1.5,age:0,a:.3,c:'#ff7a1f'});if(!calm)shake=16;show('BURN, YOU BEAUTIFUL BASTARD','Nine months of carpentry. Eleven minutes of fire. Worth it.',{ttl:4.5})}}
let shown=false,shownAt=0;
function theDrop(){state='party';huntWin();WINS[S.id]=(WINS[S.id]||0)+1;store.set('stf-wins',WINS);shown=false;won.add(S.id);try{localStorage.setItem('stf-won',JSON.stringify([...won]))}catch{}naked=true;ring(1120,620,760,'#ffffff');if(!calm)shake=16;
  for(const d of dancers)for(let i=0;i<6;i++)parts.push({x:d.tx,y:760,vx:(Math.random()-.5)*6,vy:-5-Math.random()*6,l:1,d:.007,c:KILLS[d.kind].coat,s:20,h:13,g:.11,rot:0,vr:(Math.random()-.5)*.3,shard:'page'});
  say(1000,690,line1('drop'),3);if(S.id==='man')show('NOW LIGHT HIM','Fling something at the big wooden fellow.',{ttl:4.5});else show(line1('win'),line1('winSub'),{ttl:4.5});partyT=0;chatAt=1.6;closeup=null;if(!calm&&S.id!=='man'&&(left()>0||si<5)&&dancers.length&&(--untilClose<=0||si<5)){untilClose=2+(Math.random()*2|0);const D=[...dancers].sort(()=>Math.random()-.5);closeup={a:D[0],b:D[0],said:0};closeup.a.move=3;chatAt=99}for(const b of blocks)if(b.rope)snap(b);
  for(const b of blocks)if(!b.body.isStatic&&b.type!=='float'&&b.type!=='raft'){Body.setVelocity(b.body,{x:(Math.random()-.4)*6,y:-5-Math.random()*5});Body.setAngularVelocity(b.body,(Math.random()-.5)*.25)}
  burst(1100,600,160,LED,14,200);Sound.fx('cheer');$('next').classList.add('hot')}

/* ---------- One tick (1/60 s) ---------- */
function forces(){
  for(const k of kills)if(k.role==='pru'){const v=vel(k.body);if(v.y>1.5)Body.setVelocity(k.body,{x:v.x,y:v.y*.9+.1})}
  const push=(b,x,y)=>Body.applyForce(b,b.position,{x:x*b.mass*F,y:y*b.mass*F});
  for(const f of flyers)if(!f.landed)push(f.body,wind,-(G_FALL-G_FLY)*S.g);
  for(const z of zones)for(const o of[...blocks,...kills,...flyers]){const b=o.body,p=b.position;if(!b.isStatic&&p.x>z.x0&&p.x<z.x1&&p.y>z.y0&&p.y<z.y1){const k=o.t==='fly'||o.t==='ball'?1:.12;push(b,z.fx*k,z.fy*k)}}
  for(const w of wells)for(const f of flyers){const p=f.body.position,dx=w.x-p.x,dy=w.y-p.y,d=Math.hypot(dx,dy);if(!f.landed&&d<w.r&&d>20)push(f.body,dx/d*w.pull*(1-d/w.r*.6),dy/d*w.pull*(1-d/w.r*.6))}
  for(const o of seesaws){const b=o.body;Body.setAngularVelocity(b,Body.getAngularVelocity(b)*.97-b.angle*.0016)}
  if(pool)for(const o of[...blocks,...kills,...flyers]){const b=o.body;if(b.isStatic||b.position.x<pool.x0||b.position.x>pool.x1)continue;const h=b.bounds.max.y-b.bounds.min.y,d=clamp((b.bounds.max.y-pool.y)/h,0,1);if(!d)continue;const v=vel(b);push(b,-v.x*.03*d,-G_FALL*S.g*d*(o.type==='raft'?4.4:1.06)-v.y*.06*d);if(o.type==='raft')Body.setAngularVelocity(b,Body.getAngularVelocity(b)*.93-b.angle*.004)}}
// Moving platforms advance once per sub-step, so riders are carried at the right speed
function machinery(h){const T=(ticks-1+h)/60;
  for(const o of blocks){if(o.turn)Body.setAngle(o.body,T*60*o.turn,true);if(o.home!=null)Body.setPosition(o.body,{x:o.home+Math.sin(T*o.rate+(o.ph||0))*o.sway,y:o.body.position.y},true);if(o.homeY!=null)Body.setPosition(o.body,{x:o.body.position.x,y:o.homeY+Math.sin(T*o.rate+(o.ph||0))*o.bob},true)}
  if(wheel){wheel.a=T*60*.0028;for(const o of wheel.seats){const a=o.a+wheel.a;Body.setPosition(o.body,{x:wheel.cx+Math.cos(a)*wheel.r,y:wheel.cy+Math.sin(a)*wheel.r},true)}}}
function step(){
  coachStep();const dt=1/60;if(scene){time+=dt;scene.t+=dt;INTERLUDES[scene.k].step?.(dt);if(scene&&scene.t>scene.d)nextScene();return}if(look>0)look-=dt;time+=dt;ticks++;wind=S.wind?Math.sin(time*.33)*(S.storm?.007:.004):0;
  for(const o of blocks){if(o.spin)Body.setAngularVelocity(o.body,o.spin);if(o.sq)o.sq=o.sq>.1?o.sq*.88:0}
  if(release){release.t++;const a=release.w*release.t;if(a>=Math.PI/2){const r=release;release=null;fire(r.vx,r.vy)}else{release.x=SLING.x+release.dx*Math.cos(a);release.y=SLING.y+release.dy*Math.cos(a)}} // the band is a spring: a quarter cosine to rest
  // next in line hops up once the last one has done her damage
  if(!ready&&!release&&(!active||active.dead||(active.landed&&time-active.hitAt>1)||active.age>8)){active=null;if(!spent)qi++;if(cur()!=null){ready=true;hop=1;spent=false}else spent=true}
  if(hop>0)hop=Math.max(0,hop-dt/.45);twang*=.93;
  const due=booms.filter(o=>o.at<=ticks);booms=booms.filter(o=>o.at>ticks);due.forEach(explode);
  S.tick?.();for(let i=0;i<2;i++){machinery((i+1)/2);forces();Engine.update(engine,1000/120)}
  const q=later;later=[];q.forEach(f=>f());
  hype*=.97;
  for(const q of belts){q.now=q.speed*(q.rate?Math.sin(ticks/60*q.rate):1);q.run+=q.now;for(const o of[...blocks,...kills]){const b=o.body;if(!b.isStatic&&b.position.x>q.x0&&b.position.x<q.x1&&Math.abs(b.bounds.max.y-q.y)<7){const v=vel(b);Body.setVelocity(b,{x:v.x+(q.now-v.x)*.05,y:v.y})}}}
  for(const j of jets){const u=(ticks/60*j.rate+j.ph)%1;j.on=u<.5;j.warn=u>.86;if(j.on){if(!calm||ticks%2)flame(j.x+(Math.random()-.5)*20,j.y-Math.random()*20,3);if(parts.length)parts.at(-1).vy=-6-Math.random()*j.h/60;for(const f of flyers)if(!f.fire&&f.t==='fly'&&Math.abs(f.body.position.x-j.x)<34&&f.body.position.y<j.y&&f.body.position.y>j.y-j.h){f.fire=true;Sound.fx('fire');say(f.body.position.x,f.body.position.y-70,line1('toasty'),1.4)}}}
  if(portals.length)for(const f of flyers)if(!(f.tp>ticks))for(let i=0;i<portals.length;i++){const a=portals[i],p=f.body.position;if(Math.hypot((a.x-p.x)*1.5,a.y-p.y)<54){const z=portals[i^1];Body.setPosition(f.body,{x:z.x,y:z.y});f.tp=ticks+45;f.trail=[];ring(a.x,a.y,90,'#a06bff');ring(z.x,z.y,90,'#7dffea');burst(z.x,z.y,24,LED,6);Sound.fx('portal');break}}
  for(const b of[...blocks]){if(b.lit>0)sparkle(b);if(b.sing&&--b.sing===0&&!b.dead){bassShot(b,b.aim);if(b.hp<=0){smash(b);continue}}if(b.fuse&&--b.fuse===0){smash(b);continue}if(b.burn){b.burn+=2;const p=b.body.position,c=Math.cos(b.body.angle),s=Math.sin(b.body.angle),u=(Math.random()-.5)*b.w,v=(Math.random()-.5)*b.h;if(ticks%2)flame(p.x+u*c-v*s,p.y+u*s+v*c);
      if(b.burn%20===0){const n=b.body.bounds;for(const o of blocks)if(o!==b&&!o.burn&&Math.random()<(FUEL.has(o.type)?.5:.13)&&o.body.bounds.min.x<n.max.x+12&&o.body.bounds.max.x>n.min.x-12&&o.body.bounds.min.y<n.max.y+12&&o.body.bounds.max.y>n.min.y-12){ignite(o);heatUp(o)}for(const k of kills)if(b.burn>60&&Bounds.overlaps(k.body.bounds,{min:{x:n.min.x-5,y:n.min.y-5},max:{x:n.max.x+5,y:n.max.y+5}}))convert(k)}
      if(b.burn>260)smash(b)}
    if(b.chunk&&++b.chunk>700){puff(b.body.position.x,b.body.position.y,3);b.dead=true}
    if(b.dead||b.body.position.y>1400||Math.abs(b.body.position.x-800)>2300){b.dead=true;Composite.remove(engine.world,b.body);blocks=blocks.filter(z=>z!==b)}}
  for(const k of[...kills]){const p=k.body.position;if(Math.abs(k.body.angle)>1.1&&ticks>90&&k.role!=='zorb')k.down++;else k.down=0;if(pool&&p.x>pool.x0&&p.x<pool.x1&&p.y>pool.y-6){if(!k.wet)for(let i=0;i<26;i++)jet(p.x,pool.y,'#dffaff',8);k.wet++}if(gone(k)){k.lives=1;k.safe=0;convert(k)}else if(k.down>80||k.wet>30)convert(k)}
  for(const f of[...flyers]){f.age+=dt;const p=f.body.position,v=vel(f.body),s=Math.hypot(v.x,v.y);f.trail.push([p.x,p.y]);if(f.trail.length>(f.t==='fly'?22:9))f.trail.shift();
    if(f.t==='fly'){oddities(f);if(f.landed)Body.setAngularVelocity(f.body,Body.getAngularVelocity(f.body)*.97);if(f.main&&!f.landed&&ticks%6===0)dots.push([p.x,p.y,ticks%12?3:4.5]);
      const want=s>1.4&&!f.landed?Math.atan2(v.y,v.x)+Math.PI/2:s>1.4?f.body.angle:0;let d=(want-f.va)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;f.va+=d*.16;f.still=s<.6?(f.still||0)+1:0;if(f.fire&&ticks%2)flame(p.x,p.y,3);if(!f.landed&&Math.random()<.4)burst(p.x,p.y,1,[...LINEUP[f.k].wing,'#fff'],2)}
    if(f.still>120||f.age>(f.t==='fly'?15:6)||p.x>V.x1+150||p.x<V.x0-150||p.y>1100)leave(f)}
  for(const p of parts){p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=.985;if(p.vr){p.rot+=p.vr;if(p.shard==='page'){p.vy*=.95;p.vx+=Math.sin(p.rot*2)*.1}}p.l-=p.d;if(p.g>0&&p.y>GROUND+4){p.y=GROUND+4;p.vy*=-.35;p.vx*=.7}}parts=parts.filter(p=>p.l>0);
  for(const r of rings)r.age+=dt;rings=rings.filter(r=>r.age<.65);for(const w of whams)w.age+=dt;whams=whams.filter(w=>w.age<.4);for(const w of waves)w.age+=dt;waves=waves.filter(w=>w.age<.55);for(const b of bubbles)b.age+=dt;bubbles=bubbles.filter(b=>b.age<b.ttl);for(const d of dancers)d.t+=dt;
  if(state==='build'&&(dropIn-=dt)<=0)theDrop();
  if(state==='party'){if(ticks%18===0)rockets.push({x:350+Math.random()*1100,y:GROUND,v:12+Math.random()*4,c:pick(LED),l:36+Math.random()*16});if(ticks%30===0)for(const x of[620,1000])for(let i=0;i<8;i++){flame(x,GROUND-20,5);if(parts.length)parts.at(-1).vy=-6-Math.random()*7}}
  for(const r of rockets){r.y-=r.v;r.l--;if(r.l<0)for(let i=0;i<40&&room();i++){const a=i/40*TAU,s=5+Math.random()*2;parts.push({x:r.x,y:r.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,d:.014,c:i%3?r.c:'#ffffff',s:3.5,g:.05})}}rockets=rockets.filter(r=>r.l>=0);
  if(state==='play'&&time>grumbleAt&&kills.length&&(!active||active.landed)){if(bubbles.length){grumbleAt=time+1.5;return}grumbleAt=time+7+Math.random()*4;const k=pick(here());say(k.body.position.x,k.body.position.y-120,moan(k),2.4)}
  if(state==='play'&&spent&&kills.length){lostT+=dt;const fire=blocks.some(b=>b.burn),busy=fire||booms.length||flyers.some(canTrick)||blocks.some(b=>!b.body.isStatic&&!b.rope&&Math.hypot(vel(b.body).x,vel(b.body).y)>.6);if((lostT>1.6&&!busy)||lostT>(fire?9:5))lose()}
  if(state==='lost'){lostT+=dt;if(auto&&lostT>(tries>1?6:3.6)&&!trans&&$('map').hidden)fadeTo(()=>go(si,true),.9)}
  if(state==='party'){partyT+=dt;if(dancers.length&&partyT>chatAt){chatAt=partyT+2.3;const d=pick(dancers);say(d.tx,(chatAt/2.3|0)%2?690:636,line1('party'),2.6)}if(!shown&&!closeup&&partyT>(S.id==='man'?18.5:4.7)){shown=true;shownAt=partyT}if(S.id==='man')manParty(dt);if(auto&&shown&&partyT>shownAt+(mode==='hunt'?2.7:4.9)&&!trans&&$('map').hidden)fadeTo(()=>advance(si+1),S.id==='man'?3:1.6)}
  if(trans){trans.t+=dt;if(!trans.done&&trans.t>=trans.out){trans.done=true;trans.fn()}if(trans.t>trans.out+1.3)trans=null}
  if(msgT>0&&(msgT-=dt)<=0)$('msg').classList.remove('on');
  if(playing&&!flyby&&time>flyAt&&msgT<=0&&state!=='lost')flyby={k:Math.random()*LINEUP.length|0,s:line1('sky'),x:V.x0-60,y:Math.max(V.y0+115,105)+Math.random()*70};
  if(flyby&&!$('msg').classList.contains('on')){flyby.x+=1.35;if(flyby.x>V.x1+flyby.s.length*17.5+200){flyby=null;flyAt=time+12+Math.random()*12}}
  shake*=.88}

/* ---------- Winning, losing, moving on ---------- */
function show(title,sub,{btn,ttl=0}={}){$('msgT').textContent=title;$('msgS').textContent=sub;$('again').hidden=!btn;if(btn)$('again').textContent=btn;$('msg').classList.add('on');msgT=ttl;$('skip').hidden=!(state==='lost'&&tries>1)}
function lose(T,U){state='lost';lostT=0;Sound.fx('womp');const n=kills.length;show(T||line1('lose'),U||(n===1?'One buzzkill is still sober. ':n+' buzzkills are still sober. ')+line1('loseSub'),{btn:auto?'':line1('again')});$('reset').classList.add('hot');const k=pick(here());say(k.body.position.x,k.body.position.y-120,moan(k),3)}
function fadeTo(fn,out){trans={fn,out,t:0,done:false}}

/* ---------- Drawing ---------- */
/* Buzzkills watch whatever is in the air, or the sling while you pull, and panic when it gets close */
function gaze(b){const p=active&&!active.dead?active.body.position:pull||SLING,dx=p.x-b.position.x,dy=p.y-b.position.y,d=Math.hypot(dx,dy)||1,fly=active&&!active.dead&&!active.landed;return[dx/d,dy/d,fly?clamp(1.7-d/330,0,1):0]}
function danceMove(c,m,beat,q){if(q<1)return;const s=Math.sin(beat*Math.PI),b=beat%4;
  if(m===1)c.scale(Math.cos(beat*Math.PI*.5)||.05,1);if(m===2)c.translate(s*34,0);if(m===3){c.translate(0,8);c.rotate(s*.45)}if(m===4)c.translate(0,-Math.abs(s)*46);
  if(m===5){c.translate(0,38);c.rotate(Math.sin(beat*TAU)*.22);c.translate(0,-38)}if(m===6&&b<1){c.translate(0,-Math.sin(b*Math.PI)*95);c.rotate(-b*TAU)}if(m===7){c.translate(Math.sin(beat*.4)*90,0);c.scale(1,1-Math.abs(s)*.16)}}
/* Full retina sharpness, unless this machine can't keep up: then step the resolution down a little at a time */
let sharp=1,slowN=0,slowT=0,before=0,paced=false;
function pace(ms){if(paced||!playing||ms>200||document.hidden){slowN=slowT=0;return}slowT+=ms;if(++slowN<90)return;const avg=slowT/slowN;slowN=slowT=0;
  if(before&&avg>before*.9){sharp=1;paced=true;resize();return} // fewer pixels didn't help: the screen itself is capped (low power mode), so stay sharp
  if(avg>23&&sharp>.5){before=avg;sharp=Math.max(.5,sharp-.25);resize()}else before=0}
function resize(){const d=Math.max(1,Math.min(2,devicePixelRatio||1)*sharp),w=innerWidth,h=innerHeight;cv.width=w*d;cv.height=h*d;const s=Math.min(w/1600,h/900);V={s,d,ox:(w-1600*s)/2,oy:h-900*s};V.x0=-V.ox/s;V.x1=1600+V.ox/s;V.y0=-V.oy/s;V.y1=900;still=null}
/* On arrival the camera starts on the far side, so you see the target first, then eases back to the sling */
let look=0;const LOOK=3.4;
/* After a win with throws to spare, now and then the camera pushes in on somebody dancing in their boxers, then on a friend */
let closeup=null,untilClose=1;const ease=q=>{q=clamp(q,0,1);return q*q*(3-2*q)};
function zoomIn(s,ox,oy){const C=closeup,t=partyT;if(!C||state!=='party'||t<2.2)return[s,ox,oy];
  if(t<2.5)$('msg').classList.remove('on');if(t>6.9){closeup=null;partyT=Math.max(partyT,6.9);chatAt=t+.8;return[s,ox,oy]}
  if(!C.said&&t>2.7){C.said=1;bubbles=[];say(C.a.tx,668,line1('closeup'),3);bubbles[0].wide=400}
  const e=ease((t-2.2)/.8)*(1-ease((t-6.1)/.8)),z=s*(1+1.35*e),x=C.a.tx+(C.b.tx-C.a.tx)*ease((t-4.2)/.6),w=innerWidth,h=innerHeight;
  const tx=clamp(w/2-x*z,w-V.x1*z,-V.x0*z),ty=Math.max(h*.56-730*z,h-V.y1*z);
  return[z,ox+(tx-ox)*e,oy+(ty-oy)*e]}
function pose(c,m=V.d){const q=clamp(look/2,0,1),e=q*q*(3-2*q),w=innerWidth,s=V.s*(1+.34*e),ox=V.ox+(w/2-1003*s-V.ox)*e,oy=innerHeight-900*s+(V.oy-(innerHeight-900*V.s))*(1-e),[Z,X,Y]=zoomIn(s,ox,oy);c.setTransform(Z*m,0,0,Z*m,X*m,Y*m)}
/* Whose side is whose: a glowing dance floor for us, a beige office carpet and a rope for them */
function sides(c,beat){
  camp(c,beat,time,si);
  const L=V.x0-10,e=402;rr(c,L,GROUND-2,e-L,30,6,'#1a0a35');for(let i=0,x=L+6;x<e-26;x+=34,i++)rr(c,x,GROUND+2,30,14,3,LED[(i+Math.floor(beat))%5]+(i%2?'cc':'66'));line(c,[[L,GROUND-1],[e-5,GROUND-1]],'#ff9bdc',4);
  rr(c,772,GROUND-1,V.x1-762,15,0,'#a59c8e');line(c,[[772,GROUND],[V.x1+10,GROUND]],'#d6cfc2',3);for(let x=790;x<V.x1;x+=44)line(c,[[x,GROUND+5],[x+20,GROUND+11]],'#8c8375',2);
  nofun(c,si);litter(c,si,time);
  for(const x of[752,782]){line(c,[[x,GROUND+8],[x,GROUND-52]],'#6f6a74',6);circ(c,x,GROUND-54,6,'#c9c3b6')}c.strokeStyle='#8f3b46';c.lineWidth=6;c.beginPath();c.moveTo(752,GROUND-46);c.quadraticCurveTo(767,GROUND-22,782,GROUND-46);c.stroke()}
/* Where this shot will go: the same sums as the flight itself, up to the first thing in the way */
function arc(){const v=launchV(),g=G_FLY*S.g,P=[[SLING.x,SLING.y]],cuts=[];let tp=0,x=SLING.x,y=SLING.y,vx=v.x,vy=v.y,hit=null;
  for(let i=0;i<600&&!hit;i++){vy+=g;if(S.wind)vx+=Math.sin((time+i/60)*.33)*(S.storm?.007:.004);
    for(const z of zones)if(x>z.x0&&x<z.x1&&y>z.y0&&y<z.y1){vx+=z.fx;vy+=z.fy}
    for(const w of wells){const dx=w.x-x,dy=w.y-y,d=Math.hypot(dx,dy),k=w.pull*(1-d/w.r*.6);if(d<w.r&&d>20){vx+=dx/d*k;vy+=dy/d*k}}
    x+=vx;y+=vy;if(i>=tp)for(let n=0;n<portals.length;n++){const a=portals[n];if(Math.hypot((a.x-x)*1.5,a.y-y)<54){const z=portals[n^1];x=z.x;y=z.y;tp=i+45;cuts.push(P.length);break}}
    P.push([x,y]);if(y>GROUND-R||x>V.x1+60||x<V.x0-60)break;if(x>SLING.x+70)for(const o of[...blocks,...kills]){const b=o.body.bounds;if(x>b.min.x-R&&x<b.max.x+R&&y>b.min.y-R&&y<b.max.y+R&&Query.collides(ghostAt(x,y),[o.body]).length){hit=o;break}}}
  return{P,hit,cuts}}
const ghost=Bodies.circle(0,0,R-4),ghostAt=(x,y)=>{Body.setPosition(ghost,{x,y});return ghost};
function drawArc(c){const{P,hit,cuts}=arc();if(P.length<4||Math.hypot(launchV().x,launchV().y)<1.4)return;
  // normally just the start of the flight, fading out: direction and power, not where it lands
  if(!fullArc){const Q=P.slice(0,Math.min(38,cuts[0]??38)),z=Q[Q.length-1],fade=k=>{const g=c.createLinearGradient(...Q[0],...z);g.addColorStop(0,k);g.addColorStop(.45,k);g.addColorStop(1,k+'00');return g};
    line(c,Q,fade(INK),15);line(c,Q,fade('#ffffff'),9);c.save();c.setLineDash([26,22]);c.lineDashOffset=-time*110;line(c,Q,fade('#ff2ea6'),9);c.restore();return}
  const e=P[P.length-1];
  const L=[0,...cuts].map((n,i)=>P.slice(n,cuts[i]??P.length)).filter(l=>l.length>1);
  for(const l of L){line(c,l,INK,15);line(c,l,'#fff',9);c.save();c.setLineDash([26,22]);c.lineDashOffset=-time*110;line(c,l,'#ff2ea6',9);c.restore()}
  const on=hit&&hit.t==='kill',r=(on?30:22)+Math.sin(time*9)*3,k=on?'#ff3a2f':'#fff36b';for(const[w,q]of[[13,INK],[7,k]]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.arc(e[0],e[1],r,0,TAU);c.stroke()}circ(c,e[0],e[1],7,INK);circ(c,e[0],e[1],4.5,k)}
const launchV=()=>{const k=VMAX*Math.sqrt(S.g)/MAXPULL;return{x:(SLING.x-pull.x)*k,y:(SLING.y-pull.y)*k}};
const spot=i=>214-i*66;
const queued=(c,k,x,beat,i)=>{c.save();if(k<4){c.translate(x,GROUND-FEET*.86-Math.abs(Math.sin((beat+i*.25)*Math.PI))*5);c.scale(.86,.86);fairy(c,k,time+i,'dance',beat+i*.5)}else{const P=LINEUP[k];c.translate(x,GROUND-(P.h?P.h/2:P.r)*.9-3-Math.abs(Math.sin((beat+i*.25)*Math.PI))*4);c.scale(.9,.9);prop(c,k,time,beat)}c.restore()};
/* Everything built on the far side: tower, ropes, targets */
const pinken=(c,x,y,w,h)=>{c.save();c.globalCompositeOperation='color';c.fillStyle='#ff4fa6';c.fillRect(x,y,w,h);c.restore()};
function pieces(c,time,beat){
  if(wheel){const{cx,cy,r,a}=wheel;line(c,[[cx-120,GROUND],[cx,cy],[cx+120,GROUND]],'#3a1f55',17);line(c,[[cx-120,GROUND],[cx,cy],[cx+120,GROUND]],'#8f63d6',8);for(const o of wheel.seats){const p=o.body.position;line(c,[[cx,cy],[p.x,p.y-94]],LED[o.c],4)}for(const[q,w]of[[r,6],[r*.55,3]]){c.strokeStyle='#ffd98a';c.lineWidth=w;c.beginPath();c.arc(cx,cy-47,q,0,TAU);c.stroke()}for(let i=0;i<24;i++){const q=i/24*TAU+a;circ(c,cx+Math.cos(q)*r,cy-47+Math.sin(q)*r,4.5,(i+Math.floor(beat*2))%2?'#fff':'#ff3fa4')}circ(c,cx,cy-20,24,INK);circ(c,cx,cy-20,19,'#ff3fa4')}
  if(rampAt)for(const u of[-.4,0,.4]){const x=rampAt.x+u*rampAt.w,y=rampAt.y+u*rampAt.w*Math.tan(rampAt.ang);line(c,[[x,y],[x,GROUND]],'#5d6478',9)}
  for(const{p,o,d,w}of anchors){const b=o.body,x=b.position.x+Math.cos(b.angle)*d*w*.42,y=b.position.y+Math.sin(b.angle)*d*w*.42;line(c,[[x,y],[p.x,p.y]],'#fff',2);for(let i=0;i<3;i++){const bx=p.x+(i-1)*19,by=p.y-22-(i===1?18:0)+Math.sin(time*2+i)*3;c.fillStyle=LED[(i+d+1)%5];c.beginPath();c.ellipse(bx,by,17,21,0,0,TAU);c.fill();circ(c,bx-5,by-7,4,'#fff9')}}
  for(const b of blocks){if(b.rope){const q=b.rope.pointA,p=b.body.position,a=b.body.angle,e=[p.x+Math.sin(a)*b.h/2,p.y-Math.cos(a)*b.h/2];rr(c,q.x-30,q.y-14,60,16,3,'#3a3550');line(c,[[q.x,q.y],e],INK,6);c.setLineDash([8,7]);line(c,[[q.x,q.y],e],'#d5d8ea',4);c.setLineDash([])}
    c.save();if(b.type==='shroom')c.translate(b.cx,b.cy);else{c.translate(b.body.position.x,b.body.position.y);c.rotate(b.body.angle)}under(c,b);piece(c,b,time,beat);if(b.w)finish(c,b,time,beat);c.restore()}
  // somewhere that says it's all pink had better be all pink, whatever it's built of. Not the buzzkills: they're furious, and you need to see them
  if(S.pink)pinken(c,-1500,-1500,4600,3000);
  for(const k of kills){const b=k.body;c.save();c.translate(b.position.x,b.position.y);c.rotate(b.angle);GAZE=gaze(b);(k.role?ODDBODS[k.role].draw:target)(c,k.kind,time+k.kind,beat,k);GAZE=null;c.restore()}
}
/* Build venue i without disturbing the one being played */
function aside(i,f){const K=[si,S,tries,cast,spent,lostT,partyT,engine,blocks,kills,flyers,anchors,parts,rings,waves,bubbles,dancers,rockets,booms,later],K2=[pool,wheel,rampAt,zones,wells,portals,jets,belts,spans,seesaws,scorch,slowmo,hype,qi,ready,hop,active,pull,release,dots,oldDots,ticks,state,naked,closeup,still,grumbleAt,total,oddStage,oddKind],hot=$('next').classList.contains('hot'),was=S;
  Sound.quiet=true;cast=[];oddStage=null;const sg=STAGES[i].signs;load(i,true);try{f()}finally{Events.off(engine);[si,S,tries,cast,spent,lostT,partyT,engine,blocks,kills,flyers,anchors,parts,rings,waves,bubbles,dancers,rockets,booms,later]=K;[pool,wheel,rampAt,zones,wells,portals,jets,belts,spans,seesaws,scorch,slowmo,hype,qi,ready,hop,active,pull,release,dots,oldDots,ticks,state,naked,closeup,still,grumbleAt,total,oddStage,oddKind]=K2;Sound.quiet=false;$('next').classList.toggle('hot',hot)}}
function draw(){
  if(scene)return drawScene(ctx);
  const beat=Sound.beat(),hot=state==='party'&&!calm,c=ctx,A=VENUE_ART[S.art];
  const m=Math.min(V.d*1.34,4096/innerWidth),bw=Math.ceil(innerWidth*m),bh=Math.ceil(innerHeight*m);
  if(!still){still=document.createElement('canvas');still.width=bw;still.height=bh;const q=still.getContext('2d'),keep=look;look=0;pose(q,m);look=keep;A.still(q,V);horizon(q);glow(q,190,640,430,'#ffb36b',.3);glow(q,1160,560,620,'#ffffff',.14)}
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.imageSmoothingQuality='high';pose(c);if(shake>.5)c.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
  const T=calm?time*.4:time;c.drawImage(still,V.x0,V.y0,V.x1-V.x0,V.y1-V.y0);Wx.back(c,V,T,still);c.save();A.live(c,V,T,beat,hot,state==='party');c.restore();c.save();TOUCH[S.art]?.(c,V,T,beat);folk(c,T,beat,S,si);c.restore();
  if(flyby&&!$('msg').classList.contains('on')){const y=flyby.y+Math.sin(time*2)*6,w=flyby.s.length*17.2+46,x=flyby.x;line(c,[[x-20,y],[x-70,y]],'#fff',2);c.fillStyle='#fffaf0';c.strokeStyle='#1b0a35';c.lineWidth=5;c.beginPath();c.moveTo(x-70,y-27);for(let i=0;i<=14;i++)c.lineTo(x-70-w*i/14,y-27+Math.sin(time*3+i*.8)*2);for(let i=14;i>=0;i--)c.lineTo(x-70-w*i/14,y+27+Math.sin(time*3+i*.8)*2);c.closePath();c.fill();c.stroke();c.fillStyle='#1b0a35';c.font='800 27px "Avenir Next",sans-serif';c.textAlign='center';c.fillText(flyby.s,x-70-w/2,y+10,w-26);c.save();c.translate(x,y);c.scale(.72,.72);if(flyby.k<4||flyby.k===8||flyby.k===16)c.rotate(Math.PI/2);proj(c,flyby.k,time,'fly',beat);c.restore()}c.fillStyle=S.dim;c.fillRect(V.x0,V.y0,V.x1-V.x0,GROUND-V.y0);sides(c,beat);for(const[x,r]of scorch){c.globalAlpha=.4;ell(c,x,GROUND+7,r,9,'#14060c');ell(c,x,GROUND+7,r*.6,5,'#0a0208')}c.globalAlpha=1;rigs(c,time);for(const b of blocks)if(!b.body.isStatic)contact(c,b);for(const k of kills)contact(c,k);
  pieces(c,time,beat);rays(c);Wx.front(c,V,T);
  if(state!=='party')for(const k of kills){if(k.wait||k.high)continue;const p=k.body.position;const under=kills.some(q=>{const o=q.body.position;return q!==k&&Math.abs(o.x-p.x)<62&&p.y-o.y>60&&p.y-o.y<175});aimHere(c,p.x,Math.max(V.y0+70,p.y-(under?50:72)-k.tall),time+k.kind*.4,clamp(1/V.s,1,1.6)*(under?.55:1))}
  if(pool){const{x0,x1,y}=pool;c.fillStyle='#22b8d8b0';c.beginPath();c.moveTo(x0,GROUND);c.lineTo(x0,y);for(let x=x0;x<=x1;x+=11)c.lineTo(x,y+Math.sin(x*.05+time*3)*4);c.lineTo(x1,GROUND);c.fill();c.strokeStyle='#e4fdff';c.lineWidth=4;c.beginPath();for(let x=x0;x<=x1;x+=11)c.lineTo(x,y+Math.sin(x*.05+time*3)*4);c.stroke()}
  if(S.storm){const q=S.blind?state==='play'?clamp(.62-Math.sin(time*.8+1)*.72,.16,.985):.12:clamp(Math.sin(time*.75)*1.5-.25,0,.94);if(q>0){const g=c.createLinearGradient(430,0,860,0);g.addColorStop(0,'#fff7ea00');g.addColorStop(1,'#fff7ea');c.globalAlpha=q;c.fillStyle=g;c.fillRect(430,V.y0,V.x1-430,V.y1-V.y0);c.globalAlpha=1}}
  // you, watching, in whatever you're wearing by now
  if(playing){const h=state==='party'||state==='build',n=mode==='hunt'&&RUN?RUN.items.length:8;me(c,404,GROUND+4-(h&&!calm?Math.abs(Math.sin(beat*Math.PI))*14:0),1.05,T,h||active&&!active.landed?beat:0,h?Math.max(n,8):n);if(S.pink)pinken(c,345,GROUND-190,120,210)}
  // the queue: a fixed order, next one nearest the sling
  for(let i=3;i>=0;i--)if(kindAt(qi+1+i)!=null)queued(c,kindAt(qi+1+i),spot(i)-(hop>0?66*hop:0),beat,i);
  const tipL={x:SLING.x-32,y:SLING.y-14},tipR={x:SLING.x+32,y:SLING.y-14},loadedUp=ready||release,P=pull||release||(hop?{x:SLING.x-86*hop,y:SLING.y+155*hop*hop-Math.sin(hop*Math.PI)*90}:SLING);
  for(const[D,al]of[[oldDots,.45],[dots,1]])for(const q of D){c.globalAlpha=al;circ(c,q[0],q[1],q[2]*1.5+2.5,INK);circ(c,q[0],q[1],q[2]*1.5,D===dots?'#fff36b':'#fff')}c.globalAlpha=1;
  const slack=[SLING.x+Math.sin(time*60)*22*twang,SLING.y+2],band=loadedUp&&!hop?[P.x-(pull||release?12:0),P.y+8]:slack;
  line(c,[[tipR.x,tipR.y],[SLING.x,SLING.y+78],[SLING.x,GROUND]],'#2a1450',19);line(c,[[tipR.x,tipR.y],[SLING.x,SLING.y+78]],S.pink?'#ffb0d8':'#d8ff3e',11);glow(c,tipR.x,tipR.y,40,S.pink?'#ffb0d8':'#d8ff3e',.7);line(c,[[tipR.x,tipR.y],band],'#c42a7d',7);
  if(pull)drawArc(c);
  if(loadedUp){const k=cur();c.save();c.translate(P.x,P.y);if(k<4||k===8||k===16){if(pull)c.rotate(.55*(Math.atan2(SLING.y-pull.y,SLING.x-pull.x)+Math.PI/2));else if(release)c.rotate(Math.atan2(release.vy,release.vx)+Math.PI/2)}proj(c,k,time,release||hop?'fly':'sit',beat);c.restore()}
  line(c,[band,[tipL.x,tipL.y]],'#ff3fa4',7);line(c,[[tipL.x,tipL.y],[SLING.x,SLING.y+78]],S.pink?'#ff7ac0':'#7dffea',11);glow(c,tipL.x,tipL.y,40,S.pink?'#ff7ac0':'#7dffea',.7);for(let i=0;i<5;i++){const x=SLING.x+(i%2?7:-7),y=SLING.y+88+i*25;circ(c,x,y,9,S.pink?'#ff3f9c':LED[i]);circ(c,x,y,3.4,'#fff')}
  for(const f of flyers){const L=f.t==='fly'?LINEUP[f.k]:null,tr=f.trail,p=f.body.position;c.save();c.globalCompositeOperation='lighter';for(let i=1;i<tr.length;i++){c.globalAlpha=i/tr.length*.5;line(c,[tr[i-1],tr[i]],L?L.wing[i%2]:'#c9ccff',(L?18:8)*i/tr.length)}c.restore();c.save();c.translate(p.x,p.y);
    if(L){if(f.beams)for(const e of f.beams){const x=e.x-p.x,y=e.y-p.y;c.save();c.globalCompositeOperation='lighter';line(c,[[0,0],[x,y]],'#ff2e7e66',15);line(c,[[0,0],[x,y]],'#ff2e7e',6);line(c,[[0,0],[x,y]],'#fff',2);c.restore();glow(c,x,y,24,'#ff2e7e',1)}
      if(f.k<4){const up=Math.max(0,1-Math.abs(f.va%TAU)*1.6)*(f.landed?1:0);c.translate(0,-(FEET-R)*up);c.rotate(f.va);if(f.phoenix>0)phoenix(c,time,Math.min(1,f.phoenix/10,(52-f.phoenix)/8));fairy(c,f.k,time,f.landed?(f.still>70?'dance':'dizzy'):'fly',beat)}else{c.rotate(f.body.angle);c.scale(f.sc,f.sc);if(f.heavy){circ(c,0,0,32,INK);circ(c,0,0,30,'#2b2a4a');circ(c,-9,-12,9,'#ffffff55');for(const[u,w]of[[6,-9],[14,-4],[7,2]])circ(c,u,w,3.4,'#08061a')}else prop(c,f.k,time,beat);if(f.fuse){const u=f.fuse%10/10;glow(c,0,0,60,'#ff6a1f',u)}}}else if(f.ember){fireball(c,vel(f.body))}else if(f.egg){glow(c,0,0,44,'#ff8fe0',.8);ell(c,0,2,15,13,INK);ell(c,0,2,13,11,'#ff8fe0');circ(c,0,-9,7,'#ffb7ef');circ(c,2,-15,3.5,'#ffd1f6');for(let i=0;i<5;i++)circ(c,Math.cos(i*2.4+time*5)*9,Math.sin(i*2.4+time*5)*8,1.7,'#fff')}else if(f.junk){c.rotate(f.body.angle);bit(c,f.junk,17)}else mirror(c,14,time);c.restore()}
  for(const d of dancers){const q=Math.min(1,d.t/2.2),e=q*q*(3-2*q),x=d.x+(d.tx-d.x)*e,y=d.y+((naked?764:842)-d.y)*e-Math.sin(q*Math.PI)*150-Math.abs(Math.sin(beat*Math.PI))*8;c.save();c.translate(x,y);danceMove(c,d.move,beat,q);person(c,d.kind,time,true,beat+d.kind*.3,naked);c.restore()}
  for(const p of parts){if(p.fire)glow(c,p.x,p.y,p.s*(.5+p.l*.6),p.c,p.l*.8);else if(p.puff){c.globalAlpha=p.l*.75;circ(c,p.x,p.y,p.s*(1.5-p.l*.7),p.c)}else if(p.bit){c.save();c.globalAlpha=Math.min(1,p.l*3);c.translate(p.x,p.y);c.rotate(p.rot);bit(c,p.bit,p.s);c.restore()}else if(p.shard){c.save();c.globalAlpha=Math.min(1,p.l*2);c.translate(p.x,p.y);c.rotate(p.rot);const w=p.s,h=p.h;poly(c,p.shard==='page'?[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]:[[-w/2,-h/2],[w*.4,-h*.35],[w/2,h/2],[-w*.3,h*.4]],p.c);c.restore()}else{c.globalAlpha=p.l;c.fillStyle=p.c;c.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}}c.globalAlpha=1;
  for(const w of waves){const q=w.age/.55;for(let i=0;i<4;i++){const r=q*330-i*26;if(r<20)continue;c.globalAlpha=(1-q)*.9;c.strokeStyle=i%2?'#ff3fa4':'#7dffea';c.lineWidth=9-i;c.beginPath();c.arc(w.x,w.y,r,w.a-.57,w.a+.57);c.stroke()}}c.globalAlpha=1;
  for(const r of rockets)glow(c,r.x,r.y,18,r.c,1);
  // the flash: a ragged star, a hot middle, a few speed lines
  for(const w of whams){const k=w.age/.4,z=(26+w.q*62)*(.55+Math.sqrt(k)*.75);if(!calm)glow(c,w.x,w.y,z*2.5,'#fff3c4',(1-k)*(.4+w.q*.5));if(k<.55){const f=1-k/.55,st=(m,col)=>{const p=[];for(let i=0;i<18;i++){const a=w.a+i*TAU/18,d=z*m*(i%2?.5:i%4?.86:1.12);p.push([w.x+Math.cos(a)*d,w.y+Math.sin(a)*d])}poly(c,p,col)};c.globalAlpha=Math.min(1,f*2);st(1.1,INK);st(1,w.c);st(.68,'#ffe27a');st(.38,'#fff')}c.globalAlpha=1-k;for(let i=0;i<9;i++){const a=w.a+i*TAU/9+.2,d=z*(1.15+k*.9);line(c,[[w.x+Math.cos(a)*d,w.y+Math.sin(a)*d],[w.x+Math.cos(a)*(d+z*.5*(1-k)),w.y+Math.sin(a)*(d+z*.5*(1-k))]],i%2?'#fff':w.c,3+w.q*3)}c.globalAlpha=1}
  for(const r of rings)if(r.age>0){const q=r.age/.65;if(r.fill){if(q<.45)glow(c,r.x,r.y,r.r*(1.1+q),r.col,1-q/.45);continue}c.globalAlpha=1-q;c.strokeStyle=r.col;c.lineWidth=11*(1-q)+1;c.beginPath();c.arc(r.x,r.y,r.r*Math.sqrt(q),0,TAU);c.stroke()}c.globalAlpha=1;
  if(S.wind)for(let i=0;i<13;i++){const w=V.x1-V.x0,x=V.x0+(((i*211+time*(40+wind*9e3)*(1+i%3*.3))%w)+w)%w;glow(c,x,260+(i*97%560),70+i%4*30,'#ffe5b0',.13)}
  mob(c,V,beat,S,hot,hype,time);if(S.pink)pinken(c,V.x0,GROUND+14,V.x1-V.x0,V.y1-GROUND);Wx.lines(c,V,T);
  for(const b of bubbles){const a=Math.min(1,b.age*9,(b.ttl-b.age)*5);c.save();c.globalAlpha=a;c.font='700 21px "Avenir Next",sans-serif';const T=b.wide?wrap(c,b.text,b.wide):[b.text],up=(T.length-1)*26,w=Math.max(...T.map(s=>c.measureText(s).width))+28,x=clamp(b.x,V.x0+w/2+8,V.x1-w/2-8),y=Math.max(b.y-22,V.y0+90);rr(c,x-w/2-2.5,y-22.5-up,w+5,43+up,14,'#1b0a35');rr(c,x-w/2,y-20-up,w,38+up,12,'#fff');poly(c,[[x-8,y+16],[x+8,y+16],[x,y+29]],'#fff');c.fillStyle='#1b0a35';c.textAlign='center';T.forEach((s,i)=>c.fillText(s,x,y+7-up+i*26));c.restore()}
  if(COACH)coachDraw(c,time);else if(playing&&loadedUp&&!release&&!pull){const L=LINEUP[cur()];c.textAlign='left';c.font='700 20px "Avenir Next",sans-serif';const s=L.name+' '+L.trick,w=c.measureText(s).width;rr(c,V.x0+14,SLING.y-132,w+24,34,8,'#12062bd0');c.fillStyle='#fff';c.fillText(s,V.x0+26,SLING.y-109)}
  if(trans){const a=trans.done?1-(trans.t-trans.out)/1.3:trans.t/trans.out;c.setTransform(1,0,0,1,0,0);c.globalAlpha=clamp(a,0,1);c.fillStyle='#0a0418';c.fillRect(0,0,cv.width,cv.height);c.globalAlpha=1;pose(c)}
  const n=left(),label=(mode==='hunt'&&RUN?(S.id==='man'?'SAT':WEEK[dayAt(Math.min(RUN.total-1,RUN.stop-(RUN.phase==='play'?0:1)))].slice(0,3))+'. ':(si+1)+'. ')+S.name+(state==='party'?'':' · '+(n?n+' left':'none left'));if($('name').textContent!==label)$('name').textContent=label;
  if(scene)$('msg').classList.remove('on');
  if($('mycamp').hidden!==(mode!=='hunt'))$('mycamp').hidden=mode!=='hunt';
  $('bar').classList.toggle('away',!!(release||(active&&!active.landed)));
}

/* ---------- Input ---------- */
const where=e=>({x:(e.clientX-V.ox)/V.s,y:(e.clientY-V.oy)/V.s}), near=p=>Math.hypot(p.x-SLING.x,p.y-SLING.y)<(COACH?120:80);
function setPull(p){let dx=p.x-SLING.x,dy=p.y-SLING.y;const d=Math.hypot(dx,dy);if(d>MAXPULL){dx*=MAXPULL/d;dy*=MAXPULL/d}pull={x:SLING.x+dx,y:Math.min(SLING.y+dy,GROUND-30)}}
cv.addEventListener('pointerdown',e=>{if(scene){const Q=INTERLUDES[scene.k];if(Q.plays)Q.press(e);else if(scene.t>.7)nextScene();return}if(!playing||(trans&&!trans.done))return;if(look>0){look=Math.min(look,.5);return}if(closeup&&partyT>2.2){if(partyT>3&&partyT<6.1){if(partyT<4.2)closeup.b=closeup.a;closeup.said=2;partyT=6.1}return}const p=where(e);if(ready&&!hop&&!release&&near(p)){setPull(p);try{cv.setPointerCapture(e.pointerId)}catch{}}else if(!trick())poke(p)});
/* Nothing in the air? Then a click is a poke. Buzzkills complain, signs get swapped, everything else sparkles. */
function poke(p){if(active&&!active.dead&&!active.landed)return;const k=kills.find(q=>Math.hypot(q.body.position.x-p.x,q.body.position.y-p.y)<44);if(k)return say(k.body.position.x,k.body.position.y-120,moan(k),2.4);
  if(p.y>815){S.signs[clamp(Math.floor((p.x-V.x0)/(V.x1-V.x0)*5),0,4)]=line1('signs');Sound.fx('pop');hype=Math.max(hype,.4);return}burst(p.x,p.y,9,LED,3);Sound.fx('pop')}
cv.addEventListener('pointermove',e=>{const p=where(e);if(pull)setPull(p);else cv.style.cursor=ready&&near(p)?'grab':'default'});
cv.addEventListener('pointerup',()=>{if(!pull)return;const v=launchV(),p=pull;pull=null;if(Math.hypot(v.x,v.y)>1.4)release={x:p.x,y:p.y,dx:p.x-SLING.x,dy:p.y-SLING.y,vx:v.x,vy:v.y,t:0,w:VMAX*1.8/MAXPULL}});
cv.addEventListener('pointercancel',()=>pull=null);
function go(n,byFade){const again=(n+STAGES.length)%STAGES.length===si&&state!=='party'&&state!=='build'&&playing&&time>.5,was=state;if(!byFade)trans=null;
  load(n,again);Wx.enter();$('pick').hidden=true;Sound.world(S.song,S.tr,S.mood);if(!again){const n=$('tune');n.textContent=Sound.title()&&'♪ '+Sound.title();n.classList.remove('on');void n.offsetWidth;if(n.textContent)n.classList.add('on')}if(mode==='wander')store.set('stf-wander',S.id);$('map').hidden=true;$('reset').classList.remove('hot');
  if(again){if(was==='lost'&&byFade){$('again').hidden=true;msgT=1.6}else show('TAKE '+tries,line1('loseSub'),{ttl:2.4})}else{look=calm?0:LOOK;const A=arrive();if(A)show(...A,{ttl:3.8});else show(S.name,(DAYS[si]&&!byFade?DAYS[si]+'. ':'')+S.shots+' things to fling. '+(S.fresh.length&&si?'New toy: '+LINEUP[S.fresh[0]].name+' '+LINEUP[S.fresh[0]].trick+'.':line1('arrive')),{ttl:3.8})}}
$('mycamp').onclick=e=>{e.currentTarget.blur();if(!scene&&mode==='hunt'&&RUN)lookCamp()};
$('venues').onclick=e=>{openMap();e.currentTarget.blur()};
const toggle=(id,f)=>$(id).onclick=()=>{const v=$(id).getAttribute('aria-pressed')!=='true';$(id).setAttribute('aria-pressed',v);f(v);$(id).blur()};
$('auto').setAttribute('aria-pressed',auto);toggle('auto',v=>{auto=v;try{localStorage.setItem('stf-auto',v?'1':'0')}catch{}if(state==='lost')$('again').hidden=v,$('again').textContent=$('again').textContent||line1('again')});$('again').onclick=()=>go(si);
$('arc').setAttribute('aria-pressed',fullArc);toggle('arc',v=>{fullArc=v;try{localStorage.setItem('stf-arc',v?'1':'0')}catch{}});toggle('mute',v=>{Sound.mute(v);store.set('stf-mute',v)});if(store.get('stf-mute',false)){$('mute').setAttribute('aria-pressed',true);Sound.mute(true)}
$('reset').onclick=e=>{go(si);e.currentTarget.blur()};$('skip').onclick=()=>advance(si+1);$('next').onclick=e=>{advance(si+1);e.currentTarget.blur()};
/* off to Spotify: the game goes quiet until you're back, so the two don't play over each other */
{let away=false;$('hear').onclick=()=>{away=true;Sound.mute(true)};addEventListener('focus',()=>{if(away){away=false;Sound.mute($('mute').getAttribute('aria-pressed')==='true')}})}
const begin=f=>{Sound.start();$('gate').hidden=true;$('bar').hidden=$('hush').hidden=false;playing=true;f()};
RUN=store.get('stf-run',null);if(RUN&&RUN.v!==2)RUN=null;RUN??=lastYears();for(const k of['stf-kyle','stf-boxes'])try{localStorage.removeItem(k)}catch{}
/* the gate. Never been: pick somebody, you're in. Been before: one button, and they're standing next to it. */
const gateWho=(line,then)=>{$('blurb').textContent=line;$('starts').hidden=true;$('faces').replaceChildren(maker(()=>begin(then)));$('gate').classList.add('choosing');$('roam').hidden=!!RUN};
if(!RUN||!WHO)gateWho(RUN?'Whose camp is this? Over 18s only.':'Who are you? Over 18s only.',RUN?resume:newRun);
else{$('blurb').textContent=veteran(burnsBeen())[3];$('faces').replaceChildren(whoYouAre());
  $('go').textContent=RUN.phase==='end'?'Next year':RUN.phase==='burn'?'Back to Burn Night':'Carry on: '+WEEK[dayAt(Math.min(RUN.stop,RUN.total-1))].toLowerCase().replace(/^./,m=>m.toUpperCase());$('fresh').hidden=RUN.phase==='end'}
$('go').onclick=()=>begin(resume);$('swap').onclick=()=>gateWho('Be somebody else. The camp won\'t notice.',resume);$('roam').onclick=$('roam2').onclick=()=>begin(wander);
$('fresh').onclick=e=>{const b=e.currentTarget;if((LIFE.year>1||RUN?.items.length>4)&&!b.dataset.sure){b.dataset.sure=1;b.textContent=sureAlone();return}gateWho('Who\'s turning up this time?',newRun)};
addEventListener('keydown',e=>{if(!playing||e.metaKey||e.ctrlKey||e.repeat)return;const k=e.key.toLowerCase();if(k==='m')return $('mute').click();if(!$('pick').hidden)return;if(scene){if(INTERLUDES[scene.k].plays)return;if(k===' '||k==='escape'||k==='enter'){e.preventDefault();nextScene()}return}if(k===' '){if(document.activeElement.tagName==='BUTTON')return;e.preventDefault();trick()}else if(k==='r')go(si);else if(k==='n')advance(si+1);else if(k==='v')openMap();else if(k==='escape')$('map').hidden=true;else if(k==='a')$('auto').click();});
addEventListener('resize',resize);
let last=0,acc=0;
function frame(n){pace(n-last);const real=(n-last)/1000;if(slowmo>0)slowmo-=real;acc=Math.min(acc+real*(slowmo>0?.35:1),.1);last=n;while(acc>=1/60){step();acc-=1/60}draw();requestAnimationFrame(frame)}
resize();load(0);requestAnimationFrame(n=>{last=n;frame(n)});
window.__game={load,go,fire,trick,step:n=>{while(n--)step()},stepDraw:n=>{while(n--)step();draw()},skipTo:k=>{qi=k},get s(){return{si,state,ready,qi,kills:kills.length,blocks:blocks.length,flyers:flyers.length,k:kills.map(k=>[k.kind,Math.round(k.body.position.x),Math.round(k.body.position.y),+k.body.angle.toFixed(2)])}}};
