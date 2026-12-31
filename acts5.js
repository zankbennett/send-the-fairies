'use strict';
/* Wellness, rope, rings and a very large heart. */
/* A grown adult, feet at the origin, about 118 tall. o: skin, hair, top, legs, arms [[elbow,hand],[elbow,hand]], beard, bun, robe */
function adult(c,o){const L=(p,k,w)=>{line(c,p,INK,w+3);line(c,p,k,w)},S=o.skin,T=o.top;
  if(!o.robe)for(const[i,d]of[-1,1].entries())L(o.legP?o.legP[i]:[[d*6,-44],[d*8,-22],[d*8,-3]],o.legs,9);
  const fig=r=>[[-13-r,-88],[13+r,-88],[13.5+r,-72],[8.5+r,-60],[12.5+r,-41],[-12.5-r,-41],[-8.5-r,-60],[-13.5-r,-72]];poly(c,o.robe?[[-15,-88],[15,-88],[23,-1],[-23,-1]]:o.fem?fig(2.4):[[-16,-88],[16,-88],[12,-40],[-12,-40]],INK);poly(c,o.fem&&!o.robe?fig(0):o.robe?[[-13,-86],[13,-86],[20.5,-3],[-20.5,-3]]:[[-13.5,-86],[13.5,-86],[10,-42],[-10,-42]],T);
  if(o.robe){line(c,[[0,-84],[2,-4]],shade(T,-.2),2);line(c,[[-15,-54],[15,-54]],o.robe,4)}
  for(const a of o.arms){L(a,o.sleeve||S,7);circ(c,...a.at(-1),4.4,S)}
  rr(c,-4,-94,8,8,2,S);ell(c,0,-105,12.6,14,INK);ell(c,0,-105,10.6,12,S);c.fillStyle=o.hair;c.beginPath();c.ellipse(0,-110,11,8,0,Math.PI,TAU);c.fill();if(o.bun)circ(c,0,-121,6,o.hair);if(o.beard){c.beginPath();c.ellipse(0,-101,9,o.beard,0,0,Math.PI);c.fill()}
  if(o.zen){for(const d of[-1,1]){c.strokeStyle=INK;c.lineWidth=1.6;c.beginPath();c.arc(d*4.2,-107,2.6,.2,Math.PI-.2);c.stroke()}}else for(const d of[-1,1]){circ(c,d*4.2,-107,2.8,'#fff');circ(c,d*4.2+(o.lx||0),-107,1.5,INK)}
  c.strokeStyle=o.beard?'#fff':INK;c.lineWidth=1.7;c.beginPath();o.sad?c.arc(0,-96,3,Math.PI+.2,-.2):o.oo?c.arc(0,-99,2.6,0,TAU):c.arc(0,-101,3.4,.2,Math.PI-.2);c.stroke()}
const SK=['#e0a878','#8a5638','#f0c3a0','#b87a50','#6b4530'],HR=['#3a241c','#1a1420','#c9853a','#8f8a94','#5a2f1e'];
const at=(c,x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,Math.abs(s));f();c.restore()};
Object.assign(PIECES,{
 aircan(c,b,w,h,x,y){rr(c,x,y+4,w,h-4,5,INK);rr(c,x+2,y+6,w-4,h-8,4,'#cfeefa');rr(c,x+4,y,w-8,8,3,INK);rr(c,x+6,y+2,w-12,5,2,'#fff');rr(c,x+2,y+h*.38,w-4,h*.36,0,'#3aa6d8');txt(c,'AIR',0,y+h*.55,12,'#fff');txt(c,'VEGAN',0,y+h*.69,6.5,'#fff')},
 chocbar(c,b,w,h,x,y){rr(c,x,y,w,h,4,INK);rr(c,x+2,y+2,w-4,h-4,3,'#6b3a22');const n=Math.max(1,Math.round(w/22)),m=Math.max(1,Math.round(h/22)),u=(w-4)/n,v=(h-4)/m;for(let i=0;i<n;i++)for(let j=0;j<m;j++){rr(c,x+3.5+i*u,y+3.5+j*v,u-3,v-3,2,'#8a5030');rr(c,x+5+i*u,y+5+j*v,u-7,2,1,'#b9764c')}},
 mug(c,b,w,h,x,y,t){c.strokeStyle=INK;c.lineWidth=11;c.beginPath();c.arc(-x-2,y+h*.52,h*.22,-1.5,1.5);c.stroke();c.strokeStyle='#c9603f';c.lineWidth=6;c.stroke();rr(c,x,y,w,h,9,INK);rr(c,x+2.5,y+2.5,w-5,h-5,7,'#d9704a');rr(c,x+4,y+3,w-8,h*.17,5,'#4a2415');for(let i=0;i<4;i++)poly(c,[[x+6+i*(w-12)/4,y+h*.46],[x+6+(i+.5)*(w-12)/4,y+h*.32],[x+6+(i+1)*(w-12)/4,y+h*.46]],'#ffd98a');heart(c,0,y+h*.7,h*.13,'#fff0d0');for(let i=0;i<2;i++){const q=(t*.5+i*.5)%1;c.globalAlpha=.5*(1-q);circ(c,(i-.5)*w*.4+Math.sin(t*2+i)*4,y-q*34,5+q*7,'#fff')}c.globalAlpha=1},
 marsh(c,b,w,h,x,y){rr(c,x,y,w,h,h*.36,INK);rr(c,x+2.5,y+2.5,w-5,h-5,h*.32,b.c%2?'#ffd1e0':'#fffaf4');rr(c,x+8,y+6,w-16,5,2.5,'#fff');for(const d of[-1,1])circ(c,d*w*.14,1,2.6,INK);line(c,[[-3,8],[3,8]],INK,2)},
 tiedcouch(c,b,w,h,x,y){rr(c,x,y,w,h,10,INK);rr(c,x+3,y+3,w-6,h*.5,8,'#7d9a6c');rr(c,x+3,y+h*.45,w-6,h*.42,6,'#93b57e');for(const d of[-1,1])rr(c,d*(w/2-9)-7,y+h*.28,14,h*.6,6,'#6b875c');const R=(p)=>{line(c,p,INK,6);line(c,p,'#d4283c',3.4)};for(const u of[-.3,0,.3])R([[u*w,y],[u*w,-y]]);R([[x,y+h*.35],[-x,y+h*.35]]);for(const u of[-.15,.15])R([[(u-.15)*w,y+h*.35],[u*w,y+h*.72],[(u+.15)*w,y+h*.35]]);circ(c,0,y+h*.35,6,'#d4283c')},
 knot(c,b,w,h,x,y){circ(c,0,0,w/2,INK);circ(c,0,0,w/2-3,'#c9905a');c.save();c.beginPath();c.arc(0,0,w/2-3,0,TAU);c.clip();for(const a of[.5,-.8,1.7]){c.save();c.rotate(a);for(let i=-1;i<2;i++){line(c,[[-w,i*11],[w,i*11]],'#7a4a28',10);line(c,[[-w,i*11],[w,i*11]],'#e3b078',6.5)}c.restore()}c.restore();line(c,[[w*.3,w*.3],[w*.5,w*.5]],'#e3b078',6)},
 ringy(c,b,w,h,x,y){for(const[k,q]of[[INK,13],['#ffd23e',7.5]]){c.strokeStyle=k;c.lineWidth=q;c.beginPath();c.arc(0,0,w/2-6,0,TAU);c.stroke()}for(let i=0;i<8;i++){const a=i*TAU/8;circ(c,Math.cos(a)*(w/2-6),Math.sin(a)*(w/2-6),2,'#fff')}},
 crash(c,b,w,h,x,y){rr(c,x,y,w,h,7,INK);rr(c,x+2.5,y+2.5,w-5,h-5,5,['#3a8fe0','#ff5aa8','#ffb52e','#46c08a','#a06bff'][b.c]);rr(c,x+6,y+6,w-12,4,2,'#ffffff88');txt(c,'LAND HERE',0,7,13,'#fff')},
 trunk(c,b,w,h,x,y,t){rr(c,x,y,w,h,6,INK);rr(c,x+2.5,y+2.5,w-5,h-5,4,'#5a2a6a');for(const u of[-.34,.34])rr(c,u*w-4,y+2,8,h-4,0,'#e8b93e');rr(c,x+3,y+h*.32,w-6,4,0,'#e8b93e');txt(c,'HATS',0,y+h*.72,14,'#fff');for(let i=0;i<5;i++){c.save();c.translate(-w*.3+i*w*.15,y);c.rotate((i-2)*.25);ell(c,0,-9,4,11,LED[i]);c.restore()}}});
const V5={
/* ---- Breathwork ---- */
breath:{still(c,v){sky(c,v,[[0,'#8fc7d9'],[.6,'#f7dccb'],[1,'#fff1dd']]);hills(c,v,745,60,'#c7a8a0',711,240);playa(c,v,'#efdcc2','#b99c84');geo(c,590,300,'#ffffff66','#b4d8d8');line(c,[[330,520],[330,GROUND]],'#8a5a3b',9);
   sign(c,590,322,350,62,'BREATHWORK: FREE','#2d6f7c','#fff',29);sign(c,590,390,190,28,'AIR NOT INCLUDED','#fff',INK,16)},
 live(c,v,t,b){const q=(Math.sin(t*1.1)+1)/2;// everybody inflates together
   for(let i=0;i<4;i++){const x=384+i*100,up=i===2?70+q*46:0,y=GROUND-6-up,S=SK[i],r=17+q*22+(i===2?14:0);rr(c,x-56,GROUND-9,112,9,4,LED[i]);c.save();c.translate(x,y);if(i===2)c.rotate(Math.sin(t)*.12);line(c,[[14,-9],[52,-7]],INK,14);line(c,[[14,-9],[52,-7]],['#7d6a9a','#3f6f63','#b5476f','#4e5f8a'][i],10);circ(c,55,-10,5,S);ell(c,0,-10-r*.45,22+r*.35,r*.72+3,INK);ell(c,0,-10-r*.45,20+r*.35,r*.72,['#e9e1d3','#ffd23e','#ff8fc8','#7dffea'][i]);circ(c,-38,-11,12.5,INK);circ(c,-38,-11,10.5,S);ell(c,-46,-10,5,10,HR[i]);ell(c,-36,-17,2,2+q*3,INK);c.restore();
     if(i===2){line(c,[[x+20,y],[x+42,GROUND-26]],'#fff',2.5);rr(c,x+34,GROUND-28,18,24,3,'#6b7487');txt(c,'DEB',x+43,GROUND-12,6.5,'#fff')}
     for(let j=0;j<3;j++){const p=(t*.35+j/3)%1;if(q<.6){c.globalAlpha=(1-p)*.55*(1-q);circ(c,x-36+Math.sin(j+t)*6,y-26-p*46,5+p*9,'#fff')}}c.globalAlpha=1}
   at(c,752,GROUND+3,1.12,()=>{adult(c,{skin:SK[0],hair:HR[2],bun:1,beard:11,zen:1,robe:'#c98a4a',top:'#f3ead8',sleeve:'#f3ead8',arms:[[[-13,-82],[-30,-70],[-34,-92-q*14]],[[13,-82],[30,-70],[34,-92-q*14]]]});line(c,[[8,-101],[14,-97]],INK,2.4);for(let i=0;i<7;i++)circ(c,-9+i*3,-84+Math.sin(i/6*Math.PI)*12,2.6,'#8a5a3b')});
   txt(c,q>.5?'INNNNN':'OUUUUT',660,500,36+q*12,'#2d6f7c');
   bub(c,cyc(t,4.2,['Breathe in. Hold. Hold. Venmo. Hold.','I have been breathing wrong for 41 years.','That is not trauma. That is lunch.','I remember being born. It was crowded.','Dave has ascended. Get his feet.','Out through the mouth. Not words, Dave.','The premium tier includes exhaling.']),590,560,17)}},
/* ---- Cacao ---- */
cacao:{still(c,v){sky(c,v,[[0,'#40233a'],[.55,'#c4603f'],[1,'#ffcf8a']]);circ(c,1240,250,58,'#ffe3b0');hills(c,v,745,70,'#7a3f36',722,250);playa(c,v,'#cf9462','#7a4a34');for(const[x,k]of[[v.x0+80,'#e9d2a8'],[330,'#d98a5a']]){poly(c,[[x-105,GROUND],[x,470],[x+105,GROUND]],INK);poly(c,[[x-99,GROUND-2],[x,480],[x+99,GROUND-2]],k);poly(c,[[x-24,GROUND-2],[x,640],[x+24,GROUND-2]],shade(k,-.45))}
   sign(c,600,290,400,62,'CACAO CEREMONY','#6b2f1c','#ffe0a8',37);sign(c,600,358,330,30,'(HOT CHOCOLATE WITH A WAIVER)','#fff',INK,16)},
 live(c,v,t,b){// the pot
   for(let i=0;i<6;i++){const q=(t*1.4+i/6)%1;glow(c,548+i*21,GROUND-6-q*34,26-10*q,i%2?'#ff6a1a':'#ffd23e',1-q)}for(let i=0;i<4;i++)line(c,[[540+i*28,GROUND-4],[572+i*28,GROUND-12]],'#4a2a1c',9);
   ell(c,600,GROUND-74,86,62,INK);ell(c,600,GROUND-74,81,57,'#3a3444');ell(c,600,GROUND-118,78,17,INK);ell(c,600,GROUND-118,72,13,'#5a2c18');for(let i=0;i<5;i++){const q=(t*.9+i*.21)%1;circ(c,555+i*23,GROUND-119-Math.sin(q*Math.PI)*7,6*q,'#8a5030')}for(let i=0;i<5;i++){const q=(t*.25+i/5)%1;c.globalAlpha=.4*(1-q);circ(c,570+i*16+Math.sin(t+i)*12,GROUND-134-q*150,10+q*24,'#fff')}c.globalAlpha=1;
   const s=Math.sin(t*1.5)*30;at(c,720,GROUND,1.2,()=>adult(c,{skin:SK[2],hair:HR[0],bun:1,robe:'#d4603c',zen:1,top:'#fff6e6',sleeve:'#fff6e6',arms:[[[-13,-82],[-30,-84],[-62+s*.4,-116]],[[13,-82],[28,-66],[12,-60]]]}));line(c,[[640+s*.5,GROUND-146],[604+s,GROUND-112]],INK,9);line(c,[[640+s*.5,GROUND-146],[604+s,GROUND-112]],'#a8743f',5.5);
   // the congregation: weeping, moustached with it
   for(let i=0;i<3;i++){const x=[352,412,476][i],w=Math.sin(t*2+i)*2;at(c,x,GROUND,.95,()=>{adult(c,{skin:SK[i+1],hair:HR[i+1],top:['#7a8f6a','#c9a0c4','#e9d2a8'][i],legs:'#6b5a48',sad:1,lx:Math.sin(t+i),arms:[[[-13,-82],[-20,-62],[-4,-72+w]],[[13,-82],[20,-62],[4,-72+w]]]});rr(c,-9,-86+w,18,15,4,INK);rr(c,-7,-84+w,14,11,3,'#d9704a');line(c,[[-6,-99],[6,-99]],'#4a2415',3);const q=(t*.8+i*.3)%1;for(const d of[-1,1])ell(c,d*6,-103+q*22,1.8,3,'#8fe0ff')})}
   bub(c,cyc(t,4.2,['It is not hot chocolate. It is a CEREMONY.','Drink with intention. No marshmallows.','My heart is open. So are my bowels.','The cacao says quit my job. It never met my landlord.','Stir clockwise, Brenda. CLOCKWISE.','I cried. Then I asked for whipped cream.','Notes of earth, love and Nesquik.']),620,535,17)}},
/* ---- Shibari ---- */
rope:{still(c,v){wide(c,v,v.y0,GROUND-v.y0,'#3a1c30');for(let i=0,x=v.x0;x<v.x1;x+=120,i++)poly(c,[[x,v.y0],[x+120,v.y0],[x+104,GROUND],[x+16,GROUND]],i%2?'#4e2438':'#5e2c40');for(let i=0;i<9;i++){const x=v.x0+80+i*190;glow(c,x,300,110,'#ffb060',.4);line(c,[[x,v.y0],[x,280]],INK,2.5);circ(c,x,300,21,INK);circ(c,x,300,18,'#ffd9a0')}floor(c,v,'#8a5a3b','#4a2c20');
   for(const x of[366,826]){line(c,[[x,GROUND],[x,176]],INK,22);line(c,[[x,GROUND],[x,176]],'#a8743f',15)}line(c,[[330,186],[862,186]],INK,24);line(c,[[330,186],[862,186]],'#c08a50',17);sign(c,596,206,420,56,'SHIBARI FOR BEGINNERS','#d4283c','#fff',30);sign(c,596,268,340,28,'FULLY CLOTHED. FULLY STUCK.','#fff',INK,16)},
 live(c,v,t,b){const R=(p,w=4)=>{line(c,p,INK,w+2.6);line(c,p,'#e3b078',w)},s=Math.sin(t*.9)*9;
   // a man in a sleeping bag, doing his emails
   R([[440,192],[430+s,440]]);R([[560,192],[550+s,440]]);c.save();c.translate(490+s,462);rr(c,-84,-24,150,48,24,INK);rr(c,-81,-21,144,42,21,'#4e8a6a');for(let i=0;i<5;i++){R([[-58+i*24,-22],[-46+i*24,22]],3);R([[-46+i*24,-22],[-58+i*24,22]],3)}circ(c,72,-2,19,INK);circ(c,72,-2,16,SK[0]);c.fillStyle=HR[3];c.beginPath();c.arc(74,-4,16.5,-1.9,1.2);c.fill();for(const d of[0,10])circ(c,63+d,-5,3,'#fff'),circ(c,64+d,-4,1.6,INK);line(c,[[64,7],[72,6]],INK,2);rr(c,92,-34,26,20,3,INK);rr(c,94,-32,22,16,2,'#bfe9ff');line(c,[[94,-10],[104,-16]],SK[0],6);c.restore();
   // office chair, exquisitely bound
   R([[700,192],[700-s,410]]);c.save();c.translate(700-s,456);c.rotate(-s*.006);rr(c,-24,-50,48,52,10,INK);rr(c,-21,-47,42,46,8,'#4e5f8a');rr(c,-32,2,64,15,7,INK);rr(c,-29,4,58,11,5,'#5f73a6');line(c,[[0,16],[0,38]],INK,8);for(const d of[-1,0,1]){line(c,[[0,36],[d*24,46]],INK,6);circ(c,d*24,50,5,INK)}for(const u of[-12,0,12])R([[u,-49],[u,16]],2.6);R([[-23,-30],[0,-14],[23,-30]],2.6);R([[-23,-10],[23,-10]],2.6);c.restore();
   // the instructor, who has made an error
   at(c,696,GROUND,1.15,()=>{adult(c,{skin:SK[3],hair:HR[1],beard:9,oo:1,top:'#2a2030',legs:'#5a4a6a',lx:Math.sin(t*3)*1.4,arms:[[[-13,-82],[-22,-66],[-4,-62]],[[13,-82],[22,-66],[4,-62]]]});for(let i=0;i<8;i++)R([[-19+Math.sin(i)*3,-80+i*8],[19,-76+i*8]],3);R([[0,-60],[30,-20+Math.sin(t*4)*3],[52,-6]],3)});
   // student, with the manual and no hope
   at(c,452,GROUND,1.05,()=>{adult(c,{skin:SK[2],hair:HR[2],bun:1,top:'#e8a0b8',legs:'#3f6f63',lx:1.2,arms:[[[-13,-82],[-24,-66],[4,-66]],[[13,-82],[26,-70],[22,-60]]]});rr(c,0,-80,34,26,2,INK);rr(c,2,-78,30,22,1,'#fff');txt(c,'KNOTS',17,-69,7.5,INK);txt(c,'vol. 9',17,-60,6,INK)});
   critter(c,'cat',540,GROUND-2,1.25,t);circ(c,582+Math.sin(t*1.4)*14,GROUND-16,14,INK);circ(c,582+Math.sin(t*1.4)*14,GROUND-16,11.5,'#d4283c');
   bub(c,cyc(t,4.2,['The safe word is Daft Punk.','Has anybody got scissors? Asking quietly.','I was a Boy Scout. I have learned nothing.','Trust the rope. Do not trust Martin.','He has been up there since Tuesday.','Who tied the facilitator to the generator?','I cannot feel my feet. Namaste.','It is very intimate. He is replying-all.']),600,580,17)}},
/* ---- Swing City ---- */
swing:{still(c,v){sky(c,v,[[0,'#3f7fe0'],[.55,'#ffb38a'],[1,'#ffe6b0']]);hills(c,v,745,70,'#a8708a',733,250);playa(c,v,'#f0c890','#b5805a');
   for(const x of[318,858]){line(c,[[x-34,GROUND],[x,120]],INK,17);line(c,[[x+34,GROUND],[x,120]],INK,17);line(c,[[x-34,GROUND],[x,120]],'#ff5aa8',10);line(c,[[x+34,GROUND],[x,120]],'#ff5aa8',10)}line(c,[[300,122],[1500,122]],INK,20);line(c,[[300,122],[1500,122]],'#7dffea',12);line(c,[[1496,120],[1530,GROUND]],INK,17);line(c,[[1496,120],[1530,GROUND]],'#ff5aa8',10);
   sign(c,590,64,300,46,'SWING CITY','#ff3f9c','#fff',32);
   rr(c,372,GROUND-58,206,58,5,INK);rr(c,376,GROUND-54,198,50,4,'#5a3a9a');txt(c,'JUDGES (ALSO ON MUSHROOMS)',475,GROUND-22,10.4,'#fff')},
 live(c,v,t,b){const N=5,X=i=>356+i*117,top=128,L=196,sw=(i,u)=>Math.sin(u*2.1+i*Math.PI)*.42,P=(i,u)=>[X(i)+Math.sin(sw(i,u))*L,top+Math.cos(sw(i,u))*L];
   for(let i=0;i<N;i++){const[x,y]=P(i,t);line(c,[[X(i),top],[x,y-13]],INK,5);line(c,[[X(i),top],[x,y-13]],'#fff',2.4);c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.arc(x,y,13,0,TAU);c.stroke();c.strokeStyle='#ffd23e';c.lineWidth=5;c.stroke()}
   // ring to ring to ring: half a swing on each, then let go exactly when it matters
   const H=Math.PI/2.1;for(let g=0;g<3;g++){const u=t/H+.25+g*2,cyc6=((u%6)+6)%6,i=Math.floor(cyc6),q=cyc6-i;let x,y,air=0,K=LED[g*2%5];
     if(i<N){[x,y]=P(i,t);if(q>.72){const e=(q-.72)/.28,[a,d]=i+1<N?P(i+1,t):[X(N-1)+110,GROUND-150];x+=(a-x)*e;y+=(d-y)*e-Math.sin(e*Math.PI)*46;air=Math.sin(e*Math.PI)}}else{x=X(N-1)+110+q*30;y=GROUND-150-Math.abs(Math.cos(q*Math.PI*2))*90*(1-q);air=1}
     const lean=Math.cos(t*2.1+(i%N)*Math.PI)*.5,S=SK[(g+2)%5];c.save();c.translate(x,y+8);c.rotate(-lean+air*(g===1?q*9:.4));const Q=(p,k,w)=>{line(c,p,INK,w+3);line(c,p,k,w)},k=air*18;
     Q([[-5,0],[-7,26],[-7,40]],S,6.5);Q([[5,0],[7,26],[7,40]],S,6.5);for(const d of[-1,1])Q([[d*5,76],[d*(8+k),96-k*.5],[d*(6+k*1.8),118-k]],K,8);poly(c,[[-13,38],[13,38],[9,80],[-9,80]],INK);poly(c,[[-11,40],[11,40],[7,78],[-7,78]],K);for(let j=0;j<5;j++)circ(c,-6+j*3,46+j*6,1.7,'#fff');line(c,[[-10,60],[10,60]],'#fff',3);
     circ(c,0,28,12,INK);circ(c,0,28,10,S);c.fillStyle=HR[g+1];c.beginPath();c.arc(0,26,10.5,Math.PI,TAU);c.fill();rr(c,-11,20,22,4.5,2,LED[(g+3)%5]);for(const d of[-1,1])circ(c,d*3.8,29,1.7,INK);if(g===0){for(const d of[-1,1])ell(c,d*4,33.5,4.5,1.8,HR[1])}else line(c,[[-3,34],[3,34]],INK,1.7);c.restore()}
   // trampoline and the scoring
   line(c,[[706,GROUND-34],[874,GROUND-34]],INK,12);line(c,[[708,GROUND-34],[872,GROUND-34]],'#2f3a6a',6);for(const x of[716,790,864])line(c,[[x,GROUND-30],[x,GROUND]],INK,6);
   for(let i=0;i<3;i++){const x=408+i*66,up=Math.max(0,Math.sin(t*1.3+i*.7))*10;circ(c,x,GROUND-76,14,INK);circ(c,x,GROUND-76,12,SK[i]);shades(c,x,GROUND-78,20);ell(c,x,GROUND-87,13,5,HR[i+1]);line(c,[[x+18,GROUND-58],[x+18,GROUND-92-up]],INK,4);rr(c,x+1,GROUND-122-up,36,27,3,INK);rr(c,x+3,GROUND-120-up,32,23,2,'#fff');txt(c,[cyc(t,5,['9.8','10','8.5']),cyc(t,5,['10','YES','11']),cyc(t,5,['FISH','WHY','BLUE'])][i],x+19,GROUND-103-up,12,'#d4145a')}
   bub(c,cyc(t,4.2,['Let go! Of the past! AND THE RING!','Chalk is not a food group, Dave.','I came for the rings. I am now stuck on ring four.','My shoulder has joined another camp.','You must be this flexible to queue.','Dismount? What dismount?','It is just monkey bars with a waiver.']),600,560,17)}},
/* ---- Robot Heart, more or less ---- */
rheart:{still(c,v){sky(c,v,[[0,'#050316'],[.55,'#170c3c'],[.85,'#3a1a5c'],[1,'#6a2f6e']]);stars(c,v,260,640);glow(c,590,640,460,'#ff3f7a',.35);hills(c,v,752,50,'#160c30',744,260);playa(c,v,'#6a4a6c','#33203f');glow(c,594,GROUND+20,430,'#ff5c86',.4);},
 live(c,v,t,b){const hit=Math.pow(1-b%1,2);
   heartCar(c,594,GROUND-2,1.06,t,b);
   bub(c,cyc(t,4.2,['Sunset set! It is 4 a.m.','This coat cost more than the bus.','I do not dance. I shimmer.','We are not posing. We are pausing.','Careful, that is vintage faux yak.','Has anyone seen my other chandelier?','My stylist has a stylist.','You cannot sit with us. You cannot sit in this at all.','The ladder is full. The bus is for LOOKING at.']),1120,300,17)}}};
/* Frankly overdressed */
function fancy(c,x,y,s,t,n,beat){c.save();c.translate(x,y);c.scale(n%2?-s:s,s);const S=SK[n%5],K=['#e8b93e','#ff3f9c','#2fb7a8','#7a4bd0','#f3f0ff','#d4283c'][n%6],m=n%6,h=Math.sin(beat*Math.PI+n)*4,up=Math.abs(Math.sin((beat+n*.2)*Math.PI))*5,L=(p,k,w)=>{line(c,p,INK,w+3);line(c,p,k,w)},wv=Math.sin(t*3+n)*5;
  c.translate(h*.5,-up*.6);
  // whatever is happening behind the shoulders
  if(m===0)for(let i=0;i<9;i++){const a=-Math.PI+i*Math.PI/8;c.save();c.translate(0,-80);c.rotate(a+Math.sin(t*2+i)*.03);ell(c,46,0,36,9,INK);ell(c,46,0,33,7,i%2?'#2fb7a8':'#3f6fe0');circ(c,70,0,7,'#ffd23e');circ(c,70,0,3.6,'#3a2a8a');c.restore()}
  if(m===3){c.fillStyle=INK;c.beginPath();c.moveTo(-16,-92);c.lineTo(16,-92);c.quadraticCurveTo(50+wv,-40,44+wv,0);c.lineTo(-44+wv,0);c.quadraticCurveTo(-50+wv,-40,-16,-92);c.fill();c.fillStyle='#3a1f6a';c.beginPath();c.moveTo(-14,-90);c.lineTo(14,-90);c.quadraticCurveTo(46+wv,-40,40+wv,-3);c.lineTo(-40+wv,-3);c.quadraticCurveTo(-46+wv,-40,-14,-90);c.fill();for(let i=0;i<14;i++)circ(c,-34+(i*17)%70+wv*.6,-12-(i*13)%60,2.4,LED[(i+Math.floor(beat*2))%5])}
  if(m===4)for(let i=0;i<12;i++){const a=-Math.PI*1.08+i*Math.PI*1.16/11;line(c,[[0,-104],[Math.cos(a)*50,-104+Math.sin(a)*50]],INK,5);line(c,[[0,-104],[Math.cos(a)*50,-104+Math.sin(a)*50]],GOLD,2.8);circ(c,Math.cos(a)*50,-104+Math.sin(a)*50,3.6,'#fff')}
  for(const d of[-1,1]){L([[d*6,-44],[d*8+h,-22],[d*8,-8]],m===2?'#1a1420':S,8);rr(c,d*8-7,-20,14,20,3,INK);rr(c,d*8-5,-18,10,13,2,K);rr(c,d*8-5.5,-5,11,4,1,'#fff')}
  // the garment
  if(m===1||m===5){poly(c,[[-14,-90],[14,-90],[32+wv,-12],[-32+wv,-12]],INK);poly(c,[[-12,-88],[12,-88],[29+wv,-14],[-29+wv,-14]],K);for(let i=0;i<20;i++){const v=-82+(i*7)%66,w=6+(v+88)*.28;circ(c,Math.sin(i*2.4)*w,v,1.5+Math.abs(Math.sin(t*5+i))*1.5,'#fff')}}
  else{poly(c,[[-16,-90],[16,-90],[13,-38],[-13,-38]],INK);poly(c,[[-13.5,-88],[13.5,-88],[10.5,-40],[-10.5,-40]],K);for(let i=0;i<9;i++)circ(c,-7+(i*5)%15,-82+i*4.6,1.4+Math.abs(Math.sin(t*5+i))*1.4,'#fff')}
  const a1=[[-13,-84],[-28,-92],[-24+h,-116]],a2=m%2?[[13,-84],[29,-74],[38,-92+h]]:[[13,-84],[28,-94],[26-h,-118]];L(a1,S,6.5);L(a2,S,6.5);for(const a of[a1,a2])rr(c,a[2][0]-5,a[2][1]+3,10,5,2,GOLD);
  if(m===2||m===5){for(let i=0;i<11;i++){const a=i/10*Math.PI;circ(c,Math.cos(a)*23,-86+Math.sin(a)*13,9.5,INK)}for(let i=0;i<11;i++){const a=i/10*Math.PI;circ(c,Math.cos(a)*23,-86+Math.sin(a)*13,7.8,i%2?'#fff6ea':'#ead9c8')}}
  rr(c,-4,-96,8,9,2,S);ell(c,0,-107,12.4,14,INK);ell(c,0,-107,10.4,12,S);c.fillStyle=HR[(n+2)%5];c.beginPath();c.ellipse(0,-112,11,8,0,Math.PI,TAU);c.fill();line(c,[[-3,-100],[1,-98.5],[4,-100.5]],'#b0304a',2.2);
  // eyewear, then hat, then regret
  if(m===0||m===4){poly(c,[[-13,-113],[13,-113],[10,-104],[0,-107],[-10,-104]],GOLD);for(const d of[-1,1])ell(c,d*5,-109,2.4,1.7,INK)}else shades(c,0,-109,20,m===3?'#5a2a9a':'#160b2b');
  if(m===1){line(c,[[0,-118],[0,-126]],GOLD,4);for(const[w,v]of[[24,-128],[15,-140]]){line(c,[[-w,v],[w,v]],INK,6);line(c,[[-w,v],[w,v]],GOLD,3.4);for(let i=0;i<5;i++){const u=-w+i*w/2;line(c,[[u,v],[u+wv*.3,v+9]],'#dff6ff',2.6);rr(c,u-1.6,v-9,3.2,8,1,'#fff');glow(c,u,v-11,9,'#ffd98a',1)}}}
  if(m===2){ell(c,0,-117,22,5,INK);rr(c,-13,-150,26,33,3,INK);rr(c,-11,-148,22,30,2,'#7a1f4a');rr(c,-11,-126,22,6,0,GOLD);for(let i=0;i<3;i++)ell(c,10+i*3,-146-i*5,3.4,13,LED[i],.4+i*.2)}
  if(m===3){for(let i=-2;i<3;i++)poly(c,[[i*6-4,-116],[i*6+4,-116],[i*8,-136+Math.abs(i)*4]],GOLD);for(let i=-2;i<3;i++)circ(c,i*8,-137+Math.abs(i)*4,2.6,'#ff3f9c')}
  if(m===5){ell(c,0,-119,36,7,INK);ell(c,0,-120,34,5.4,'#fff6ea');ell(c,0,-124,14,8,'#fff6ea');for(let i=0;i<5;i++)circ(c,-16+i*8,-124,4.6,LED[i])}
  if(m===4){const[u,v]=a2[2];c.save();c.translate(u,v);c.rotate(Math.sin(t*5)*.3);for(let i=0;i<6;i++){c.save();c.rotate(-1.4+i*.5);poly(c,[[-2,0],[2,0],[7,-32],[-7,-32]],i%2?'#ff3f9c':'#fff');c.restore()}c.restore()}
  c.restore()}
Object.assign(VENUE_ART,V5);
TOUCH.breath=(c,v,t)=>{critter(c,'goat',352,GROUND-2,.9,t)};
TOUCH.cacao=(c,v,t)=>{for(let i=0;i<3;i++)rr(c,350+i*13,GROUND-12-i*1,24,11,3,i%2?'#d9704a':'#ffd98a')};
TOUCH.rope=(c,v,t)=>{for(let i=0;i<4;i++){c.strokeStyle='#e3b078';c.lineWidth=5;c.beginPath();c.ellipse(360+i*4,GROUND-5-i*6,24-i*2,6,0,0,TAU);c.stroke()}};
TOUCH.swing=(c,v,t)=>{for(let i=0;i<5;i++){const q=(t*.4+i/5)%1;c.globalAlpha=.5*(1-q);circ(c,790+(i-2)*22,GROUND-44-q*40,6+q*12,'#fff')}c.globalAlpha=1};
TOUCH.rheart=(c,v,t,b)=>{for(let i=0;i<4;i++)fancy(c,[352,404,790,838][i],GROUND+(i%2?3:-3),.92,t,i,b)};
STAGES.push(
{name:'Breathwork (Free, You\'ll Pay Emotionally)',art:'breath',song:2,tr:5,g:1,nocar:1,dim:'#ffffff14',crowd:'#6a7a88',hat:'',line:[11,1,15,12,14,0],
 build(a){a.fan(836,0,96,430,0,-.03);let y=fr(a,'wood',[935,1085],0,104);a.k(13,1010,0);a.b('pillow',965,y,76,36);a.k(9,965,y+36);a.b('aircan',1052,y,40,56);for(let i=0;i<3;i++)a.b('pillow',1190,i*36,96,36);a.k(4,1190,108);y=fr(a,'truss',[1300,1450],0,104);a.k(8,1375,0);a.b('boomer',1330,y,46,46);a.k(1,1410,y)}},
{name:'Cacao Ceremony',art:'cacao',song:6,tr:-1,g:1,nocar:1,sky:9,dim:'#2a100c20',crowd:'#4a2420',hat:'',line:[12,0,7,2,15,1],
 build(a){let y=fr(a,'chocbar',[900,1050],0,110,'chocbar',22,22);a.k(13,975,0);a.b('mug',930,y,70,64);a.k(2,1018,y);a.b('mug',1165,0,104,92);a.b('marsh',1165,92,66,46);a.k(9,1165,138);y=fr(a,'chocbar',[1280,1430],0,110,'chocbar',22,22);a.k(4,1355,0);a.b('marsh',1310,y,62,44);a.b('marsh',1310,y+44,54,40);a.k(1,1392,y)}},
{name:'Shibari for Beginners',art:'rope',in:1,song:6,tr:-4,g:1,dim:'#1c081438',crowd:'#1e0a18',hat:'',line:[4,0,14,15,5,1],
 build(a){a.hang('tiedcouch',985,60,360,124,58);a.hang('tiedcouch',1345,60,330,124,58);let y=fr(a,'wood',[910,1060],0,108);a.k(5,985,0);a.b('knot',940,y,56,56);a.k(9,1025,y);a.b('knot',1165,0,72,72);a.b('knot',1165,72,60,60);a.b('crate',1235,0,50,50);a.k(2,1235,50);y=fr(a,'wood',[1310,1450],0,108);a.k(3,1380,0);a.k(12,1380,y)}},
{name:'Swing City',art:'swing',song:5,tr:2,g:1,nocar:1,sky:9,dim:'#fff0e010',crowd:'#7a4a6a',hat:'',line:[10,0,6,15,3,13],
 build(a){for(const x of[960,1110,1260,1410])a.hang('ringy',x,126,250,66,66);for(let i=0;i<3;i++)a.b('crash',930,i*32,130,32);a.k(4,930,96);let y=fr(a,'truss',[1070,1220],0,108);a.k(7,1145,0);a.b('crash',1115,y,104,30);a.k(1,1115,y+30);a.k(11,1195,y);for(let i=0;i<2;i++)a.b('crash',1370,i*32,140,32);a.k(9,1340,64);a.b('crate',1405,64,48,48)}},
{name:'Robot Heart (Sunset Set, 4 a.m.)',art:'rheart',song:4,tr:-2,g:1,nocar:1,sky:9,dim:'#08062018',crowd:'#150b2c',hat:'phone',line:[5,4,0,14,8,15],
 build(a){let y=fr(a,'speaker',[905,1060],0,104,'truss',16,54);a.k(1,982,0);a.b('wireheart',925,y,104,94);a.k(9,1035,y);a.b('trunk',1170,0,92,62);a.k(10,1170,62);y=fr(a,'speaker',[1285,1440],0,104,'truss',16,54);a.k(6,1362,0);a.k(12,1310,y);a.b('wireheart',1420,y,104,94)}});
