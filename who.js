'use strict';
/* Who are you? Six quick choices, already made for you, so one tap is enough. Everybody on offer is a grown adult.
   After that it's the same outfit going wrong at the same speed. */
const ASKED={
 age:['Age-ish',[['27-ish',27],['35-ish',35],['45-ish',45],['55-ish',55],['Over 65',67]]],
 look:['Look',[['Girl','f'],['Boy','m'],['Neither','n']]],
 skin:['Skin',[['Light','#f0c3a0'],['Mid','#b87a50'],['Dark','#6b4530']]],
 hair:['Hair',[['Blonde','#f2cf63'],['Brown','#5a3a22'],['Black','#1a1420'],['Red','#b8402a'],['Grey','#d0d0da'],['Pink','#ff5fa8']]],
 style:['Cut',[['Long','long'],['Bob','bob'],['Curly','afro'],['Bun','bun'],['Short','short'],['Bald','bald'],['Braids','braids']]],
 hat:['Hats',HATS.map((h,i)=>[h[0],i])]};
const FITS=[['#ffb02e','#3d5a8a'],['#4aa88a','#e6dcc6'],['#a9c4e0','#a89a78'],['#c4205e','#2a2440'],['#b8a0d8','#8a7a9a'],['#e07a3a','#5d6448']];
const EXCUSES=['Packed nine outfits. No water.','Read one article. Now an expert.','Work thinks it\'s a conference.','Has a spreadsheet for this.','Brought a lanyard. Nobody asked.','Told everyone it\'s Portugal.','Definitely not here to find anyone.','Can\'t put up a tent. Won\'t say so.','Has already lost a shoe.'];
const anybody=()=>({age:rand(5),look:rand(3),skin:rand(3),hair:rand(6),style:pick([0,1,2,3,4,6]),hat:Math.random()<.2?0:1+rand(HATS.length-1),fit:rand(6)});
/* the numbers somebody picked, turned into somebody */
const somebody=p=>{const g=k=>ASKED[k][1][p[k]][1],look=g('look'),skin=g('skin');return{a:g('age'),look,f:look==='f',skin,burn:p.skin?0:'#e8907a',hair:g('hair'),style:g('style'),hat:g('hat'),top:FITS[p.fit][0],legs:FITS[p.fit][1],lip:p.skin===2?'#a02050':'#c4205e'}};
const okWho=p=>p&&typeof p==='object'&&((p.hat??=0),1)&&Object.keys(ASKED).every(k=>ASKED[k][1][p[k]])&&FITS[p.fit]?p:null;
let WHO=okWho(store.get('stf-who',null));
let DRESSED=WHO&&somebody(WHO);const USUAL=somebody({age:1,look:2,skin:1,hair:1,style:4,hat:0,fit:2}),whoami=()=>DRESSED||USUAL,setWho=p=>{WHO={...p};DRESSED=somebody(WHO);store.set('stf-who',WHO);PHOTO=null};
/* what goes behind the head */
function hairBack(c,w){const h=w.hair;if(w.style==='long'){for(const[k,r]of[[INK,2.2],[h,0]]){c.fillStyle=k;c.beginPath();c.moveTo(-13-r,-108);c.bezierCurveTo(-17-r,-90,-22-r,-82,-15-r,-66+r);c.lineTo(15+r,-66+r);c.bezierCurveTo(22+r,-82,17+r,-90,13+r,-108);c.arc(0,-108,13+r,0,Math.PI,true);c.fill()}}
 if(w.style==='bob')for(const[k,r]of[[INK,2.2],[h,0]]){rr(c,-15-r,-122-r,30+r*2,30+r*2,11,k)}
 if(w.style==='afro'){for(const[k,r]of[[INK,2.2],[h,0]])for(let i=0;i<9;i++){const a=Math.PI*.86+i*Math.PI*1.28/8;circ(c,Math.cos(a)*14,-110+Math.sin(a)*13,9+r,k)}ell(c,0,-111,17,15,h)}
 if(w.style==='bun'){circ(c,0,-122,9,INK);circ(c,0,-122,7,h)}}
/* and what goes on the front of it */
function face(c,w,hat){const h=w.hair;
 if(w.style==='long'||w.style==='bob'){c.fillStyle=h;c.beginPath();c.moveTo(-12,-104);c.quadraticCurveTo(-13,-120,2,-119);c.quadraticCurveTo(13,-119,12,-104);c.quadraticCurveTo(8,-113,3,-115);c.quadraticCurveTo(-5,-112,-12,-104);c.fill()}
 if(w.style==='braids'){c.fillStyle=h;c.beginPath();c.moveTo(-12.4,-103);c.quadraticCurveTo(-13,-120,0,-119.6);c.quadraticCurveTo(13,-120,12.4,-103);c.quadraticCurveTo(9,-112,0,-117);c.quadraticCurveTo(-9,-112,-12.4,-103);c.fill();for(const d of[-1,1]){for(const[k,r]of[[INK,1.8],[h,0]])for(let i=0;i<6;i++)ell(c,d*(14+i*.5+(i%2)*1.6),-101+i*5.4,4.3+r-i*.22,3.8+r,k);for(let i=0;i<6;i++)line(c,[[d*(12+i*.5),-102+i*5.4],[d*(17+i*.4),-99.6+i*5.4]],shade(h,-.3),1);circ(c,d*17,-70,3.6,INK);circ(c,d*17,-70,2.3,LED[d<0?0:1]);poly(c,[[d*17-3,-67],[d*17+3,-67],[d*17,-60]],h)}}
 if(w.style==='bald')for(const d of[-1,1])ell(c,d*10.6,-106,2.6,5,h);
 if(w.a>=50){const k=shade(w.skin,-.28);for(const d of[-1,1]){line(c,[[d*8,-108],[d*10,-109.5]],k,1);line(c,[[d*8,-106],[d*10,-105.5]],k,1);line(c,[[d*5,-102],[d*6,-98.5]],k,1)}if(w.style==='bald')line(c,[[-4,-113.5],[4,-113.5]],k,1)}
 if(w.f){for(const d of[-1,1]){line(c,[[d*7.4,-107.8],[d*9.8,-108.9]],INK,1.2);line(c,[[d*2.8,-111.6],[d*5,-112.6],[d*7.4,-111.6]],w.style==='bald'?'#3a241c':shade(h,-.45),1.3)}ell(c,0,-98.6,3.6,1.9,w.lip);line(c,[[-3,-98.9],[3,-98.9]],'#0004',.8);for(const d of[-1,1])circ(c,d*11.4,-100,1.7,GOLD)}
 if(w.look==='m'){c.save();c.globalAlpha=.3;c.fillStyle=w.style==='bald'||w.hair==='#ff5fa8'?'#3a241c':h;c.beginPath();c.ellipse(0,-101,9.6,8,0,.1,Math.PI-.1);c.fill();c.restore();c.strokeStyle=INK;c.lineWidth=1.7;c.beginPath();c.arc(0,-101,3.4,.2,Math.PI-.2);c.stroke();for(const d of[-1,1])line(c,[[d*2.2,-111.4],[d*7,-112]],w.style==='bald'?'#3a241c':shade(h,-.35),2.2)}
 if(w.look==='n'){for(const d of[-1,1])line(c,[[d*2.4,-111.4],[d*6.6,-112]],w.style==='bald'?'#3a241c':shade(h,-.3),1.5);circ(c,-11.4,-101,2,GOLD)}
 if(w.a>60){for(const d of[-1,1]){c.strokeStyle=INK;c.lineWidth=1.4;c.beginPath();c.arc(d*4.4,-107,4,0,TAU);c.stroke()}line(c,[[-1,-107],[1,-107]],INK,1.2)}}

/* the maker: them on the left, changing as you tap; five rows on the right */
function maker(then,label='That\'s me'){const p={...(WHO||anybody())},box=el('div','','maker'),left=el('div','','them'),q=document.createElement('canvas'),why=el('b'),opts=el('div','','opts'),chips=[];q.width=440;q.height=600;let hop=0,ex=rand(EXCUSES.length);
 const paint=t=>{const c=q.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,440,600);c.scale(2,2);ell(c,110,284,54,8,'#00000026');me(c,110,286-Math.sin(clamp(hop,0,1)*Math.PI)*8,1.6,t,hop>0?hop*2:0,0,somebody(p),{})};
 const show=k=>{why.textContent=k==='hat'?HATS[p.hat][1]:EXCUSES[ex];for(const[k,i,b]of chips)b.setAttribute('aria-pressed',p[k]===i);hop=1;paint(0)};
 for(const k in ASKED){const row=el('div','','ask'+(k==='hat'?' hats':''));row.setAttribute('role','group');row.setAttribute('aria-label',ASKED[k][0]);row.append(el('i',ASKED[k][0]));ASKED[k][1].forEach(([n,v],i)=>{const b=btn('',()=>{p[k]=i;show(k)});if(k==='hat'){b.append(hatPic(i));b.setAttribute('aria-label',n);b.title=n;chips.push([k,i,b]);row.append(b);return}if(v[0]==='#'){const d=el('span','','dot');d.style.background=v;b.append(d)}b.append(n);chips.push([k,i,b]);row.append(b)});opts.append(row)}
 const luck=btn('Surprise me',()=>{Object.assign(p,anybody());ex=(ex+1+rand(EXCUSES.length-1))%EXCUSES.length;show()},'luck'),ok=btn(label,()=>{setWho(p);then()},'thatsme'),foot=el('div','','does');foot.append(luck,ok);opts.append(foot);left.append(q,why);box.append(left,opts);show();
 let was=0;const tick=n=>{if(!box.isConnected)return;const dt=Math.min(.05,(n-was)/1000);was=n;if(hop>0&&box.offsetParent){hop=calm?0:Math.max(0,hop-dt*3.2);paint(n/1000)}requestAnimationFrame(tick)};requestAnimationFrame(tick);return box}
/* the same question again, for when you've thrown the last person away */
function askWho(then){const P=$('pick');P.innerHTML='';P.className='who';P.append(el('h2','Who\'s turning up this time?'),maker(()=>{P.hidden=true;then()}));P.hidden=false}

/* ---------- First throw: a hand shows you, then gets out of the way ---------- */
let COACH=null;
function coachStep(){if(COACH==null||scene)return;if(state!=='play'){if(COACH.k>1){COACH=null;store.set('stf-taught',1)}return}const f=active&&!active.dead?active:null;COACH.t+=1/60;
 const at=k=>{if(COACH.k!==k)COACH={k,t:0}};
 if(COACH.k<2){if(f)at(2);else at(pull?1:0)}
 else if(COACH.k===2){if(f&&f.uses>0&&!f.landed){if(f.age>.3&&COACH.t<3.4)slowmo=Math.max(slowmo,.1)}else at(3)}
 else if(COACH.t>2.6){COACH=null;store.set('stf-taught',1)}}
function coachDraw(c,t){if(COACH==null||scene||look>0||state!=='play'||$('msg').classList.contains('on')&&COACH.k===0&&COACH.t<.2)return;
 const say=(s,x,y,z=46)=>{c.save();c.textAlign='center';c.lineJoin='round';c.font=`italic 800 ${z}px "Avenir Next",sans-serif`;c.strokeStyle=INK;c.lineWidth=13;c.strokeText(s,x,y);c.fillStyle='#ffd23e';c.fillText(s,x,y);c.restore()};
 const k=COACH.k,X=SLING.x,Y=SLING.y;
 if(k===0&&ready){const u=(COACH.t%2.1)/2.1,q=ease(clamp((u-.12)/.5,0,1)),a=u>.86?1-(u-.86)/.14:Math.min(1,u*9),x=X-118*q,y=Y+62*q;c.save();c.globalAlpha=a;c.setLineDash([4,14]);line(c,[[X,Y],[x,y]],'#fff',6);c.setLineDash([]);circ(c,x,y,u>.1&&u<.72?26:0,'#ffffff55');hand(c,x,y);c.restore();say('Drag her back',X+190,Y-150)}
 if(k===1)say('Now let go',X+190,Y-150);
 if(k===2&&active&&!active.landed&&active.uses>0&&active.age>.15){const p=active.body.position,z=1+Math.sin(performance.now()/90)*.06;c.save();c.translate(clamp(p.x,V.x0+200,V.x1-200),Math.max(V.y0+150,p.y-74));c.scale(z,z);say('CLICK!',0,0,66);c.restore()}
 if(k===3)say(kills.length?'That\'s it. Get the rest.':'That\'s it!',800,250,54)}
const hand=(c,x,y)=>{for(const[k,r]of[[INK,3],['#fff',0]]){rr(c,x-7-r,y-6-r,14+r*2,40+r*2,7,k);rr(c,x-7-r,y+18-r,42+r*2,34+r*2,11,k);rr(c,x-20-r,y+24-r,20+r*2,14+r*2,7,k)}for(let i=0;i<2;i++)line(c,[[x+12+i*11,y+20],[x+12+i*11,y+32]],INK,2.4)};
