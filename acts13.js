'use strict';
/* Thursday night. Somebody's art went up early, two days before the Man. What's left is ashes, a few ribs, enough fire to
   run round with nothing on, and a bag of marshmallows. Everybody is covered by whatever they were carrying at the time. */
{
const G=GROUND,CX=590,COAL='#24140f',ASH='#4a4148';
/* a burnt timber: black, with the fire still in the cracks */
const beam=(c,a,b,w,t,n)=>{line(c,[a,b],INK,w+6);line(c,[a,b],COAL,w);const g=.45+.4*Math.sin(t*1.7+n*2.3),L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.max(3,L/22|0);c.save();c.globalAlpha=g;for(let i=1;i<m;i++){const q=i/m,x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q,r=w*.34,k=(i*7+n*3)%5-2;line(c,[[x-r,y-k*2],[x+k,y],[x+r,y+k*2]],i%2?'#ff7a1f':'#ffb03e',2.4)}c.restore()};
/* what they happened to be holding. y is up from the feet; each one covers what needs covering */
const HELD=[
 (c,t)=>{rr(c,-31,-84,62,50,5,INK);rr(c,-28,-81,56,44,3,'#fff');txt(c,'NO',0,-62,17,'#d4283c');txt(c,'PHOTOS',0,-45,12,INK)},
 c=>{rr(c,-28,-88,56,58,13,INK);rr(c,-25,-85,50,52,11,'#ff8fd0');rr(c,-20,-76,40,20,4,'#fff');txt(c,'MALLOWS',0,-62,8.5,'#a0144a');for(let i=0;i<3;i++)rr(c,-18+i*13,-50,10,9,3,'#fffaf4')},
 c=>{poly(c,[[-24,-28],[24,-28],[6,-66],[-6,-66]],INK);poly(c,[[-19,-31],[19,-31],[4.5,-62],[-4.5,-62]],'#ff7a1f');poly(c,[[-13,-42],[13,-42],[9,-51],[-9,-51]],'#fff')},
 (c,t)=>{ell(c,0,-46,37,17,INK);ell(c,0,-46,33.5,13.5,'#ff8fc8');ell(c,0,-52,20,5,'#d4609a');const N=[[25,-50],[37,-72],[28,-90]];line(c,N,INK,14);line(c,N,'#ff8fc8',9);circ(c,26,-91,8,'#ff8fc8');poly(c,[[21,-94],[8,-86],[21,-86]],INK);circ(c,26,-93,2,INK)},
 c=>{rr(c,-32,-87,64,56,3,INK);rr(c,-29,-84,58,50,2,'#c98a52');line(c,[[-29,-59],[29,-59]],'#a06c3c',2);txt(c,'THIS WAY',0,-66,10.5,INK);txt(c,'NAKED',0,-42,14,INK)},
 c=>{circ(c,0,-48,25,INK);circ(c,0,-48,22,'#c3c8d6');circ(c,0,-48,15,'#8a90a6');line(c,[[22,-48],[52,-58]],INK,9);line(c,[[23,-48],[51,-58]],'#5a4a52',5)}];
/* hats and boots are not clothes. Everybody agrees on this */
const TOPS=[c=>{ell(c,0,-114,25,5,INK);rr(c,-12,-133,24,19,6,INK);ell(c,0,-114,22,3,'#e0a24a');rr(c,-10,-131,20,17,5,'#e0a24a')},c=>{for(const d of[-1,1])poly(c,[[d*3,-115],[d*13,-130],[d*13,-111]],'#ff3f9c')},c=>{poly(c,[[-13,-113],[0,-142],[13,-113]],INK);poly(c,[[-10,-115],[0,-136],[10,-115]],'#7dffea');circ(c,0,-141,4.5,'#ffd23e')},c=>{for(let i=0;i<5;i++)circ(c,-10+i*5,-115-Math.sin(i/4*Math.PI)*4,4.6,LED[i])},c=>{rr(c,-13,-121,26,7,3,INK);rr(c,-11,-119,22,3.5,1,'#ff7a1f')},c=>{rr(c,-11,-140,22,27,2,INK);ell(c,0,-114,19,4,INK);rr(c,-11,-122,22,4,0,'#a06bff')}];
const runner=(c,x,y,s,n,t,back)=>{const w=Math.sin(t*9+n*2),j=Math.abs(Math.cos(t*9+n*2))*7,S=SK[n%5],two=n!==2&&n!==5&&n!==3,L=[[[-6,-44],[-6+w*13,-25],[-6+w*22,-4-Math.max(0,-w)*14]],[[6,-44],[6-w*13,-25],[6-w*22,-4-Math.max(0,w)*14]]];
  c.save();c.translate(x,y-j*s);c.scale(s*(back?-1:1),s);c.rotate(.07);
  adultAt(c,0,0,1,{skin:S,hair:HR[(n*3+1)%5],beard:two?0:11,bun:n===4,top:S,legs:S,oo:n%2,lx:1.4,legP:L,arms:two?[[[-13,-82],[-31,-70],[-27,-54]],[[13,-82],[31,-70],[27,-54]]]:[[[-13,-82],[-29,-96],[-27,-120+w*5]],[[13,-82],[28,-66],[20,-50]]]});
  for(const l of L){const[u,v]=l[2];rr(c,u-7,v-15,14,19,3,INK);rr(c,u-5,v-13,10,15,2,LED[n%5])}c.save();if(back&&n!==3)c.scale(-1,1);HELD[n](c,t);c.restore();if(two)for(const d of[-1,1])circ(c,d*27,-54,5,S);TOPS[n](c);c.restore();
  c.save();for(let i=0;i<3;i++){const q=(t*1.8+i/3+n*.2)%1;c.globalAlpha=(1-q)*.4;circ(c,x-(back?-1:1)*(16+q*34)*s,y-4-q*9,(4+q*9)*s,'#c9a68a')}c.restore()};
/* white, gold, on fire, "that's how I like it" */
const mallow=(c,x,y,q,t,n)=>{const k=q<.3?'#fffaf4':q<.55?'#f2cf94':q<.72?'#b8743a':'#3a2018';rr(c,x-11,y-9,22,18,7,INK);rr(c,x-8.5,y-6.5,17,13,5,k);if(q>.6&&q<.86)blaze(c,x,y-4,34,17,t,n)};
const toaster=(c,x,d,n,t)=>{const T=9.5,q=((t+n*2.7)/T)%1,out=ease(clamp((q-.76)/.08,0,1))*(1-ease(clamp((q-.96)/.04,0,1))),eat=q>.84&&q<.96,y=G+34,r=(a,b)=>a+(b-a)*out,H=[d*r(34,20),r(-66,-92)],tip=[x+d*r(132,3),y+r(-38,-99)+Math.sin(t*1.6+n)*2];
  boxy(c,x-25,y-32,50,32,['#ff5aa8','#2fb7a8','#ffd23e','#7a4bd0'][n%4]);
  adultAt(c,x,y-2,1,{skin:SK[(n*2+1)%5],hair:HR[(n+2)%5],bun:n%2===0,beard:n%2?10:0,top:['#5b8def','#c4527e','#5d6448','#ffb03e'][n%4],legs:'#3b3450',oo:eat&&Math.sin(t*13)>0,lx:d*1.8*(1-out),legP:[[[-6,-44],[d*18-6,-33],[d*19-6,-3]],[[6,-44],[d*18+6,-33],[d*19+6,-3]]],arms:[[[-13,-82],[d*8-8,-62],H],[[13,-82],[d*12+8,-60],H]]});
  if(eat){for(let i=0;i<3;i++)circ(c,x+d*(2+i*3),y-98+i*7+Math.sin(t*6)*2,3.4-i*.7,'#fffaf4')}
  else{line(c,[[x+H[0],y+H[1]],tip],INK,6);line(c,[[x+H[0],y+H[1]],tip],'#a8743f',3);mallow(c,...tip,q,t,n)}};
VENUE_ART.embers={still(c,v){sky(c,v,[[0,'#060418'],[.6,'#1f1140'],[1,'#5a2648']]);stars(c,v,330,600);hills(c,v,766,44,'#150a28',517,260);playa(c,v,'#a87c66','#4a2c38');
  glow(c,CX,G-40,420,'#ff7a1f',.35);ell(c,CX,G+10,236,25,'#2a1c22');ell(c,CX,G+8,222,21,ASH);const r=rng(77);for(let i=0;i<70;i++){const a=r()*TAU,q=Math.sqrt(r());ell(c,CX+Math.cos(a)*q*212,G+8+Math.sin(a)*q*18,4+r()*13,2+r()*3,i%3?'#6d626a':'#2c2228')}},
 live(c,v,t,b,hot,party){const p=party?partyT:0,up=ease(clamp((p-.4)/1.2,0,1)),fall=clamp((p-1.4)/.9,0,1),F=fall*fall,run=calm?t*.5:t;
  // he can see all this from where he's standing
  c.save();c.translate(1532,G-2);c.scale(.45,.45);c.translate(0,-G);bigMan(c,0,t,0);c.restore();if(p<1)bub(c,cyc(t,8,['I\'m SATURDAY, right?','What was THAT?','That\'s fine. I\'m fine.']),1500,G-240,13);
  // smoke, thinking about it
  c.save();for(let i=0;i<16;i++){const q=(t*.07+i/16)%1;c.globalAlpha=Math.sin(q*Math.PI)*.16;circ(c,CX-60+(i*53)%130+Math.sin(t*.5+i)*20+q*110,G-70-q*560,24+q*80,'#8a7a94')}c.restore();
  // half of them are round the far side
  const N=6,at=i=>{const a=run*(.62+up*.5)+i*TAU/N;return[CX+Math.cos(a)*214,G+10-Math.sin(a)*32,Math.sin(a),i]},R=Array.from({length:N},(_,i)=>at(i)).sort((a,b)=>b[2]-a[2]);
  const go=([x,y,z,i])=>runner(c,x,y,.86-z*.1,i,run*(1+up*.35),z<0);
  R.filter(q=>q[2]>0).forEach(go);
  // whatever it was, this is the rest of it
  glow(c,CX,G-60,300+up*170,'#ff7a1f',.42+.08*Math.sin(t*5)+up*.1);
  for(const[x,h,w,n]of[[-104,70,48,1],[-52,122,66,2],[18,148,74,3],[78,104,60,4],[122,62,42,5]])blaze(c,CX+x,G+2,h*(1+up*.75),w*(1+up*.2),t,n,Math.sin(t*.8+n)*9);
  c.save();c.translate(CX,G+6);
  for(const[d,h,l,n]of[[-1,236,58,1],[1,190,46,2],[-1,146,20,3]]){c.save();c.translate(d*(n===3?44:116),0);c.rotate(d*(.04+F*1.32));beam(c,[0,0],[-d*8,-h*.55],19,t,n);beam(c,[-d*8,-h*.55],[-d*l,-h],15,t,n+4);if(n<3)beam(c,[-d*6,-h*.42],[-d*l*1.05,-h*.6],10,t,n+7);if(!party||F<.6)blaze(c,-d*l,-h+4,34+n*8,20,t,n+9);c.restore()}
  for(const[a,z,n]of[[[-150,-2],[-20,-30],11],[[150,0],[12,-34],12],[[-86,4],[74,-16],13],[[-30,6],[128,-12],14]])beam(c,a,z,17,t,n);
  for(let i=0;i<30;i++){const x=-190+(i*67)%380,y=-2+(i*31)%16;glow(c,x,y,17,'#ff5a1a',.35+.35*Math.sin(t*2+i*1.9));circ(c,x,y,2.2+i%3,i%2?'#ff9a3e':'#ff5a1a')}c.restore();
  for(const[x,h,w,n]of[[-126,42,30,6],[-22,58,38,7],[56,48,34,8]])blaze(c,CX+x,G+10,h*(1+up*.7),w,t,n);
  if(F>0&&F<1||p>2.2&&p<4){const q=clamp((p-2.2)/1.8,0,1);c.save();c.globalAlpha=(1-q)*.5;for(let i=0;i<14;i++)circ(c,CX+(i-6.5)*(26+q*26),G-6-Math.abs(Math.sin(i*2.1))*q*70,14+q*34,ASH);c.restore()}
  c.save();for(let i=0;i<40+up*50;i++){const q=(t*(.16+i%4*.03)+i*.137)%1;c.globalAlpha=1-q;circ(c,CX+Math.sin(i*2.4+q*5)*(80+q*140),G-30-q*(430+up*200),1.6+i%3*.8,i%2?'#ffd23e':'#ff7a1f')}c.restore();
  sign(c,CX,196,400,56,'IT BURNED EARLY','#ff5a1a','#fff',40);sign(c,CX,264,372,28,'NOBODY REMEMBERS WHAT IT WAS','#17142a','#ffd98a',16);
  R.filter(q=>q[2]<=0).forEach(go);
  toaster(c,392,1,0,t);toaster(c,800,-1,1,t);
  if(!party)bub(c,cyc(t,4.3,['It was a giraffe.','It was a metaphor. With a slide.','Two years to build. I was IN it for the toilet queue.','They\'re not nude. They\'re between outfits.','Hold my marshmallow. Actually, don\'t.','Golden brown? No. CREMATED. As God intended.','That one\'s been running since Tuesday.','Stand back. That\'s not a stick, it\'s Kevin.','Mind the embers! Mind your EMBERS!']),CX,352,17)}};
TOUCH.embers=(c,v,t)=>{critter(c,'raccoon',868,G+4,.95,t);rr(c,876,G-30,15,13,5,INK);rr(c,878,G-28,11,9,3.5,'#fffaf4')};
Object.assign(PIECES,{charred(c,b,w,h,x,y,t=0){rr(c,x,y,w,h,3,INK);rr(c,x+2,y+2,w-4,h-4,2,COAL);const up=h>w,n=Math.max(2,(up?h:w)/17|0);c.save();c.globalAlpha=.55+.35*Math.sin(time*2+b.n*1.7);for(let i=1;i<n;i++){const q=i/n,k=(i*5+b.n)%5-2;up?line(c,[[x+3,y+h*q-k],[0,y+h*q+k],[x+w-3,y+h*q-k]],i%2?'#ff7a1f':'#ffb03e',2):line(c,[[x+w*q-k,y+3],[x+w*q+k,0],[x+w*q-k,y+h-3]],i%2?'#ff7a1f':'#ffb03e',2)}c.restore()}});
DRAW.ashes=(c,t)=>{poly(c,[[-46,-62],[46,-62],[36,0],[-36,0]],INK);poly(c,[[-42,-59],[42,-59],[33,-3],[-33,-3]],'#8a90a6');for(const u of[-20,0,20])line(c,[[u,-52],[u*.8,-8]],'#6d7288',3);ell(c,0,-60,45,10,INK);ell(c,0,-60,41,7.5,ASH);for(let i=0;i<8;i++)circ(c,-30+i*8.6,-60+(i%3-1)*3,2.6,i%2?'#ff7a1f':'#ffb03e');blaze(c,-6,-60,46,28,t,2);line(c,[[30,-20],[2,-112]],INK,6);line(c,[[30,-20],[2,-112]],'#a8743f',3);mallow(c,2,-114,.5,t,1);txt(c,'STILL HOT',0,-24,12,'#fff')};
STAGES.push({name:'It Burned Early (Bring Marshmallows)',art:'embers',id:'embers',song:0,tr:0,g:1,nocar:1,sky:9,dim:'#1a060810',crowd:'#1c0c16',hat:'',line:[3,0,8,1,14,5],
 build(a){a.b('charred',888,0,20,74);a.b('charred',950,0,20,74);a.b('charred',919,74,104,18);a.b('marsh',919,92,58,42);a.k(5,1000,0);let y=fr(a,'charred',[1060,1190],0,100,'charred',18);a.k(0,1125,0);a.b('marsh',1092,y,60,42);a.b('marsh',1092,y+42,50,36);a.k(10,1158,y);a.b('hay',1262,0,70,46);y=fr(a,'charred',[1330,1460],0,104,'charred',18);a.k(3,1395,0);a.b('marsh',1430,y,54,40);a.k(8,1366,y)}});
LINES.signs.push('I THOUGHT IT WAS SATURDAY','WILL RUN FOR MARSHMALLOWS','MY TROUSERS WERE ON THAT');LINES.party.push('ANOTHER LAP!');LINES.sky.push('WHOEVER LIT IT: WE HAVE YOUR EYEBROWS');
jokes('embers',`
launch|Mind the hot bit! It's ALL the hot bit!
launch|One lap, no trousers, go!
launch|Somebody hold my marshmallow!
launch|I'm only here to warm my cheeks!
grump|The schedule clearly says SATURDAY.
grump|Is that marshmallow vegan? Is that MAN vegan?
grump|Those people have no pockets. Where are their IDs?
grump|I was told there'd be a safety briefing.
grump|That is a very informal use of a traffic cone.
grump|My camping chair's melting and nobody's apologised.
won|Hold my fleece, I'm doing a lap!
won|I've been cold since 1994. Not any more!
won|It's burnt outside and raw inside. LIKE ME!
party|Fourth marshmallow. That's dinner.
party|I've got ash in places I can't discuss.
party|Seven laps! I've lost my camp AND my pants!
party|Dave sat down. Dave won't be sitting down again.
party|I came with a jumper. The fire has it now.
signs|BLOW ON IT FIRST
signs|NAKED LAPS: KEEP LEFT
signs|HE'S SATURDAY. THIS WAS PRACTICE
signs|FREE ASH, PLEASE TAKE SOME
sky|LOST: ONE GIANT WOODEN SOMETHING. WARM
sky|IF YOU'RE NUDE, STAND FURTHER BACK
arrive|It was supposed to last till Sunday. It didn't.
arrive|Two years to build. One bloke with a lighter.
arrive|Keep to the left, and mind the naked people.
win|EVERYBODY GETS A MARSHMALLOW
win|NO TROUSERS, NO REGRETS, SOME BLISTERS
lose|YOU DROPPED IT IN THE FIRE
lose|RAW IN THE MIDDLE
`);
}
