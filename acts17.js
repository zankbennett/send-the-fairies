'use strict';
/* The big silver couple. Every year somebody brings giant mirrored lovers to the playa, twenty-odd feet tall and polished like a tap, and
   everybody stands in front of all that love and checks their own teeth. Ours are home-made: two figures built out of facets, each
   facet with its own little sunset in it. */
{
const G=GROUND,CX=634;
/* a limb is a list of [x, y, how fat]. This rounds it off, then cuts it into facets */
const smooth=(P,n)=>{const R=[],q=i=>P[Math.max(0,Math.min(P.length-1,i))];for(let i=0;i<P.length-1;i++)for(let j=0;j<n;j++){const u=j/n,[a,b,d,e]=[q(i-1),q(i),q(i+1),q(i+2)];R.push([0,1,2].map(k=>.5*(2*b[k]+(d[k]-a[k])*u+(2*a[k]-5*b[k]+4*d[k]-e[k])*u*u+(3*b[k]-a[k]-3*d[k]+e[k])*u*u*u)))}R.push(P.at(-1));return R};
const limb=(P,seed,n=2,K=4)=>{const r=rng(seed),S=smooth(P,n),E=S.map((p,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;
   return Array.from({length:K+1},(_,j)=>{const s=Math.sin((j/K-.5)*Math.PI)+(j&&j<K?(r()-.5)*.22:0);return[p[0]+nx*p[2]*s,p[1]+ny*p[2]*s]})}),facets=[];
  for(let i=0;i<E.length-1;i++)for(let j=0;j<K;j++){const[a,b,d,e]=[E[i][j],E[i][j+1],E[i+1][j+1],E[i+1][j]];for(const p of(i+j)%2?[[a,b,d],[a,d,e]]:[[a,b,e],[b,d,e]])facets.push({p,x:(p[0][0]+p[1][0]+p[2][0])/3,y:(p[0][1]+p[1][1]+p[2][1])/3,e:r(),u:r(),rim:Math.abs((j+.5)/K-.5)*2,c:r()*5|0})}
  let edge=[...E.map(e=>e[0]),...E.map(e=>e[K]).reverse()];if(edge.reduce((a,p,i)=>{const q=edge[(i+1)%edge.length];return a+p[0]*q[1]-q[0]*p[1]},0)<0)edge.reverse();return{facets,edge}};
const flip=P=>P.map(([x,y,r])=>[2*CX-x,y,r]);
/* one stands firm. The other has done the thing with the foot */
const BODY=[[614,312,9],[611,328,26],[604,352,33],[596,377,25],[588,394,15],[580,412,28],[569,446,46],[561,498,37],[557,530,34],[554,574,43],[562,626,35],[573,682,24],[562,736,21],[549,782,12]],SLIM=BODY.map(([x,y,r],i)=>[x,y+(i<5?5:0),i>4&&i<9?r*.88:r]);
const PARTS=[[[548,566,28],[530,626,33],[519,684,23],[502,736,20],[486,782,11]],[[476,786,8],[500,789,12],[530,794,6]],flip([[550,566,28],[546,626,33],[538,678,24],[502,684,21],[462,676,11]]),flip([[466,664,8],[452,684,12],[446,708,6]]),
  BODY,[[540,787,9],[566,789,13],[598,795,6]],flip(SLIM),flip([[540,787,9],[566,789,13],[598,795,6]]),
  flip([[572,424,20],[606,470,18],[648,462,14],[680,424,11],[690,404,7]]),[[566,428,22],[598,498,20],[652,528,16],[712,520,13],[738,512,6]]].map((P,i)=>limb(P,70+i*7,i===4||i===6?1:2,i===4||i===6?4:3));
const LAYERS=[[0,1],[2,3],[4,5],[6,7],[8],[9]],FACETS=PARTS.flatMap(p=>p.facets);
let shape=null;const SHAPE=()=>{if(!shape){shape=new Path2D();for(const{edge}of PARTS){edge.forEach((p,i)=>i?shape.lineTo(...p):shape.moveTo(...p));shape.closePath()}}return shape};
/* what a facet can see: sky at the top, the sun going down, a line of hills, then an awful lot of dust */
const VIEW=[[0,'#3b478f'],[.2,'#8fa4dc'],[.36,'#dfe6fb'],[.46,'#ffc9d6'],[.52,'#fffdf4'],[.54,'#3a3560'],[.62,'#6d7296'],[.76,'#c6cde0'],[1,'#ffffff']];
const mirrored=(c,f)=>{const Y=f.p.map(p=>p[1]),a=Math.min(...Y),b=Math.max(...Y),h=b-a||1,m=(f.e-.5)*2.1,w=(f.u-.5)*h*.9,g=c.createLinearGradient(f.x-w,a-h*(.5+m),f.x+w,b+h*(.5-m));for(const[o,k]of VIEW)g.addColorStop(o,k);poly(c,f.p,g);if(f.rim>.6)poly(c,f.p,f.x%2>1?'#2a1a5a55':'#2a1a5a33');c.strokeStyle='#ffffffb0';c.lineWidth=1;c.stroke()};
const lovers=c=>{for(const L of LAYERS){c.lineJoin='round';for(const i of L){c.beginPath();PARTS[i].edge.forEach(p=>c.lineTo(...p));c.closePath();c.strokeStyle=c.fillStyle=INK;c.lineWidth=8;c.stroke();c.fill()}for(const i of L)PARTS[i].facets.forEach(f=>mirrored(c,f))}};
let seams=null;const SEAMS=()=>{if(!seams){seams=new Path2D();for(const{p}of[...PARTS[4].facets,...PARTS[6].facets]){p.forEach((q,i)=>i?seams.lineTo(...q):seams.moveTo(...q));seams.closePath()}}return seams};
const twinkle=(c,x,y,r)=>{if(r<=0)return;poly(c,[[x,y-r],[x+r*.16,y-r*.16],[x+r,y],[x+r*.16,y+r*.16],[x,y+r],[x-r*.16,y+r*.16],[x-r,y],[x-r*.16,y-r*.16]],'#fff')};
/* a person, as seen in the back of a spoon */
const smear=(c,x,y,i,b,up)=>{const j=up?Math.abs(Math.sin(b*Math.PI+i))*12:0,k=[...LED,'#fff'][i%6],w=up?Math.sin(b*Math.PI*2+i)*7:0;rr(c,x-6,y-58-j,12,34,5,k);for(const d of[-1,1]){line(c,[[x+d*3,y-26-j],[x+d*4,y]],'#3b3450',4);line(c,[[x+d*5,y-54-j],[x+d*12+w,y-(up?84:36)-j]],SK[i%5],3.5)}ell(c,x,y-68-j,5.5,11,SK[i%5]);ell(c,x,y-75-j,5.5,6,HR[i%5])};
/* a bubble that keeps clear of you, with its tail on whoever said it. y is the tip */
const quip=(c,s,x,y,z=14)=>{const L=[''];for(const w of s.split(' '))if((L.at(-1)+' '+w).length>23&&L.at(-1))L.push(w);else L[L.length-1]+=(L.at(-1)&&' ')+w;const w=Math.max(...L.map(l=>l.length))*z*.6+22,h=L.length*(z+4)+10,X=clamp(x,442+w/2,(y<650?880:744)-w/2),Y=y-12-h;rr(c,X-w/2-2.5,Y-2.5,w+5,h+5,12,INK);poly(c,[[x-10,Y+h],[x+10,Y+h],[x,y+3]],INK);rr(c,X-w/2,Y,w,h,10,'#fff');poly(c,[[x-7,Y+h-1],[x+7,Y+h-1],[x,y-1]],'#fff');L.forEach((l,i)=>txt(c,l,X,Y+(i+1)*(z+4)+1,z,INK))};
/* everybody who's come to look at the art, and what they're actually doing. Where they stand, what they say */
const SAYS=[[468,594,'I\'ve done one ankle. Since Tuesday.'],[510,714,'Have I had spinach in there ALL WEEK?'],[608,714,'We are NOT doing this in front of them, Colin!'],[652,714,'They never argue. They\'re STEEL, Jan!'],[718,726,'I\'ve never met anyone who GETS me like this.'],[558,728,'I thought it was more desert.'],[852,580,'Could everybody just move? Everybody? Ever?'],[510,714,'Oh, I look amazing. Oh no, that\'s behind me.'],[718,726,'He\'s down on one knee too! It\'s FATE!'],[852,580,'One more. You blinked. The statue\'s fine.']];
VENUE_ART.statues={still(c,v){desert(c,v,[[0,'#24226e'],[.4,'#8a5ac0'],[.68,'#ff9ab0'],[.88,'#ffd08a'],[1,'#fff0bc']],'#8a5a92','#6a4078',40);circ(c,1190,690,74,'#fff8dc');glow(c,1190,690,420,'#ffd98a',.8);hills(c,v,782,26,'#5a3468',614,170);playa(c,v,'#f0c8a0','#a87468');
  for(const[x,w]of[[566,150],[706,140]])ell(c,x-40,G+16,w,13,'#3a1a4a44');ell(c,CX,G+5,190,11,INK);ell(c,CX,G+3,185,8,'#8b93a8');
  // light thrown about on the dust, as if they'd dropped it
  const r=rng(9);for(let i=0;i<26;i++){const x=420+r()*440,y=G+14+r()*50;c.globalAlpha=.25+r()*.35;poly(c,[[x,y],[x+16+r()*16,y-3],[x+22+r()*14,y+4],[x+5,y+6]],i%3?'#fff8dc':LED[i%5])}c.globalAlpha=1;lovers(c)},
 live(c,v,t,b,hot,party){const p=party?partyT:0,lit=party?ease(clamp((p-.3)/1.4,0,1)):0,hit=1-b%1;
  if(lit){glow(c,566,520,330,'#ff3fa4',lit*(.45+hit*.3));glow(c,704,520,330,'#7dffea',lit*(.45+hit*.3))}
  c.save();c.clip(SHAPE());
  // they come on from the inside, feet first
  if(lit){c.globalCompositeOperation='multiply';for(const f of FACETS)if((G-f.y)/500<lit*1.1){c.globalAlpha=.55+.4*Math.sin(b*Math.PI+f.y*.03+f.c);poly(c,f.p,LED[(f.c+Math.floor(b))%5])}c.globalCompositeOperation='source-over';c.globalAlpha=1}
  // the queue, bent round their ankles. When it goes off, the reflections go first
  c.save();c.globalAlpha=party?.95:.72;for(let i=0;i<9;i++)smear(c,482+i*38+Math.sin(t*.6+i)*4,party?772-i%3*20:786,i,b,party);if(party)for(let i=0;i<6;i++)smear(c,[540,572,690,724,556,706][i],i<4?640:510,i+3,b+.3,1);c.restore();
  // you, all over somebody's stomach
  {const n=mode==='hunt'&&RUN?RUN.items.length:8,W=Math.sin(t*1.3)*.04;c.save();c.globalAlpha=.8;c.translate(558,652-(party?Math.abs(Math.sin(b*Math.PI))*12:0));c.scale(-.82-W,1.36+W);me(c,0,0,1,t,party?b:0,party?Math.max(n,8):n);c.restore()}
  c.strokeStyle='#ffffff66';c.lineWidth=1.2;c.stroke(SEAMS());
  // and whatever you've just thrown past them
  for(const f of flyers.filter(f=>f.t==='fly'&&!f.dead&&!f.ember&&!f.egg&&!f.junk&&f.k!=null).slice(-2)){const q=f.body.position;if(Math.abs(q.x-CX)>290||q.y<270)continue;for(const x of[572,700]){c.save();c.globalAlpha=.9;c.translate(x+(q.x-x)*.24,q.y);c.scale(-.7,1.45);proj(c,f.k,t,'fly',b);c.restore()}}
  // one glint, doing the rounds
  const s=(t%5.5)/2.6*760-60;for(const f of FACETS){const d=Math.abs(f.x-430+(f.y-300)*.5-s);if(d<46){c.globalAlpha=(1-d/46)*.85;poly(c,f.p,'#fff')}}c.restore();
  for(const[i,[x,y]]of[[586,340],[534,440],[738,446],[596,672],[804,672],[664,330]].entries())twinkle(c,x,y,26*Math.max(0,Math.sin(t*1.5+i*2.3)-.45)*(1+lit*.6));
  // one man, one cloth, two giants
  for(const d of[0,20])line(c,[[440+d,G],[462+d,G-160]],INK,7),line(c,[[440+d,G],[462+d,G-160]],'#ffd23e',3.5);for(let i=1;i<10;i++)line(c,[[440+i*2.34,G-i*17],[460+i*2.34,G-i*17]],'#ffd23e',3);
  {const w=Math.sin(t*9)*5;adultAt(c,468,G-122,.62,{skin:SK[1],hair:HR[3],beard:9,top:'#fff',legs:'#4e5f8a',lx:1.6,arms:[[[-13,-82],[-20,-62],[-6,-50]],[[13,-82],[34,-80+w],[50,-92+w]]]});rr(c,494,G-187+w*.6,11,9,2,'#ff8fd0')}
  // teeth
  adultAt(c,510,G+4,.68,{skin:SK[2],hair:'#ff5fa8',fem:1,bun:1,top:'#d8ff3e',legs:'#7a4bd0',lx:-1.6,oo:1,arms:[[[-13,-82],[-20,-92],[-5,-98]],[[13,-82],[24,-92],[6,-98]]]});
  // Jan and Colin
  {const w=Math.sin(t*7)*7,P=party;adultAt(c,P?614:606,G+4,.68,{skin:SK[0],hair:HR[2],fem:1,top:'#ff3fa4',legs:'#3b3450',lx:1.7,sad:!P,arms:P?[[[-13,-82],[-4,-66],[14,-70]],[[13,-82],[24,-74],[38,-78]]]:[[[-13,-82],[-25,-66],[-13,-54]],[[13,-82],[27,-86+w],[36,-98+w]]]});adultAt(c,P?640:652,G+4,.68,{skin:SK[3],hair:HR[1],beard:9,top:'#7dffea',legs:'#4e5f8a',lx:-1.7,sad:!P,arms:P?[[[-13,-82],[-22,-72],[-34,-70]],[[13,-82],[5,-68],[-12,-66]]]:[[[-13,-82],[-28,-70],[-34,-88-w]],[[13,-82],[28,-70],[34,-88-w]]]});if(P)heart(c,627,G-104-Math.abs(Math.sin(b*Math.PI))*6,11,'#ff3f7a')}
  // the happiest couple here, and there's one of them
  adultAt(c,718,G+16,.68,{skin:SK[4],hair:HR[0],top:'#fff',legs:'#23407a',lx:-1.7,legP:[[[-6,-44],[-24,-40],[-22,-18]],[[6,-44],[8,-20],[28,-18]]],arms:[[[-13,-82],[-26,-78],[-38,-82]],[[13,-82],[6,-66],[-6,-72]]]});circ(c,690,G-44,5,GOLD);circ(c,690,G-44,2.6,'#7a4a3a');twinkle(c,690,G-52,7+Math.sin(t*5)*3);
  // walked into it
  {adultAt(c,558,G+22,.68,{skin:SK[2],hair:HR[2],top:'#ffb03e',legs:'#c4527e',oo:1,legP:[[[-6,-44],[-26,-34],[-38,-26]],[[6,-44],[22,-34],[36,-26]]],arms:[[[-13,-82],[-22,-62],[-26,-44]],[[13,-82],[25,-96],[10,-116]]]});circ(c,562,G-60,3.6,'#ff5a6a');for(let i=0;i<4;i++){const a=t*3+i*TAU/4;twinkle(c,558+Math.cos(a)*18,G-68+Math.sin(a)*5,5)}}
  // a proper photographer, with a proper problem
  for(const d of[0,24])line(c,[[838+d*1.2,G],[840+d,G-132]],INK,7),line(c,[[838+d*1.2,G],[840+d,G-132]],'#ff8a2e',3.5);for(let i=1;i<8;i++)line(c,[[839,G-i*17],[865,G-i*17]],'#ff8a2e',3);
  adultAt(c,853,G-130,.7,{skin:SK[3],hair:HR[3],beard:8,top:'#d8ff3e',legs:'#8a7a5a',lx:-1.7,sad:!party,arms:[[[-13,-82],[-22,-66],[-34,-74]],[[13,-82],[26,-96+Math.sin(t*6)*5],[30,-118+Math.sin(t*6)*8]]]});boxy(c,812,G-193,26,18,'#3a3348',3);circ(c,812,G-184,7,INK);circ(c,812,G-184,4,'#7dffea');if(!party&&t%6.2<.12)glow(c,812,G-184,150,'#ffffff',1);
  sign(c,CX,178,430,50,'THE BIG SHINY COUPLE','#23206a','#fff',34);sign(c,CX,238,380,26,party?'GET A ROOM. GET A BIG ROOM':'YOU ARE HERE. AND HERE. AND HERE',party?'#d8ff3e':'#ff3f9c',party?INK:'#fff',15);
  if(party){beams(c,CX,G-40,6,t,LED,800,.34,.14*lit);for(let i=0;i<9;i++){const u=(t*.22+i/9)%1;c.globalAlpha=(1-u)*lit;heart(c,CX+Math.sin(i*2.6+t)*150,440-u*250,9+i%3*4,LED[i%5])}c.globalAlpha=1}
  else{const[x,y,s]=SAYS[Math.floor(t/4)%SAYS.length];quip(c,s,x,y)}}};
TOUCH.statues=(c,v,t)=>{critter(c,'raccoon',462,G+26,.8,t);line(c,[[482,G+24],[486,G+2]],INK,4);ell(c,486,G-4,8,10,INK);ell(c,486,G-4,5.5,7.5,'#eaf3ff')};
/* a small one for the camp, drawn once */
let mini=null;DRAW.lovers=(c,t)=>{if(!mini){mini=document.createElement('canvas');mini.width=400;mini.height=520;const q=mini.getContext('2d');q.translate(-CX+200,-290);lovers(q)}c.drawImage(mini,-61,-157,122,158.6);rr(c,-54,-7,108,11,3,INK);rr(c,-51,-5,102,7,2,GOLD);twinkle(c,-12,-138,11*Math.max(.2,Math.sin(t*2)));twinkle(c,26,-96,9*Math.max(0,Math.sin(t*2+2)))};
LOOT.statues={z:'M',d:'lovers',n:'A garden-sized mirrored couple',why:'They\'ve been hugging since Tuesday. Everybody does their hair in them.'};
/* the same couple, three times, by somebody with less money: two mirrors and a mirrorball for a head */
STAGES.push({name:'The Big Shiny Couple',art:'statues',id:'statues',song:0,tr:0,g:1,noflip:1,dim:'#1a082808',crowd:'#4a2850',hat:'phone',line:[0,8,2,16,1,4],
 build(a){let y=fr(a,'truss',[906,1018],0,98);a.k(2,962,0);for(const d of[-1,1])a.b('mirror',962+d*22,y,28,72);a.b('glass',962,y+72,84,12);a.b('disco',962,y+84,44,44);
  for(const x of[1122,1252])a.b('mirror',x,0,26,116);a.b('truss',1187,116,170,16);a.k(0,1187,0);a.b('crystal',1130,132,30,54);a.k(1,1187,132);a.b('crystal',1244,132,30,54);
  y=fr(a,'wood',[1364,1484],0,100);a.k(9,1424,0);a.b('mirror',1384,y,28,70);a.b('mirror',1464,y,28,70);a.k(3,1424,y);a.b('glass',1424,y+70,116,12);a.b('disco',1424,y+82,42,42)}});
LINES.signs.push('PLEASE DO NOT LICK THE LOVE','OBJECTS IN MIRROR ARE DUSTIER THAN THEY THINK');LINES.party.push('I just high-fived my own reflection. It started it.');LINES.sky.push('TO THE MAN PROPOSING TO HIMSELF: HE SAID YES');
jokes('statues',`
launch|Mirror, mirror, HERE I COME!
launch|I can see my house from me!
launch|Nobody move, I'm checking my lippy!
launch|There's two of me! There's NINE of me!
launch|Objects in mirror are FASTER!
grump|Who's that miserable sod in the shin? Oh.
grump|You've left a handprint on true love.
grump|They've been hugging for days. Nobody's working.
grump|I have been in this photo queue since Wednesday.
grump|Is that my bald spot? Is that EVERYONE'S view?
grump|It's very big and I can see up my own nose.
grump|That's not a kiss. That's a health and safety issue.
won|I looked in the ankle and I LIKED what I saw!
won|I'm shiny on the inside!
won|Hold me! Like that! But twenty feet up!
party|My reflection's a better dancer. Look at him go.
party|I got off with somebody gorgeous. It was a kneecap.
party|They lit up! I thought that was just me!
party|I said sorry to myself. I was very gracious.
party|He's polished one whole buttock. Give him a clap.
signs|PHOTO QUEUE: THREE HOURS FROM HERE
signs|YOU LOOK FINE. MOVE ALONG
signs|NO SNOGGING THE ART. IT'S TAKEN
signs|POLISHER WANTED. MUST LIKE ANKLES
sky|YOU HAVE SOMETHING IN YOUR TEETH. YES, YOU
sky|WHOEVER LICKED THE STATUE: WE HAVE YOUR TONGUE
arrive|Twenty feet of true love. Everybody's looking at their own hair.
arrive|You can see the whole sunset in them. And your outfit. Sorry.
arrive|They're made of steel, they're madly in love and they've got no faces.
win|LOVE IS ALL AROUND. SO IS YOUR FACE
win|YOU MADE THE BIG SHINY ONES BLUSH
lose|TAKE A LONG HARD LOOK AT YOURSELF
lose|IT'S NOT YOU. IT'S ALL NINE OF YOU
`);
}
