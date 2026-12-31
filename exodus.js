'use strict';
/* Monday. Fifteen lanes of people who all had the same idea. Your car isn't going anywhere, so you're on foot: over to the portos and back
   before the line moves. Frogger, more or less, if the frog had been up since Thursday.
   Rows go up the screen: 0 is your side, 18 is the far side, 6 and 12 are the bits with cones on where nobody can touch you.
   Nobody gets hurt and you can't lose. Getting bumped only costs you time, and time is the one thing Exodus has plenty of. */
{
const FAR=18,ROW=39.5,yOf=r=>838-r*ROW,SAFE=r=>r%6===0,AVERAGE=600;
const DRIVERS=['We\'ve moved ONE car length!','Is this the queue for the queue?','I\'ve got 412 emails. I\'m going back.','She\'s asleep. He\'s asleep. I\'M asleep.','Switch lanes! No! SWITCH BACK!','That lane\'s faster. It\'s ALWAYS that lane.','I need a shower with a door.','Who packed the llama?','Mum? I\'m alive. Send soap.','I\'m never coming back. See you next year.','We broke up in lane four. We\'re back on now.','Has anyone seen a yurt go past?','Get OUT the road, Moonbeam!','My playlist is one song. It\'s THE song.','First burger is on me!','I can taste the pavement!','Do NOT open the cool box.','I\'ve quit my job. I did it by text.','This car is now a home.','There\'s dust in my dust.','He proposed. At a standstill. I said beep.','We ran out of snacks in lane nine.','That\'s my porta-potty voice, sorry.','I miss it already. I hate it. I miss it.','Honk if you love me! NOT YOU, GARY!','The sat nav just laughed.','Are we there yet? Dad? You\'re 50, Colin.','I left my trousers in Gerlach. On the way IN.'];
const BUMPED=['You\'re fine. The Prius isn\'t.','Bonk. Consent is important, Prius.','You\'ve been gently exited.','That was a hire car. So\'s that dent.','He said sorry. You said sorry. Everyone\'s sorry.','Air time! Finally!','You bounced. You\'re mostly glitter now.','Look both ways. And the third way.','They\'re insured. For meteors.','That\'s the closest you\'ve been to moving all day.'];
const SPLAT=['MY WINDSCREEN!','Is that a PICKLE?!','I can\'t see! I can only smell!','Who THROWS a—','Gherkin! GHERKIN!','Brakes! Brine! BRAKES!'];
const CRAWL=['The line moved. Forty whole feet.','You moved up one car. People cheered.','Engines off again. Somebody\'s made a salad.','A man in a vest says "soon". He said that at noon.','You\'ve overtaken a tent.','They let lane nine go. We hate lane nine.','The road\'s in sight. So is Tuesday.'];
/* what they send you for: where it is, what they say when you leave, what you say when you've got it */
const JOBS=[
 {k:'porto',s:'PORTOS',go:'You need a wee. Of course they\'re on the other side.',got:'Sweet relief. There was even PAPER.'},
 {k:'ice',s:'FREE ICE LOLLIES',go:'Someone over there is giving out ice lollies.',got:'Seven lollies. Run. They\'re already six.',it:'lolly'},
 {k:'rv',s:'WRONG RV',go:'Dave fell asleep in somebody else\'s RV. Fetch Dave.',got:'Dave thought he WAS home.',pal:'dave'},
 {k:'stall',s:'LOST GOAT',go:'The goat\'s got out. He\'s made friends over there.',got:'He\'s eaten a map. He knows the way now.',pal:'goat'},
 {k:'stall',s:'ONE BAR OF SIGNAL',go:'There\'s one bar of signal, over there, by the bin.',got:'412 emails. You put it back.',it:'phone'},
 {k:'stall',s:'JUMP LEADS',go:'Battery\'s flat. It was the fairy lights. Find jump leads.',got:'Got them. Red goes on the... other one.',it:'leads'},
 {k:'rv',s:'BURRITOS (LAST 2)',go:'You can smell a burrito. It\'s fifteen lanes away.',got:'It\'s bigger than your arm. Guard it.',it:'burrito'},
 {k:'stall',s:'LANE 15 WEDDING',go:'They\'re getting married in lane fifteen. They need a witness.',got:'You cried. You\'re an uncle now.',it:'cake'},
 {k:'stall',s:'IS THIS YOUR BIKE',go:'A bike fell off your roof. It wasn\'t your bike.',got:'It\'s got no chain. It\'s perfect.',it:'wheel'},
 {k:'stall',s:'GOODBYES',go:'You never said goodbye to that person from Thursday.',got:'You hugged for nine minutes. They\'re called Steve.',it:'heart'},
 {k:'rv',s:'GAFFER TAPE',go:'The bumper\'s come off. It was only ever tape.',got:'Tape! The structural kind! Silver!',it:'tape'},
 {k:'porto',s:'PORTOS',go:'Now DAVE needs a wee. He can\'t go on his own.',got:'Never ask Dave how it went.',pal:'dave',late:1}];
const VERDICT=[[300,'Suspicious. Did you FLY?'],[390,'You\'ve done this before. You\'ve got the hat.'],[480,'Home before the dust settles. It never settles.'],[600,'Quicker than most. The shower\'s still hot.'],[720,'Bang on average. Your car lives here now.'],[1e9,'They\'re building next year\'s city round you.']];

/* ---------- Everything on wheels ---------- */
const wheels=(c,xs,r=9)=>{for(const x of xs){circ(c,x,-r+3,r+2,INK);circ(c,x,-r+3,r*.45,'#d9c3a4')}};
const PAINT=['#e9ddcb','#5b8def','#d4503f','#3f8f7a','#f0b83c','#8a5bb5','#8fa3b5','#ff7ab8'];
const heads=(c,xs,y,n)=>xs.forEach((x,i)=>{circ(c,x,y,5.5,SK[(i+n)%5]);c.fillStyle=HR[(i*2+n)%5];c.beginPath();c.arc(x,y-1.5,5.5,Math.PI,TAU);c.fill()});
const dusted=(c,w,h)=>{rr(c,-w/2+4,-h*.55,w-8,h*.38,3,'#d9b89055')};
/* w wide, facing right; words come back separately so they're never written backwards */
const CARS={
 car:{w:98,d(c,n){const k=PAINT[n%8];poly(c,[[-32,-24],[-22,-46],[16,-46],[32,-24]],INK);poly(c,[[-27,-24],[-19,-42],[13,-42],[26,-24]],'#bfe3ee');line(c,[[-3,-43],[-3,-24]],INK,3);heads(c,[8,-13],-31,n);boxy(c,-49,-30,98,25,k,8);dusted(c,98,30);const L=[['#7a4bd0',34],['#2f2c3f',26],['#ffb52e',38]][n%3];boxy(c,-24,-58,L[1],14,L[0],5);rr(c,-46,-22,6,6,1,'#ff3a3a');rr(c,42,-24,6,7,2,'#fff3c4');wheels(c,[-28,28])}},
 suv:{w:122,d(c,n){boxy(c,-50,-52,88,30,PAINT[(n+3)%8],8);rr(c,-42,-47,30,18,4,'#bfe3ee');rr(c,-6,-47,34,18,4,'#bfe3ee');heads(c,[-26,14],-34,n);boxy(c,-58,-32,116,26,PAINT[(n+3)%8],7);dusted(c,116,32);boxy(c,-40,-64,70,13,['#ff3f9c','#2fb7a8','#5b8def'][n%3],4);line(c,[[-36,-64],[-10,-74],[22,-64]],'#8a5a3b',4);for(const d of[-66,-54]){c.strokeStyle=INK;c.lineWidth=3.5;c.beginPath();c.arc(d,-28,13,0,TAU);c.stroke()}rr(c,50,-26,7,8,2,'#fff3c4');wheels(c,[-34,34],10)}},
 rv:{w:196,t:['RENTAL. SORRY.','NO WE DON\'T HAVE A TOILET','DIVORCE EDITION'],tx:-12,ty:-20,tw:140,d(c,n){boxy(c,-98,-66,178,60,'#f3e6cf',9);boxy(c,60,-44,38,38,'#f3e6cf',8);rr(c,70,-40,22,16,3,'#bfe3ee');rr(c,-95,-34,174,7,0,['#d4503f','#2fb7a8','#7a4bd0'][n%3]);for(const x of[-84,-46,-8])rr(c,x-1,-59,28,20,4,INK),rr(c,x+1,-57,24,16,3,'#ffdf9a');heads(c,[-70,6],-48,n);dusted(c,186,40);boxy(c,-60,-78,44,13,'#8fa3b5',3);rr(c,90,-20,7,8,2,'#fff3c4');wheels(c,[-58,58],11)}},
 van:{w:138,t:['JUST MARRIED (BRIEFLY)','WASH ME. PLEASE.','FREE HUGS, NO BRAKES'],tx:-14,ty:-22,tw:92,d(c,n){boxy(c,-69,-62,122,56,PAINT[(n*3+4)%8],10);poly(c,[[48,-54],[69,-28],[69,-8],[48,-8]],INK);poly(c,[[48,-50],[65,-27],[65,-11],[48,-11]],PAINT[(n*3+4)%8]);poly(c,[[36,-52],[48,-50],[61,-30],[36,-30]],'#bfe3ee');for(let i=0;i<5;i++)circ(c,-54+i*17,-48,5,LED[(i+n)%5]);heads(c,[46],-38,n);wheels(c,[-42,40],10)}},
 truck:{w:148,d(c,n){boxy(c,18,-54,40,34,PAINT[(n+2)%8],7);rr(c,34,-48,19,18,3,'#bfe3ee');heads(c,[42],-37,n);boxy(c,-74,-32,148,26,PAINT[(n+2)%8],6);dusted(c,140,30);if(n%3===0){boxy(c,-68,-46,78,14,'#fff4dc',5);boxy(c,-52,-60,40,14,'#ff7ab8',4)}else if(n%3===1){boxy(c,-66,-58,64,26,'#b5476f',10);boxy(c,-60,-70,20,18,'#b5476f',7)}else{for(const x of[-54,-30,-6]){rr(c,x-9,-56,18,24,5,INK);rr(c,x-7,-54,14,20,4,'#2f7fd0')}}rr(c,66,-26,7,8,2,'#fff3c4');wheels(c,[-46,46],10)}},
 bus:{w:226,t:['SCHOOL OF HARD KNOCKERS','THIS WAS CHEAPER','CAMP NO PLAN'],tx:-10,ty:-17,tw:150,d(c,n){boxy(c,-113,-66,200,60,['#ffc12e','#ff7ab8','#59c0b0'][n%3],9);boxy(c,72,-40,41,34,['#ffc12e','#ff7ab8','#59c0b0'][n%3],7);for(let i=0;i<7;i++)rr(c,-104+i*26,-59,20,20,3,INK),rr(c,-102+i*26,-57,16,16,2,'#bfe3ee');heads(c,[-94,-42,10,62],-48,n);rr(c,-111,-34,196,4,0,INK);dusted(c,216,34);rr(c,104,-24,7,8,2,'#fff3c4');wheels(c,[-72,66],11)}},
 dome:{w:214,d(c,n){c.fillStyle=INK;c.beginPath();c.arc(-60,-18,46,Math.PI,TAU);c.fill();c.fillStyle='#e8dcf6';c.beginPath();c.arc(-60,-18,42,Math.PI,TAU);c.fill();for(const[a,b]of[[-90,-60],[-60,-30],[-78,-42]])line(c,[[a-6,-20],[(a+b)/2,-52],[b+6,-20]],'#8a5bb5',2.5);boxy(c,-107,-20,96,11,'#8a5a3b',3);line(c,[[-12,-14],[14,-14]],INK,5);c.save();c.translate(58,0);CARS.car.d(c,n+1);c.restore();wheels(c,[-78,-42],8)}},
 duck:{w:132,d(c,n){c.save();c.translate(0,-4);ell(c,-8,-26,58,25,INK);ell(c,-8,-26,54.5,21.5,'#ffd23e');circ(c,38,-52,23,INK);circ(c,38,-52,20,'#ffd23e');poly(c,[[54,-58],[78,-50],[54,-43]],INK);poly(c,[[56,-55],[72,-50],[56,-46]],'#ff7a1f');circ(c,43,-58,4,INK);ell(c,-22,-28,24,12,'#f0b41e',-.2);c.restore();wheels(c,[-36,24],9)}},
 cake:{w:116,d(c,n){poly(c,[[-50,-36],[50,-36],[40,-4],[-40,-4]],INK);poly(c,[[-46,-33],[46,-33],[37,-7],[-37,-7]],'#7a4bd0');for(const x of[-28,-10,8,26])line(c,[[x,-32],[x*.85,-8]],'#ffffff66',3);for(const[x,y,r]of[[-32,-42,19],[32,-42,19],[0,-48,26],[0,-66,15]])circ(c,x,y,r+3,INK);for(const[x,y,r]of[[-32,-42,19],[32,-42,19],[0,-48,26],[0,-66,15]])circ(c,x,y,r,['#ffb0d8','#fff4dc','#a8f0e4'][n%3]);circ(c,0,-80,6,'#e2352f');for(let i=0;i<9;i++)line(c,[[-34+i*8.4,-46-(i*7)%16],[-30+i*8.4,-50-(i*7)%16]],LED[i%5],3);wheels(c,[-24,24],8)}},
 shark:{w:166,d(c,n){poly(c,[[-83,-60],[-60,-34],[-83,-10]],INK);poly(c,[[-8,-80],[-30,-48],[16,-48]],INK);poly(c,[[-9,-72],[-24,-48],[11,-48]],'#6b8ea8');ell(c,6,-30,72,27,INK);ell(c,6,-30,68,23,'#6b8ea8');ell(c,14,-20,54,12,'#eaf4f8');poly(c,[[44,-24],[76,-28],[58,-12]],'#a01838');for(let i=0;i<4;i++)poly(c,[[48+i*7,-24-i*.8],[54+i*7,-25-i*.8],[51+i*7,-17]],'#fff');circ(c,50,-38,5,'#fff');circ(c,51.5,-38,2.4,INK);wheels(c,[-28,32],9)}}};
const RIDE={w:330,h:27};
let cache=new Map,cacheS=0;
function sprite(type,n,d){const S=Math.min(2.4,V.s*V.d);if(S!==cacheS){cache=new Map;cacheS=S}const key=type+n%6+d;let q=cache.get(key);if(!q){const T=CARS[type];q=document.createElement('canvas');q.width=Math.ceil((T.w+40)*S);q.height=Math.ceil(110*S);const c=q.getContext('2d');c.scale(S,S);c.translate(T.w/2+20,102);c.save();c.scale(d,1);T.d(c,n%6);c.restore();if(T.t){const s=T.t[n%3];txt(c,s,T.tx*d,T.ty+4,Math.min(12.5,T.tw/s.length*1.55),INK)}cache.set(key,q)}return q}

/* ---------- The line ---------- */
let G=null,ui=null;
const pickN=(A,r)=>A[Math.floor(r*A.length)];
const line2=A=>{const k=A[0];G.said[k]??=mix(A);if(!G.said[k].length)G.said[k]=mix(A);return G.said[k].pop()};
const xOf=(L,s)=>V.x0-300+((s+L.off)%L.len+L.len)%L.len;
function lanes(){const hard=G.hard,W=V.x1-V.x0+600;G.L={};let n=0;for(let r=1;r<FAR;r++){if(SAFE(r))continue;const wrong=r===4||r===10||r===15,ride=r===3||r===9||r===14,L={r,dir:wrong?-1:1,ride,base:(ride?56:68+((r*47)%54)+(r>12?12:0))*(1+hard*.09),cars:[],off:Math.random()*W,go:true,clock:1.5+Math.random()*4,v:0,stop:0};
   let s=0;const kinds=['car','car','suv','rv','van','truck','bus','dome','duck','cake','shark'];while(s<W-200){const gap=Math.max(142,222-hard*11)+Math.random()*(ride?150:190);if(ride&&L.cars.filter(q=>q.party).length*560<s+80){L.cars.push({s:s+RIDE.w/2,w:RIDE.w,party:1,n:n++});s+=RIDE.w+gap}else{const type=pickN(kinds,Math.random()),w=CARS[type].w;L.cars.push({s:s+w/2,w,type,n:n+(Math.random()*6|0)});n++;s+=w+gap}}L.len=Math.max(W,s);L.v=L.base;G.L[r]=L}}
function start(o){const S0=store.get('stf-exodus',{})||{},n=S0.n||0,y=mode==='hunt'?LIFE.year:Math.min(4,n+1),first=JOBS[0],rest=JOBS.slice(1,-1),at=(n*2)%rest.length,late=n%4===3;
  G={o,t:0,mins:0,extra:0,phase:'intro',hard:Math.min(5,(y-1)*.7),job:0,out:true,jobs:[first,rest[at],late?JOBS.at(-1):rest[(at+1)%rest.length]],p:{r:0,x:760,X:760,R:0,q:1,face:1,ride:null},pals:[],trail:[],pickles:3,toss:null,floats:[],bubs:[],talk:2,treat:{},bumps:0,said:{},down:null,held:[],next:null,best:S0.best||0,n,tx:0,msg:null};
  lanes();aim();ui??=makeUI();ui.box.hidden=false;ui.end.hidden=true;ui.tools.hidden=false;pickleText();document.body.classList.add('exo')}
function aim(){const j=G.jobs[G.job];G.tx=640+Math.random()*560;for(const r of[6,12])G.treat[r]=Math.random()<.75?380+Math.random()*860:null;note(G.out?j.go:'Now get back to the car!')}
const note=(s,d=3.4)=>{G.msg={s,t:0,d}},float=(s,x,y,k='#fff')=>G.floats.push({s,x,y,k,t:0}),shout=(s,car,L)=>{G.bubs=G.bubs.filter(b=>b.L!==L);G.bubs.push({s,car,L,t:0})};
const clock=m=>{m=Math.max(0,Math.round(m));return Math.floor(m/60)+'h '+String(m%60).padStart(2,'0')+'m'};
const pickleText=()=>{ui.pickle.textContent=G.pickles?`Throw a pickle (${G.pickles})`:'No pickles left';ui.pickle.disabled=!G.pickles};
const safeBack=()=>{const r=G.p.R;return G.out?Math.floor(r/6)*6:Math.ceil(r/6)*6};

/* what's in this bit of road, if anything */
function inWay(r,x,pad=9){const L=G.L[r];if(!L)return null;for(const q of L.cars){const u=xOf(L,q.s);if(Math.abs(u-x)<q.w/2+pad-(q.party?16:6))return{L,q,u}}return null}
function hopTo(d){const p=G.p;if(G.phase==='intro'){G.phase='go';ui.how.hidden=true;return}if(G.phase!=='go'||p.fly)return;if(p.q<1){G.next=d;return}
  let r=p.R,x=p.X;if(d==='u')r++;if(d==='d')r--;if(d==='l')x-=50;if(d==='r')x+=50;if(r<0||r>FAR)return;x=clamp(x,Math.max(V.x0,-60)+40,Math.min(V.x1,1660)-40);
  const hit=inWay(r,x);if(hit&&!hit.q.party&&hit.L.v<26){p.nudge=.18;p.nd=d;Sound.fx('clunk');if(Math.random()<.35)shout('Oi! That\'s my door!',hit.q,hit.L);return}
  p.r=p.R;p.x=p.X;p.R=r;p.X=x;p.q=0;p.ride=null;if(d==='u'||d==='d')p.face=d==='u'?1:-1;G.trail.unshift([p.x,p.r]);G.trail.length=Math.min(G.trail.length,8);Sound.fx('hit',1.2)}
function landed(){const p=G.p,hit=inWay(p.R,p.X);if(hit){if(hit.q.party){p.ride=hit;p.rx=p.X-hit.u;if(!hit.q.met){hit.q.met=1;float('FREE LIFT!',p.X,yOf(p.R)-90,'#ffd23e');Sound.fx('glitter')}}else return bump(hit)}
  const T=G.treat[p.R];if(T!=null&&Math.abs(T-p.X)<38){G.treat[p.R]=null;G.extra-=15;float('ICE LOLLY! 15 MINUTES OFF',p.X,yOf(p.R)-80,'#7dffea');Sound.fx('ding')}
  if(!G.out&&p.R===0)return home();if(G.next){const d=G.next;G.next=null;hopTo(d)}}
function reached(){const j=G.jobs[G.job];note(j.got);Sound.fx('cheer');if(j.pal)G.pals.push({k:j.pal,job:G.job});G.have=j.it||null;if(j.k==='porto')Sound.fx('squish');G.out=false;G.pickles=Math.min(3,G.pickles+1);pickleText();G.p.face=-1;for(const r of[6,12])G.treat[r]=Math.random()<.75?380+Math.random()*860:null;for(let i=0;i<14;i++)G.floats.push({dot:LED[i%5],x:G.p.X,y:yOf(FAR)-40,vx:(Math.random()-.5)*340,vy:-160-Math.random()*200,t:0})}
function home(){G.have=null;G.pals=G.pals.filter(q=>q.job!==G.job);G.job++;Sound.fx('glitter');if(G.job>=3){G.phase='home';G.ht=0;G.bubs=[];note('IT\'S MOVING! EVERYBODY IN!',4);ui.tools.hidden=true;Sound.fx('cheer');Sound.drop();return}G.out=true;G.p.face=1;G.pickles=Math.min(3,G.pickles+1);pickleText();G.hard+=.8;for(const r in G.L)G.L[r].base*=1.07;G.surge=1.1;const s=line2(CRAWL);aim();G.msg={s,t:0,d:2.4,then:G.jobs[G.job].go}}
function bump(h){const p=G.p;p.ride=null;p.fly={t:0,x:p.X,y:yOf(p.R),r:safeBack(),dir:h?h.L.dir:Math.sign(800-p.X)};G.next=null;G.bumps++;G.extra+=10;float('+10 MINUTES',p.X,yOf(p.R)-84,'#ff8f8f');note(line2(BUMPED),2.6);Sound.fx('boing');honk();if(!calm)shake=6;if(h){h.L.stop=Math.max(h.L.stop,.9);shout(pickN(['SORRY!','My BAD!','I\'m so sorry! Nice hat!','ARE YOU A DEER?'],Math.random()),h.q,h.L)}}
function honk(){Sound.fx('honk')}
function pickle(){const p=G.p;if(G.phase!=='go'||!G.pickles||G.toss||p.fly)return;let r=p.R+p.face;while(r>0&&r<FAR&&SAFE(r))r+=p.face;if(!G.L[r])return;const L=G.L[r],near=L.cars.map(q=>({q,u:xOf(L,q.s)})).filter(o=>o.u>V.x0&&o.u<V.x1).sort((a,b)=>Math.abs(a.u-p.X)-Math.abs(b.u-p.X))[0];if(!near)return;G.pickles--;pickleText();G.toss={t:0,x:p.X,y:yOf(p.R)-40,L,q:near.q};Sound.fx('launch')}

function tick(dt){const p=G.p;G.t+=dt;if(G.msg&&(G.msg.t+=dt)>G.msg.d)G.msg=G.msg.then?{s:G.msg.then,t:0,d:3.4}:null;
  G.floats=G.floats.filter(f=>(f.t+=dt)<(f.dot?1:1.5));for(const f of G.floats)if(f.dot){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=600*dt}G.bubs=G.bubs.filter(b=>(b.t+=dt)<2.6);
  const away=G.phase==='home';if(away){G.ht+=dt;if(G.ht>4.4&&ui.end.hidden)finish()}
  G.surge=Math.max(0,(G.surge||0)-dt);
  for(const r in G.L){const L=G.L[r];if(G.phase!=='intro')L.clock-=dt;L.stop=Math.max(0,L.stop-dt);if(L.clock<0){L.go=!L.go;L.clock=L.go?3.2+Math.random()*5:1.3+Math.random()*1.9;if(L.go&&Math.random()<.22)honk()}const want=away?L.base+(420+r*22)*ease(G.ht/2.4):L.stop?0:L.go?L.base*(1+G.surge):0;L.v+=(want-L.v)*Math.min(1,dt*(L.stop?9:want>L.v?2.2:3.4));L.off+=L.v*L.dir*dt*(away&&L.dir<0?.4:1)}
  if(G.phase==='go'){G.mins+=dt*4;G.talk-=dt;if(G.talk<0){G.talk=1.9+Math.random()*1.6;const L=G.L[pickN(Object.keys(G.L),Math.random())],q=L.cars.map(q=>[q,xOf(L,q.s)]).filter(a=>!a[0].party&&a[1]>200&&a[1]<1400);if(q.length&&Math.abs(L.r-p.R)>1)shout(line2(DRIVERS),pickN(q,Math.random())[0],L)}}
  if(G.toss&&(G.toss.t+=dt/.32)>=1){const{L,q}=G.toss;L.stop=3.4;q.splat=3.4;shout(line2(SPLAT),q,L);Sound.fx('squish');honk();G.toss=null}
  for(const r in G.L)for(const q of G.L[r].cars)if(q.splat)q.splat=Math.max(0,q.splat-dt);
  p.nudge=Math.max(0,(p.nudge||0)-dt);
  if(G.phase!=='go')return;
  if(p.fly){p.fly.t+=dt/1.05;if(p.fly.t>=1){p.R=p.r=p.fly.r;p.X=p.x=clamp(p.fly.x+p.fly.dir*70,60,1540);p.fly=null;p.q=1;G.trail=[]}return}
  if(p.q<1){p.q=Math.min(1,p.q+dt/.13);if(p.q>=1)landed();return}
  if(p.ride){const u=xOf(p.ride.L,p.ride.q.s);p.X=p.x=u+p.rx;if(p.X<Math.max(V.x0,-60)+34||p.X>Math.min(V.x1,1660)-34){note('End of the ride. Off you get.',2);bump(null);return}}
  else{const h=inWay(p.R,p.X,5);if(h&&!h.q.party)return bump(h);if(h&&h.q.party){p.ride=h;p.rx=p.X-h.u}}
  if(G.out&&p.R===FAR&&Math.abs(p.X-G.tx)<44)reached();
  if(G.down&&!G.down.did&&(G.down.t+=dt)>.17){G.down.did=1;G.down.dir=toward(G.down)}
  const d=G.held.at(-1)||(G.down?.did&&G.down.dir);if(d&&p.q>=1){if(p.nudge<=0)hopTo(d)}}

/* ---------- What it looks like ---------- */
let bg=null,bgK='';
function ground(){const S=V.s*V.d,key=[V.x0,V.x1,V.y0,S].join();if(bg&&bgK===key)return bg;bgK=key;bg=document.createElement('canvas');const W=V.x1-V.x0,H=V.y1-V.y0;bg.width=Math.ceil(W*S);bg.height=Math.ceil(H*S);const c=bg.getContext('2d');c.scale(S,S);c.translate(-V.x0,-V.y0);
  const g=c.createLinearGradient(0,V.y0,0,96);g.addColorStop(0,'#4f86c9');g.addColorStop(1,'#ffd9a8');c.fillStyle=g;c.fillRect(V.x0,V.y0,W,H);const R=rng(77);for(const[y,h,k]of[[84,46,'#a5788a'],[96,26,'#8a6070']]){c.fillStyle=k;c.beginPath();c.moveTo(V.x0,110);for(let x=V.x0;x<=V.x1+60;x+=60)c.lineTo(x,y-R()*h);c.lineTo(V.x1+60,110);c.fill()}
  c.fillStyle='#e6c9a0';c.fillRect(V.x0,94,W,V.y1-94);
  for(let r=1;r<FAR;r++){const y=yOf(r)+9;if(SAFE(r)){rr(c,V.x0,y-ROW+3,W,ROW-4,0,'#f3dfbb');continue}rr(c,V.x0,y-ROW+3,W,ROW-4,0,r%2?'#c9a47c':'#c29c74');for(const d of[10,26])for(let x=V.x0-R()*80;x<V.x1;x+=60+R()*120)line(c,[[x,y-d],[x+40+R()*60,y-d+R()*3]],'#a5825f88',4);if(!SAFE(r+1))for(let x=V.x0+20;x<V.x1;x+=86)line(c,[[x,y-ROW+1],[x+38,y-ROW+1]],'#fff2d6cc',3)}
  for(let i=0;i<150;i++)circ(c,V.x0+R()*W,110+R()*(V.y1-110),1+R()*2.4,'#a5825f77');
  // where everybody's trying to get to
  sign(c,1360,38,250,34,'PAVEMENT: 8 MILES','#2f8f5a','#fff',19);for(const d of[1270,1450])line(c,[[d,74],[d,108]],INK,6);return bg}
function porto(c,x,y,k,s=1){c.save();c.translate(x,y);c.scale(s,s);boxy(c,-19,-66,38,66,k,4);boxy(c,-22,-74,44,11,'#eef2f6',4);rr(c,-13,-56,26,48,3,'#ffffff44');rr(c,-7,-51,14,8,1,'#fff');circ(c,9,-28,2.4,INK);c.restore()}
function item(c,k,x,y,t){c.save();c.translate(x,y+Math.sin(t*5)*2);c.scale(1.15,1.15);
  if(k==='lolly')for(const d of[-9,0,9]){line(c,[[d,2],[d*.6,14]],'#c98a52',3);rr(c,d-5,-16,10,19,5,INK);rr(c,d-3.5,-14.5,7,16,4,['#ff3f9c','#7dffea','#ffb52e'][(d+9)/9])}
  if(k==='phone'){rr(c,-8,-16,16,28,3,INK);rr(c,-6,-13,12,20,1,'#bfe9ff');circ(c,8,-16,8,'#e2352f');txt(c,'412',8,-13,8,'#fff')}
  if(k==='leads'){for(const[d,q]of[[-4,'#e2352f'],[4,INK]]){c.strokeStyle=q;c.lineWidth=4;c.beginPath();c.arc(d,-2,11,.4,5.4);c.stroke()}}
  if(k==='burrito'){c.rotate(-.5);rr(c,-20,-9,40,18,9,INK);rr(c,-18,-7,36,14,7,'#f0d9a8');rr(c,-18,-7,18,14,5,'#c3c8d6')}
  if(k==='cake'){rr(c,-15,-2,30,13,3,INK);rr(c,-13,0,26,9,2,'#fff');rr(c,-10,-13,20,12,3,INK);rr(c,-8,-11,16,10,2,'#ffb0d8');heart(c,0,-20,6,'#e2204f')}
  if(k==='wheel'){for(const[r,w]of[[16,6]]){c.strokeStyle=INK;c.lineWidth=w;c.beginPath();c.arc(0,-3,r,0,TAU);c.stroke()}for(let i=0;i<4;i++)line(c,[[Math.cos(i*.785)*14,-3+Math.sin(i*.785)*14],[-Math.cos(i*.785)*14,-3-Math.sin(i*.785)*14]],'#c3c8d6',2)}
  if(k==='heart')heart(c,0,-4,14,'#ff3f9c');if(k==='tape'){circ(c,0,-3,15,INK);circ(c,0,-3,13,'#c3c8d6');circ(c,0,-3,6,INK)}c.restore()}
function party(c,x,y,q,t,b,d){const w=RIDE.w;ell(c,x,y+5,w/2,6,'#3a201855');rr(c,x-w/2,y-RIDE.h,w,19,4,INK);rr(c,x-w/2+3,y-RIDE.h+3,w-6,13,2,['#ff3f9c','#7a4bd0','#2fb7a8'][q.n%3]);for(let i=0;i<13;i++)circ(c,x-w/2+16+i*(w-32)/12,y-RIDE.h+9.5,3.4,(i+Math.floor(b*2))%2?'#fff':'#ffd23e');const cab=x+d*(w/2-24);boxy(c,cab-24,y-58,48,50,'#ffb52e',8);rr(c,cab+(d>0?-2:-18),y-51,20,18,3,'#bfe3ee');for(const u of[-120,-86,60,104])circ(c,x+u*d,y-5,10,INK),circ(c,x+u*d,y-5,4,'#d9c3a4');
  const tail=x-d*(w/2-26);boxy(c,tail-20,y-RIDE.h-44,40,44,'#1a1630',4);circ(c,tail,y-RIDE.h-15,12,'#4a4280');circ(c,tail,y-RIDE.h-15,5+Math.pow(1-b%1,2)*3,'#ff3f9c');circ(c,tail,y-RIDE.h-34,6,'#4a4280');for(let i=0;i<2;i++)burner(c,x-d*(70-i*118),y-RIDE.h+1,.46,q.n+i*2+1,t+i,b+i*.5)}
function you(c,x,y,t,s=.6){glow(c,x,y-6,46,'#ff3fa4',.75);ell(c,x,y+2,21,6,'#ff3fa4aa');me(c,x,y,s,t,G.p.q<1?t*9:t*2,mode==='hunt'&&RUN?Math.max(RUN.items.length,8):8)}
function pal(c,k,x,y,t){if(k==='goat')critter(c,'goat',x,y,.62,t);else adultAt(c,x,y,.5,{skin:SK[2],hair:HR[0],beard:9,top:'#fff',legs:'#ff9bd0',arms:[[[-13,-82],[-27,-74],[-30,-52]],[[13,-82],[27,-74],[30,-52]]]})}
function stall(c,j,x,y,t){if(j.k==='porto'){for(const[d,k]of[[-88,'#3f8fd0'],[-44,'#2fb7a8'],[0,'#ff7ab8'],[44,'#3f8fd0'],[88,'#2fb7a8']])porto(c,x+d,y-8,k,.86)}
  else if(j.k==='rv'){c.save();c.translate(x,y-4);CARS.rv.d(c,1);c.restore()}
  else if(j.k==='ice'){c.save();c.translate(x,y-4);boxy(c,-60,-58,120,56,'#a8f0e4',8);rr(c,-46,-48,66,26,4,'#fff4dc');for(let i=0;i<6;i++)poly(c,[[-52+i*13,-50],[-39+i*13,-50],[-45.5+i*13,-40]],i%2?'#ff3f9c':'#fff');heads(c,[-14],-34,3);wheels(c,[-34,36]);c.restore();item(c,'lolly',x+48,y-74,t)}
  else{for(const d of[-46,46])line(c,[[x+d,y-6],[x+d,y-66]],INK,6);poly(c,[[x-60,y-62],[x+60,y-62],[x+44,y-84],[x-44,y-84]],INK);poly(c,[[x-54,y-65],[x+54,y-65],[x+41,y-81],[x-41,y-81]],'#ff7ab8');boxy(c,x-44,y-30,88,24,'#8a5a3b',4);if(j.pal==='goat')critter(c,'goat',x,y-28,.6,t);else item(c,j.it||'heart',x,y-46,t)}
  const z=Math.max(16,10.5/V.s);sign(c,x,y-88-z*1.6,j.s.length*z*.72+26,z*1.6,j.s,'#1b0a35','#ffd23e',z)}

function paint(c,v,t0,o){const t=calm?G.t*.5:G.t,b=Sound.beat(),p=G.p,j=G.jobs[Math.min(G.job,2)],hrs=(G.mins+G.extra)/60,dark=clamp((hrs-4.2)/3,0,1),sunset=clamp((hrs-2)/2.4,0,1);
  if(shake>.4&&!calm){c.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.86}
  c.drawImage(ground(),v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);
  if(G.phase!=='home'){if(G.out||p.R>14)stall(c,j,G.tx,yOf(FAR)+2,t)}for(const[x,k]of[[340,'#c4527e'],[1540,'#5b8def'],[230,'#f0b83c']]){poly(c,[[x-42,110],[x,66],[x+42,110]],INK);poly(c,[[x-35,107],[x,71],[x+35,107]],k)}
  const at=r=>p.fly?null:p.q<1?Math.max(p.r,p.R)===r&&p.r!==p.R?null:p.R===r:p.R===r;
  // where you are, exactly, half way through a hop
  const q=ease(p.q),X=p.x+(p.X-p.x)*q,Y=yOf(p.r)+(yOf(p.R)-yOf(p.r))*q-Math.sin(p.q*Math.PI)*17-(p.ride?RIDE.h-3:0),row=p.fly?-1:Math.min(p.r,p.R);const mine=()=>{if(G.phase==='home'||p.fly)return;const nx=p.nudge>0?Math.sin(p.nudge*50)*4:0;you(c,X+nx,Y,t);if(G.have)item(c,G.have,X,Y-82,t);else if(G.t<9||SAFE(p.R)){const h=Y-84-Math.abs(Math.sin(t*4))*7;poly(c,[[X-12,h-16],[X+12,h-16],[X,h]],INK);poly(c,[[X-7.5,h-13],[X+7.5,h-13],[X,h-4]],'#ffe21f')}};
  const pals=G.pals.map((a,i)=>{const T=G.trail[i+(p.q<1?0:0)]||[X-34,p.R];return{...a,x:G.trail.length?T[0]+(p.r===p.R?-0:0):X-36,r:T[1]}});
  for(let r=FAR;r>=0;r--){const y=yOf(r);if(SAFE(r)&&r&&r<FAR){for(let x=Math.ceil(v.x0/128)*128;x<v.x1;x+=128){poly(c,[[x-9,y+4],[x+9,y+4],[x+2.5,y-23],[x-2.5,y-23]],INK);poly(c,[[x-6.5,y+2],[x+6.5,y+2],[x+1.5,y-20],[x-1.5,y-20]],'#ff7a1f');rr(c,x-4,y-12,8,4,0,'#fff')}for(const[x,n]of r===6?[[210,1],[1290,4]]:[[330,2],[1400,3]])burner(c,x,y,.46,n,t+n,b*.5+n);const T=G.treat[r];if(T!=null){glow(c,T,y-24,44,'#7dffea',.8);item(c,'lolly',T,y-16,t)}}
    const L=G.L[r];if(L){const halt=L.v<L.base*.5&&(!L.go||L.stop),wake=!L.go&&!L.stop&&L.clock<.6;for(const a of L.cars){const u=xOf(L,a.s);if(u<v.x0-190||u>v.x1+190)continue;if(a.party)party(c,u,y+6,a,t+a.n,b,L.dir);else{const im=sprite(a.type,a.n,L.dir),j2=L.v>30?Math.sin(t*22+a.n)*.7:0;ell(c,u,y+7,a.w/2,5.5,'#3a201855');c.drawImage(im,u-a.w/2-20,y+6-102+j2,a.w+40,110);if(L.v>40)for(let i=0;i<2;i++){const e=(t*1.9+i*.5+a.n*.3)%1;c.globalAlpha=(1-e)*.34;circ(c,u-L.dir*(a.w/2+4+e*30),y+1-e*7,4+e*9,'#f0d9b4')}c.globalAlpha=1;
          if(halt)rr(c,u-L.dir*(a.w/2-3)-3,y-20,6,8,2,'#ff2a22'),dark>.3&&glow(c,u-L.dir*(a.w/2),y-16,24,'#ff2a22',.7);if(wake){rr(c,u-9,y-78,18,24,6,INK);txt(c,'!',u,y-59,22,'#ffd23e')}
          if(a.splat){const w=u+L.dir*a.w*.16;circ(c,w,y-34,11,'#6fae2e');for(let i=0;i<6;i++)circ(c,w+Math.cos(i*1.05)*14,y-34+Math.sin(i*1.05)*11,3.6,'#9ad24a')}}
        if(dark>.05){c.globalAlpha=dark*.32;const f=u+L.dir*a.w/2;poly(c,[[f,y-14],[f+L.dir*92,y-28],[f+L.dir*92,y+8]],'#fff3b0');c.globalAlpha=1}}}
    for(const a of pals)if(a.r===r&&!p.fly)pal(c,a.k,a.x,yOf(r),t);
    if(r===row)mine()}
  // your lot, not helping
  const go=G.phase==='home'?ease((G.ht-.5)/3)*1900:0,cx=470+go,cy=888+Math.abs(Math.sin(t*9))*(go?-3:0);if(G.phase==='home')for(let i=0;i<7;i++)circ(c,cx-110-i*26,cy-14-(i%3)*9,12+i*2,'#f0d9b4aa');c.save();c.translate(cx,cy);c.scale(.36,.36);wagon2(c,0,0,G.phase==='home'?0:1,t);c.restore();
  if(G.phase!=='home'){for(let i=0;i<3;i++){c.save();c.translate(300+i*46,866-Math.abs(Math.sin(t*3+i))*3);c.scale(.5,.5);fairy(c,i,t+i,'dance',b+i*.5);c.restore()}}else for(let i=0;i<3;i++){c.save();c.translate(cx-34+i*28,cy-104-Math.abs(Math.sin(t*6+i))*6);c.scale(.36,.36);fairy(c,i,t+i,'dance',t*2+i);c.restore()}
  if(sunset){c.globalAlpha=1;c.fillStyle=`rgba(255,110,70,${.16*sunset*(1-dark*.7)})`;c.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0)}if(dark){c.fillStyle=`rgba(22,14,70,${.4*dark})`;c.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);if(dark>.3&&G.phase!=='home'&&!p.fly)you(c,X,Y,t)}
  if(p.fly){const f=p.fly,u=f.t,x=f.x+f.dir*70*u,y=f.y+(yOf(f.r)-f.y)*ease(u)-Math.sin(u*Math.PI)*190;c.save();c.translate(x,y-30);c.rotate(u*TAU*2*f.dir);you(c,0,30,t);c.restore();for(let i=0;i<5;i++){const a=t*7+i*TAU/5;heart(c,x+Math.cos(a)*34,y-92+Math.sin(a)*9,5,LED[i%5])}}
  if(G.toss){const{t:u,x,y,L,q}=G.toss,tx=xOf(L,q.s),ty=yOf(L.r)-30;c.save();c.translate(x+(tx-x)*u,y+(ty-y)*u-Math.sin(u*Math.PI)*46);c.rotate(u*13);rr(c,-15,-7,30,14,7,INK);rr(c,-13,-5,26,10,5,'#7fbf3a');for(const d of[-6,2,8])circ(c,d,-1,1.8,'#c4ec7a');c.restore()}
  // the arrow over wherever you're meant to be
  if(G.phase!=='home'){const x=G.out?G.tx+(j.k==='porto'?0:0):470,y=G.out?yOf(FAR)-6:750,h=y-Math.abs(Math.sin(t*4))*12+(G.out?34:0);if(!G.out||p.R<FAR)aimHere(c,x,G.out?h+22:h,0,1.05)}
  const Z=Math.max(15.5,11/V.s);for(const f of G.bubs){const x=xOf(f.L,f.car.s);if(x>v.x0+60&&x<v.x1-60)bub(c,f.s,clamp(x,v.x0+f.s.length*Z*.33+20,v.x1-f.s.length*Z*.33-20),yOf(f.L.r)-92,Z)}
  for(const f of G.floats){if(f.dot){c.globalAlpha=1-f.t;circ(c,f.x,f.y,5,f.dot);c.globalAlpha=1;continue}c.globalAlpha=clamp((1.5-f.t)*2,0,1);const z=Math.max(24,14/V.s);c.font=`800 ${z}px "Avenir Next",sans-serif`;c.textAlign='center';c.lineWidth=7;c.lineJoin='round';c.strokeStyle=INK;const x=clamp(f.x,v.x0+220,v.x1-220);c.strokeText(f.s,x,f.y-f.t*40);c.fillStyle=f.k;c.fillText(f.s,x,f.y-f.t*40);c.globalAlpha=1}
  // how long it's been, and what you're supposed to be doing about it
  const z=Math.max(21,12.5/V.s),hx=v.x0+16,hy=v.y0+14/V.s*.8,T=clock(G.mins+G.extra)+' in line',J=G.phase==='home'?'Going home!':(G.job+1)+' of 3: '+(G.out?j.s.toLowerCase().replace(/^./,m=>m.toUpperCase()):'back to the car');c.textAlign='left';c.font=`800 ${z*1.35}px "Avenir Next",sans-serif`;const w1=c.measureText(T).width;c.font=`700 ${z}px "Avenir Next",sans-serif`;const w=Math.max(w1,c.measureText(J).width)+z*1.4;rr(c,hx,hy,w,z*3.5,12,'#12062be0');c.fillStyle='#ffd23e';c.font=`800 ${z*1.35}px "Avenir Next",sans-serif`;c.fillText(T,hx+z*.7,hy+z*1.55);c.fillStyle='#fff';c.font=`700 ${z}px "Avenir Next",sans-serif`;c.fillText(J,hx+z*.7,hy+z*2.85);
  if(G.msg&&G.phase!=='intro'){const room=(innerWidth-ui.quit.offsetWidth-ui.pickle.offsetWidth-76)/V.s,m=Math.min(Math.max(28,16/V.s),room/(G.msg.s.length*.57+2));c.globalAlpha=clamp(Math.min(G.msg.t*6,(G.msg.d-G.msg.t)*4),0,1);cap(c,G.msg.s,884-(16/V.s)*.3,m);c.globalAlpha=1}
  if(G.phase==='intro'){c.fillStyle='#12062ba8';c.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0)}}

/* ---------- Buttons, taps and the bit at the end ---------- */
const toward=d=>{const x=(d.x-V.ox)/V.s-G.p.X,y=(d.y-V.oy)/V.s-(yOf(G.p.R)-24);return Math.abs(x)>Math.abs(y)?x<0?'l':'r':y<0?'u':'d'};
function makeUI(){const st=document.createElement('style');st.textContent=`#exo[hidden],#exo [hidden]{display:none!important}#exo button{font:700 18px/1 "Avenir Next",Futura,sans-serif;border-radius:12px;padding:15px 20px;min-height:48px;cursor:pointer;touch-action:manipulation}
#exo .exbar{position:fixed;z-index:3;left:max(14px,env(safe-area-inset-left));right:max(14px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));display:flex;justify-content:space-between;pointer-events:none}#exo .exbar button{pointer-events:auto}#exo .quit{background:#12062be0;color:#fff;border:1px solid #fff5}#exo .pickle{background:#d8ff3e;color:#142000;border:3px solid #1b0a35}#exo .pickle:disabled{background:#8f8a94;color:#1b0a35;cursor:default}
#exo .how{position:fixed;inset:0;z-index:2;display:grid;place-content:center;justify-items:center;gap:14px;padding:70px 20px;text-align:center;pointer-events:none;color:#fff}#exo h2{margin:0;font-size:clamp(38px,8vw,104px);line-height:.92;font-weight:800;font-style:italic;letter-spacing:-.03em;text-shadow:4px 5px 0 #ff3fa4}#exo .how p{margin:0;max-width:30em;font-size:clamp(17px,2vw,24px);font-weight:600;line-height:1.35;text-wrap:balance}#exo .how b{background:#d8ff3e;color:#142000;border-radius:10px;padding:13px 22px;font-size:20px}
#exo .end{position:fixed;inset:0;z-index:7;overflow:auto;display:grid;place-content:safe center;justify-items:center;gap:14px;padding:24px;text-align:center;background:#ffd23ef2;color:#1b0a35}#exo .end h2{text-shadow:none;letter-spacing:-.01em;font-size:clamp(32px,6vw,76px)}#exo .end strong{font-size:clamp(46px,10vw,120px);line-height:.95;font-weight:800;color:#c4205e}#exo .end p{margin:0;max-width:32em;font-size:clamp(17px,1.8vw,22px);font-weight:600;line-height:1.4;text-wrap:balance}#exo .end div{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}#exo .on{background:#1b0a35;color:#fff;border:0;font-size:22px;padding:18px 34px}#exo .re{background:#fff;color:#1b0a35;border:3px solid #1b0a35}
@media(max-height:520px){#exo .exbar button{font-size:15px;padding:12px 14px}#exo .how{gap:9px}#exo .end{gap:7px;padding:12px}#exo .end strong{font-size:52px}#exo .end h2{font-size:30px}}@media(orientation:portrait){#exo .how{padding-top:200px}}body.exo #tune{display:none}body.exo #c{touch-action:none}`;document.head.append(st);
  const box=el('section'),tools=el('div','','exbar'),quit=btn('Give up, hitch a lift',e=>{nextScene()},'quit'),pk=btn('',e=>{pk.blur();pickle()},'pickle'),how=el('div','','how'),end=el('div','','end');box.id='exo';box.setAttribute('aria-label','Exodus');how.append(el('h2','Exodus'),el('p',''),el('b',''));tools.append(quit,pk);box.append(how,tools,end);document.body.append(box);return{box,tools,quit,pickle:pk,how,end}}
function finish(){const m=Math.round(G.mins+G.extra),best=G.best&&G.best<=m,v=VERDICT.find(q=>m<q[0])[1];store.set('stf-exodus',{best:best?G.best:m,n:G.n+1});const E=ui.end;E.replaceChildren(el('h2','You made it to pavement'),el('strong',clock(m)),el('p',v),el('p',`Everybody else took ${clock(AVERAGE)}. ${G.bumps?`You were bumped ${G.bumps===1?'once':G.bumps+' times'}. `:'Nobody laid a bumper on you. '}${G.best?best?`Your best is ${clock(G.best)}.`:`That beats your old best of ${clock(G.best)}!`:''}`));const row=el('div'),on=btn('Go home',()=>nextScene(),'on'),re=btn('Go round again',()=>{start(scene);intro()},'re');row.append(on,re);E.append(row);E.hidden=false;on.focus({preventScroll:true})}
function intro(){const touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&innerHeight<520,[,p,b]=ui.how.children;p.textContent='Fifteen lanes. Ten hours. One bladder. Get across, get back, three times, before the line moves.'+(touch?' Swipe to hop. The pickle button stops a whole lane.':' Arrow keys to hop, or click where you want to go. Space throws a pickle and stops a whole lane.');b.textContent=touch?'Tap to start':'Press any key to start';ui.how.hidden=false}
const KEYS={arrowup:'u',w:'u',arrowdown:'d',s:'d',arrowleft:'l',a:'l',arrowright:'r',d:'r'},on=()=>G&&scene?.k==='exodus';
addEventListener('keydown',e=>{if(!on()||e.metaKey||e.ctrlKey||e.altKey||!ui.end.hidden)return;const k=e.key.toLowerCase(),d=KEYS[k];if(k==='tab'||k==='m')return;if(document.activeElement===ui.quit&&(k===' '||k==='enter'))return;if(e.repeat){if(d||k===' ')e.preventDefault();return}
  if(G.phase==='intro'){if(k==='escape')return;e.preventDefault();return hopTo('u')}if(d){e.preventDefault();G.held.push(d);hopTo(d)}else if(k===' '){e.preventDefault();document.activeElement?.blur();pickle()}});
addEventListener('keyup',e=>{if(!G)return;const d=KEYS[e.key.toLowerCase()];if(d)G.held=G.held.filter(q=>q!==d)});addEventListener('blur',()=>{if(G){G.held=[];G.down=null}});
addEventListener('pointermove',e=>{const d=on()&&G.down;if(!d||d.id!==e.pointerId)return;const x=e.clientX-d.sx,y=e.clientY-d.sy;if(Math.hypot(x,y)>24){d.dir=Math.abs(x)>Math.abs(y)?x<0?'l':'r':y<0?'u':'d';d.sx=e.clientX;d.sy=e.clientY;if(!d.did||d.dir!==d.was){d.did=1;d.was=d.dir;hopTo(d.dir)}}d.x=e.clientX;d.y=e.clientY});
const up=e=>{const d=on()&&G.down;if(!d||d.id!==e.pointerId)return;if(!d.did)hopTo(toward(d));G.down=null};addEventListener('pointerup',up);addEventListener('pointercancel',()=>{if(G)G.down=null});

INTERLUDES.exodus={d:Infinity,song:21,tr:0,lv:4,mood:'bell',plays:1,draw(c,v,t,o){if(G?.o!==o){start(o);intro()}paint(c,v,t,o)},step(dt){if(G&&on())tick(dt)},
 press(e){if(!G)return;if(G.phase==='intro')return hopTo('u');if(G.phase==='go')G.down={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:0}},
 end(){G=null;bg=null;cache=new Map;if(ui)ui.box.hidden=true;document.body.classList.remove('exo')}};
window.EXO={get g(){return G},hop:hopTo,pickle,inWay,xOf,SAFE};
}
/* straight to the traffic, from the front page */
{const row=document.querySelector('#starts .others'),b=document.createElement('button');b.id='jam';b.textContent='Just sit in Exodus';b.onclick=()=>begin(()=>play([['exodus']],()=>location.reload()));row?.append(b)}
