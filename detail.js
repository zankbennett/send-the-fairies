'use strict';
/* The small stuff: shadows, wear and graffiti on every piece, the camp by the sling, background wanderers, the crowd, and one gag per venue. */
let GAZE=null; // [x, y, fear] while a buzzkill is being drawn
const SCRAWL=['DAVE WUZ HERE','THIS SIDE UP-ISH','NOT LOAD-BEARING','BURN ME LAST','DAVE\'S. DO NOT TOUCH','MEASURED ONCE','CALL MOONBEAM','IF FOUND, KEEP','ART. PROBABLY.','DAFT PUNK STOOD HERE','PLUR OR ELSE','SAFETY THIRD','HOLD STILL','WE RAN OUT OF NAILS','EX-IKEA','LEAVE NO TRACE LOL'];
const TITLES=['EAT, PRAY, RAVE','WAR AND PLUR','BASS & PREJUDICE','GREAT EXPECTORATIONS','A BRIEF HISTORY OF 4AM','THE OLD MAN AND THE KETTLE DRUM','FIFTY SHADES OF DUST','ONE HUNDRED YEARS OF SOLID TECHNO','WHERE\'S MY TENT?','DIPLO: THE UNAUTHORISED HAT'];
const NOTES=['MINE. -DAVE','EGGS (BAD)','NO.','HUMMUS 2019','KEEP OUT DEREK'];
const BOXY=new Set('wood truss crate hay book concrete speaker fridge canopy couch cooler ramp suitcase cake desk copier cheddar pew ice cot'.split(' '));
const NOSHADE=new Set('wall sub float net gond cloudp blanket shroom'.split(' '));
const AIRY=new Set(['flamingo','bigmingo','tub','anvil','goat','fur','chandelier','swan','coupe','magnum','ringy','knot','mug','marsh','goldloo','piano','tutu','wireheart','wagon','mask','toaster','pellet','charred']);
function under(c,b){if(AIRY.has(b.type))return; // soft shadow behind a piece, and where it meets the ground
  const{w,h,type:T}=b;if(NOSHADE.has(T))return;c.globalAlpha=.2;
  if(ROUND[T]||T==='duck')circ(c,5,7,w/2,'#0d0418');else if(T==='tent'||T==='tri')poly(c,[[-w/2+6,h/3+6],[6,-h*.66+8],[w/2+6,h/3+6]],'#0d0418');else rr(c,-w/2+5,-h/2+7,w,h,6,'#0d0418');c.globalAlpha=1}
function contact(c,b){const n=b.body.bounds,h=GROUND-n.max.y;if(h>150||h<-20)return;c.globalAlpha=.34*(1-h/150);ell(c,(n.min.x+n.max.x)/2+h*.12,GROUND+5,(n.max.x-n.min.x)*.56,6,'#0a0214');c.globalAlpha=1}
const along=(c,s,b,k,q=.6)=>{const L=Math.max(b.w,b.h),D=Math.min(b.w,b.h),z=Math.min(D*q,(L-22)/s.length*1.55,20);if(z<7)return;c.save();if(b.h>b.w)c.rotate(-Math.PI/2);txt(c,s,0,z*.36,z,k);c.restore()};
function finish(c,b,t,beat){
  const{w,h,type:T,n}=b,x=-w/2,y=-h/2;
  if(BOXY.has(T)){c.globalAlpha=.17;rr(c,x+3,-y-Math.min(7,h*.2),w-6,Math.min(6,h*.18),2,'#0d0418');rr(c,-x-Math.min(7,w*.2),y+3,Math.min(6,w*.18),h-6,2,'#0d0418');c.globalAlpha=.3;line(c,[[x+5,y+2.6],[-x-6,y+2.6]],'#fff',1.8);c.globalAlpha=1}
  if(b.burn){c.globalAlpha=.4;for(let i=0;i<5;i++)circ(c,x+w*(.15+i*.18),y+h*(.3+i*.37%.5),3+Math.sin(t*9+i)*1.5,'#ff7a1f');c.globalAlpha=1}
  if(n==null)return;const L=Math.max(w,h),D=Math.min(w,h);
  if(T==='wood'){for(let i=0;i<2;i++){const u=x+w*((n*.37+i*.43)%.8+.1),v=y+h*((n*.61+i*.29)%.8+.1);c.strokeStyle='#7d4a2699';c.lineWidth=1.3;c.beginPath();c.ellipse(u,v,Math.min(7,w*.2),Math.min(4,h*.2),0,0,TAU);c.stroke()}if(D>=16&&L>90&&n%2===0)along(c,SCRAWL[n%SCRAWL.length],b,'#3a1c0ecc',.62);if(L>130&&n%3===1)for(let i=0;i<w/20;i++){const u=x+10+i*20;circ(c,u,-y+5+Math.sin(i*1.4)*3,3,LED[(i+Math.floor(beat*2))%5])}}
  if(T==='truss'){for(const d of[-1,1])w>h?circ(c,d*(w/2-5),0,2,'#fff'):circ(c,0,d*(h/2-5),2,'#fff');if(w>120)for(const d of[-.3,.3]){const s=Math.sin(t+n+d*9)*.5;c.save();c.translate(d*w,-y);c.rotate(s);rr(c,-6,0,12,13,3,INK);glow(c,0,16,20,LED[n%5],.8);c.restore()}else if(L>80&&n%3===0){c.save();c.rotate(.1);rr(c,-w/2-2,-6,w+4,9,1,'#d8d2c4');c.restore()}}
  if(T==='speaker'){c.globalAlpha=.35;for(let i=0;i<5;i++)for(const s of[-1,1])circ(c,s*(w/2-8),y+10+i*(h-20)/4,1.4,'#fff');c.globalAlpha=1;rr(c,-15,-y-11,30,7,1.5,'#d8ff3e');txt(c,'BOOMDADDY',0,-y-5.4,5,INK);const p=1-beat%1;circ(c,-x-8,y+8,2.4,p>.5?'#ff3a3a':'#5a1a22')}
  if(T==='crate'){c.save();c.translate(w*.27,-h*.27);c.rotate(.3);rr(c,-9,-6,18,12,2,LED[n%5]);txt(c,'FREE',0,3,6.5,INK);c.restore();for(const a of[-1,1])for(const d of[-1,1])circ(c,a*(w/2-4),d*(h/2-4),1.6,'#4a2a18')}
  if(T==='concrete'&&w>50)along(c,'HEAVY SHIT',{w,h:h*.45},'#5b566f',.5);
  if(T==='hay')for(let i=0;i<8;i++){const d=i%2?1:-1;line(c,[[d*(w/2-2),y+6+i*(h-12)/8],[d*(w/2+5+i%3*3),y+3+i*(h-12)/8]],'#e8bd55',1.8)}
  if(T==='book'){if(w>=90&&h>=20)along(c,TITLES[n%TITLES.length],{w:w-22,h},'#5b3a2a',.62);else if(h>w)for(let i=0;i<3;i++)line(c,[[x+6,y+h*(.3+i*.2)],[-x-6,y+h*(.3+i*.2)]],'#ffffff22',2)}
  if(T==='fridge'){c.save();c.translate(-w*.05,h*.2);c.rotate(-.08);rr(c,-14,-9,30,19,1,'#fff8a6');txt(c,NOTES[n%NOTES.length],1,3,5.4,INK);c.restore();heart(c,w*.2,-h*.33,4,'#e2202f')}
  if(T==='potty'&&w>30){rr(c,-13,y+15,26,8,1.5,'#fff');txt(c,n%2?'OCCUPIED':'VIP LOUNGE',0,y+21.4,n%2?5:4.4,'#c4202f');rr(c,w/2-14,-y-20,3,14+Math.sin(t*4+n)*2,1,'#fff')}
  if(T==='disco')for(let i=0;i<3;i++){const a=t*1.1+i*2.1+n,u=Math.cos(a)*w*.3,v=Math.sin(a*1.4)*w*.3,s=w*.09*(1+Math.sin(t*7+i));line(c,[[u-s,v],[u+s,v]],'#fff',1.6);line(c,[[u,v-s],[u,v+s]],'#fff',1.6)}
  if(T==='keg'){c.globalAlpha=.6;c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(0,0,w*.42,3.6,4.6);c.stroke();c.globalAlpha=1}
  if(T==='ice'&&D>30&&n%2===0){c.globalAlpha=.55;c.save();c.rotate(n);bit(c,['sock','duck','briefs','pickle'][n%8>>1],9);c.restore();c.globalAlpha=1}
  if(T==='tent'){for(const d of[-1,1])line(c,[[d*w*.36,h*.1],[d*w*.52,h*.33]],'#ffffff88',1.4);if(n%2){rr(c,-6,h*.24,5,9,2,'#f0c3a0');rr(c,2,h*.22,5,10,2,'#f0c3a0')}else txt(c,'zZz',w*.12,-h*.38+Math.sin(t*2)*4,13,'#fff')}
  if(T==='canopy')for(let i=0;i<w/30-1;i++){const k=(i+Math.floor(beat*2))%2;circ(c,x+20+i*30,-y+13,3,k?'#fff3c4':'#c98a3e');if(k)glow(c,x+20+i*30,-y+13,12,'#ffcf6b',.7)}
  if(T==='couch'){rr(c,x+9,y+4,20,14,4,LED[n%5]);for(let i=0;i<3;i++)circ(c,w*(.1+i*.12),h*.1+i%2*7,2,'#0000002a')}
  if(T==='glass'&&h>40&&w<30)for(let i=0;i<3;i++)circ(c,x+w*(.3+i*.2),y+h*((t*.2+i*.33+n*.1)%1),1.6,'#fff')}

/* ---------- Our side: the camp behind the sling ---------- */
const CAMPS=['CAMP NO PLAN','CAMP REGRET ME NOT','CAMP WHERE\'S DAVE','CAMP THREE CHAIRS','CAMP LUKEWARM','CAMP UNSUPERVISED','CAMP SORRY, NEIGHBOURS','CAMP OOPS! ALL GLITTER','CAMP BAD INFLUENCE','CAMP SNACKS FIRST','CAMP NO, YOU TOWED IT','CAMP MOM SAID YES'];
const NOFUN=['NO FUN BEYOND THIS POINT','QUIET AREA','VIBE-FREE ZONE','SMILING BY PERMIT','SHOES. ALWAYS.','INDOOR VOICES','THIS AREA IS BEIGE','NO WINGS','LANYARDS REQUIRED','PLEASE CLAP SOFTLY'];
function camp(c,beat,t,i){
  const p=1-beat%1,L=Math.max(V.x0+26,-60);for(const x of[L,262])line(c,[[x,GROUND],[x,560]],'#2a1450',8);
  c.strokeStyle='#ffffff66';c.lineWidth=1.6;c.beginPath();c.moveTo(L,566);c.quadraticCurveTo((L+262)/2,628,262,566);c.stroke();for(let k=1;k<10;k++){const q=k/10,x=L+(262-L)*q,y=566+124*q*(1-q)+5,o=(k+Math.floor(beat*2))%2;circ(c,x,y,4,o?'#fff3c4':'#a06a2e');if(o)glow(c,x,y,20,'#ffcf6b',.75)}
  const s=mode==='hunt'&&RUN?campName(RUN.items.length):CAMPS[i%CAMPS.length],m=(L+262)/2,w=Math.min(262-L-16,250),z=Math.min(21,(w-20)/s.length*1.5),d=Math.sin(t*1.6)*3;poly(c,[[m-w/2,636],[m,640+d],[m+w/2,636],[m+w/2,672],[m,677+d],[m-w/2,672]],INK);poly(c,[[m-w/2+3,639],[m,643+d],[m+w/2-3,639],[m+w/2-3,669],[m,674+d],[m-w/2+3,669]],LED[i%5]);txt(c,s,m,663+d*.6,z,INK);
  // boom box, cooler and lawn chair
  rr(c,L+8,GROUND-46,40,46,4,'#17142a');for(const y of[-33,-13]){circ(c,L+28,GROUND+y,8+p*1.6,'#352c5c');circ(c,L+28,GROUND+y,3.4,LED[2])}
  c.save();c.translate(L+28,GROUND-58);tinyTotem(c,i,t);c.restore()}
function tinyTotem(c,i,t){const k=i%5,b=Math.sin(t*2)*3;c.translate(0,b);if(k===0)bit(c,'duck',13);if(k===1){ell(c,0,0,15,10,'#ff8fe0');for(let j=-2;j<3;j++)line(c,[[j*6,6],[j*6+Math.sin(t*3+j)*3,20]],'#ff8fe0',2.5)}if(k===2){poly(c,[[-14,-9],[14,-9],[0,17]],'#ffb52e');for(const[u,v]of[[-5,-3],[5,-4],[0,5]])circ(c,u,v,3,'#e2352f');rr(c,-15,-13,30,6,3,'#d9964a')}if(k===3)mirror(c,13,t);if(k===4){circ(c,0,0,13,'#d8ff3e');for(const d of[-1,1])ell(c,d*5,-2,3,5,INK);c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.arc(0,3,5,0,Math.PI);c.stroke()}}
function litter(c,i,t){const r=rng(97+i*31);for(let j=0;j<26;j++){const x=V.x0+r()*(V.x1-V.x0),y=GROUND+16+r()*34,k=j%6;c.save();c.translate(x,y);c.rotate(r()*TAU);if(k===0)rr(c,-5,-3,10,6,2,'#ff5f6d');if(k===1){line(c,[[-7,0],[7,0]],LED[j%5],3);glow(c,0,0,12,LED[j%5],.6)}if(k===2)rr(c,-4,-2.5,8,5,1,'#c9ccd8');if(k===3)petal(c,0,0,0,13,3,LED[j%5]);if(k===4)circ(c,0,0,2,'#fff');if(k===5&&j<12)bit(c,'sock',6);c.restore()}}
function nofun(c,i){line(c,[[812,GROUND+4],[812,GROUND-74]],'#6f6a74',5);const s=NOFUN[i%NOFUN.length],w=[...s].length>16?2:1,q=s.split(' '),h=Math.ceil(q.length/2),R=w===2?[q.slice(0,h).join(' '),q.slice(h).join(' ')]:[s];rr(c,770,GROUND-112,84,40,3,INK);rr(c,772,GROUND-110,80,36,2,'#f2eee4');R.forEach((l,j)=>txt(c,l,812,GROUND-(R.length>1?95-j*14:88),Math.min(12,74/l.length*1.55),'#8f2f3b'))}

/* ---------- People having a nice time a long way behind the action ---------- */
function stroll(c,x,y,s,dir,t,n,k){c.save();c.translate(x,y);c.scale(s*dir,s);const w=Math.sin(t*5+n*2)*6,b=Math.abs(Math.sin(t*5+n*2))*1.5,L=LED[n%5],o=n%9;
  if(o===3){for(const d of[-13,13]){c.strokeStyle=L;c.lineWidth=2.4;c.beginPath();c.arc(d,-9,9,0,TAU);c.stroke();glow(c,d,-9,18,L,.4)}line(c,[[-13,-9],[-3,-22],[9,-21],[13,-9]],k,2.5);c.translate(0,-10)}
  else for(const d of[-1,1])line(c,[[0,-17],[d*w,0]],k,4);
  c.translate(0,-b);rr(c,-5.5,-35,11,20,4,k);circ(c,0,-41,6,k);line(c,[[2,-30],[9,-24-b*2]],k,3.4);
  if(o===0)poly(c,[[-11,-13],[11,-13],[5,-21],[-5,-21]],L);if(o===1)for(const d of[-1,1])petal(c,-2,-28,Math.PI+d*.6,20,8,L+'cc');
  if(o===2){line(c,[[9,-24],[9,-58]],'#fff',1.6);c.fillStyle=L;c.beginPath();c.arc(9,-56,14,Math.PI,TAU);c.fill();for(let i=-2;i<3;i++)line(c,[[9+i*6,-56],[9+i*6+Math.sin(t*3+i)*2,-44]],L,1.6)}
  if(o===4){rr(c,-6,-60,12,16,2,L);rr(c,-10,-46,20,3,1,L)}if(o===5)poly(c,[[-4,-34],[4,-34],[-9,-6],[-17,-9]],L);
  if(o===6){c.strokeStyle=L;c.lineWidth=2.5;c.beginPath();c.ellipse(0,-20,15,4,Math.sin(t*6)*.2,0,TAU);c.stroke()}if(o===7){for(const d of[-1,1])poly(c,[[d*2,-46],[d*6,-55],[d*7,-43]],k);glow(c,0,-28,16,L,.8)}if(o===8){rr(c,-6,-35,12,6,2,'#fff');line(c,[[9,-24],[10,-31]],'#fff',4)}
  c.restore()}
function artCar(c,k,x,t,beat){c.save();c.translate(x,GROUND-4);const p=1-beat%1,b=Math.sin(t*9)*.8;for(const d of[-1,1]){circ(c,d*58,-9,14,INK);circ(c,d*58,-9,6,LED[2])}c.translate(0,b);
  if(k===0){ell(c,-6,-46,84,38,'#ffd23e');circ(c,62,-96,32,'#ffd23e');poly(c,[[88,-102],[122,-92],[88,-80]],'#ff7a1f');circ(c,70,-104,5,INK);ell(c,-20,-46,42,18,'#f0b41e');shades(c,72,-104,32)}
  if(k===1){rr(c,-80,-62,160,48,10,'#a56c46');poly(c,[[60,-60],[120,-84],[112,-62],[80,-36]],'#a56c46');c.strokeStyle='#a56c46';c.lineWidth=11;c.beginPath();c.arc(-88,-46,18,1.2,5.2);c.stroke();ell(c,0,-62,76,9,'#c98055');rr(c,-8,-84,16,12,4,'#ffd23e');txt(c,'TEA?',0,-28,24,'#ffe9b8')}
  if(k===2){rr(c,-90,-58,180,40,9,'#c4527e');for(const d of[-1,1])rr(c,d*82-14,-84,28,62,10,'#a03c64');rr(c,-78,-98,156,46,10,'#d9668f');for(const d of[-1,1])rr(c,d*36-32,-52,64,15,5,'#e58bab')}
  if(k===3){poly(c,[[-78,-60],[78,-60],[60,-14],[-60,-14]],'#7a5bb5');for(let i=0;i<7;i++)poly(c,[[-70+i*20,-58],[-64+i*20,-58],[-58+i*17,-15],[-62+i*17,-15]],'#9a7bd5');for(const[u,v,r]of[[-46,-66,30],[46,-66,30],[0,-76,38],[-20,-100,24],[20,-100,24],[0,-120,17]])circ(c,u,v,r,'#ffd1e8');circ(c,0,-140,9,'#e2202f')}
  if(k===4){poly(c,[[-100,-30],[-30,-70],[70,-66],[116,-38],[70,-14],[-60,-14]],'#5f7f9a');poly(c,[[-20,-66],[16,-116],[34,-66]],'#5f7f9a');poly(c,[[-96,-30],[-130,-62],[-122,-8]],'#5f7f9a');for(let i=0;i<6;i++)poly(c,[[58+i*8,-30],[66+i*8,-30],[62+i*8,-20]],'#fff');circ(c,84,-46,4,'#fff');rr(c,-40,-124+30,0,0,0,INK)}
  for(let i=0;i<9;i++){const o=(i+Math.floor(beat*2))%5;circ(c,-66+i*16.5,-15,3.6,LED[o]);if(i%2)glow(c,-66+i*16.5,-15,18+p*8,LED[o],.7)}
  for(const d of[-1,1]){const j=Math.abs(Math.sin((beat+d*.2)*Math.PI))*9;const y=[-84,-70,-98,-60,-68][k]-j;circ(c,d*26-10,y-20,6,INK);rr(c,d*26-16,y-14,12,20,4,INK);line(c,[[d*26-14,y-10],[d*26-24,y-28]],INK,3.6)}
  c.restore()}
/* Something going on overhead, wherever there is a sky */
const DRONES=(()=>{const N=48,F={D:'110101101101110',I:'111010010010111',P:'110101110100100',A:'010101111101101',F:'111100110100100',T:'111010010010010','?':'111001011000010'},w=[];[...'DAFT?'].forEach((l,i)=>[...F[l]].forEach((b,j)=>b==='1'&&w.push([(i*4+j%3-9)*17,(Math.floor(j/3)-2)*17])));
  const heartP=Array.from({length:N},(_,i)=>{const a=i/N*TAU;return[16*Math.sin(a)**3*7,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*6]}),smile=Array.from({length:N},(_,i)=>i<30?[Math.cos(i/30*TAU)*92,Math.sin(i/30*TAU)*92]:i<34?[-32+(i%2)*8,-28+(i>31)*8]:i<38?[26+(i%2)*8,-28+(i>35)*8]:[Math.cos((i-38)/9*Math.PI)*52,18+Math.sin((i-38)/9*Math.PI)*38]);
  return[heartP,Array.from({length:N},(_,i)=>w[i%w.length]),smile]})();
function skyLife(c,t,S,i){if(S.in)return;const k=S.sky??i%4,W=V.x1-V.x0;
  if(k===0)for(let j=0;j<3;j++){const q=(t*.02+j*.37)%1,x=V.x0+W*(.3+j*.27)+Math.sin(t*.4+j*2)*60,y=V.y0-90+q*560,L=LED[(j+i)%5];if(q>.93)c.globalAlpha=(1-q)/.07;c.strokeStyle='#ffffff55';c.lineWidth=7;c.beginPath();for(let u=0;u<14;u++)c.lineTo(x+Math.sin(t*.4+j*2-u*.09)*9*u*.3,y+16-u*11);c.stroke();for(let u=0;u<5;u++){c.fillStyle=u%2?'#fff':L;c.beginPath();c.moveTo(x,y-34);c.arc(x,y-34,46,Math.PI+u*Math.PI/5,Math.PI+(u+1)*Math.PI/5);c.fill()}for(const d of[-44,-22,22,44])line(c,[[x+d,y-34],[x,y+4]],'#ffffffaa',1.2);circ(c,x,y+6,5,INK);rr(c,x-5,y+10,10,15,4,L);for(const d of[-1,1])line(c,[[x+d*2,y+24],[x+d*5,y+34]],INK,3);c.globalAlpha=1}
  if(k===1){const n=t/7,a=DRONES[Math.floor(n)%3],b=DRONES[(Math.floor(n)+1)%3],q=clamp((n%1-.72)/.28,0,1),e=q*q*(3-2*q),L=LED[Math.floor(n)%5];for(let j=0;j<48;j++){const x=880+a[j][0]+(b[j][0]-a[j][0])*e+Math.sin(t+j)*1.5,y=205+a[j][1]+(b[j][1]-a[j][1])*e+Math.cos(t*1.3+j)*1.5;circ(c,x,y,3.4,'#fff');glow(c,x,y,17,L,.95)}}
  if(k===2)for(let j=0;j<34;j++){const q=j/33,x=430+q*980,y=640-Math.sin(q*1.9)*560+q*70+Math.sin(t*1.2+j*.4)*(5+q*13),L=LED[(j+Math.floor(t*3))%5];poly(c,[[x-9,y],[x,y-12],[x+9,y],[x,y+14]],L);line(c,[[x,y+14],[x-4+Math.sin(t*4+j)*4,y+28]],'#ffffffaa',1.5);if(j%2)glow(c,x,y,22,L,.7)}
  if(k===3){const x=V.x0-240+((t*17+i*190)%(W+520)),y=210+Math.sin(t*.5)*16;c.save();c.translate(x,y);const w=Math.sin(t*1.6)*9;poly(c,[[-100,0],[-156,-36+w],[-140,2+w],[-160,32+w]],'#8a6be0');ell(c,0,0,116,52,'#8a6be0');ell(c,14,18,92,30,'#d8ccff');for(let j=0;j<6;j++)line(c,[[-30+j*17,30],[-26+j*17,44]],'#a58ff0',2.5);circ(c,74,-10,8,'#fff');circ(c,77,-9,4,INK);poly(c,[[0,30],[-22,70+w],[20,38]],'#6f52c4');for(let j=0;j<9;j++)circ(c,-80+j*20,-34-Math.sin(j/8*Math.PI)*15,3.4,LED[(j+Math.floor(t*4))%5]);for(const d of[-40,30]){line(c,[[d,48],[d+4,86]],'#ffffffaa',1.5);circ(c,d+4,90,5,INK);rr(c,d-1,95,10,14,3,LED[2])}c.restore()}}
function folk(c,t,beat,S,i){if(S.in)return;skyLife(c,t,S,i);const r=rng(11+i*7),k=S.crowd,W=V.x1-V.x0+160;
  for(let j=0;j<11;j++){const d=r()>.5?1:-1,v=9+r()*13,x=V.x0-80+(((r()*W+d*t*v)%W)+W)%W;c.globalAlpha=.86;stroll(c,x,GROUND-3,.72+r()*.3,d,t,j+i,k);c.globalAlpha=1}
  if(!S.nocar){const q=(t*34+i*700)%(W+2600)-200;if(q<W+300)artCar(c,(i+Math.floor((t*34+i*700)/(W+2600)))%5,V.x0-120+q,t,beat)}}

/* ---------- The crowd, dressed for the venue ---------- */
function mob(c,v,beat,S,hot,hype=0,t=0){
  const r=rng(31+S.song*5+S.name.length),col=S.crowd,back=shade(col,.13),up=hot||hype>.35;let n=0;
  for(let x=v.x0-26;x<v.x1+20;x+=31){const o=r(),j=Math.abs(Math.sin((beat+o*.5+.3)*Math.PI))*(6+hype*16);circ(c,x,876-j+o*8,8.5,back);rr(c,x-11,884-j+o*8,22,40,7,back);if(o>.86){glow(c,x+9,866-j,13,'#dff3ff',.9);rr(c,x+5,860-j,8,12,1.5,'#e9f7ff')}}
  for(let x=v.x0-10;x<v.x1+20;x+=38){const o=r(),q=r(),j=Math.abs(Math.sin((beat+o*.35)*Math.PI))*(hot?20:8)+hype*20*o,y=884+o*14-j,k=LED[n%5];
    if(q>.84)for(const d of[-1,1]){petal(c,x,y-4,-Math.PI/2+d*1.05,34,11,k+'88');petal(c,x,y,-Math.PI/2+d*1.8,24,9,k+'66')}
    circ(c,x,y-26,10,col);rr(c,x-13,y-16,26,60,9,col);
    if(q<.1){for(const d of[-1,1])circ(c,x+d*10,y-34,6,col)}else if(q<.18){for(let i=0;i<5;i++)poly(c,[[x-7+i*3,y-33],[x-6+i*3.5,y-50+Math.abs(i-2)*3],[x-3+i*3,y-33]],k)}else if(q<.25)circ(c,x,y-31,14,col);else if(q<.31){rr(c,x-9,y-53,18,19,2,col);rr(c,x-15,y-37,30,4,2,col);rr(c,x-9,y-41,18,4,0,k)}
    c.globalAlpha=.55;c.strokeStyle=LED[(n+Math.floor(beat))%5];c.lineWidth=1.8;c.beginPath();c.arc(x,y-26,10,-2.6,-1.1);c.stroke();c.globalAlpha=1;
    if(S.hat==='beanie'){c.fillStyle=k;c.beginPath();c.arc(x,y-28,11,Math.PI,TAU);c.fill();circ(c,x,y-41,4,'#fff')}
    if(S.hat==='sun'){ell(c,x,y-33,19,4,'#ffe08a');rr(c,x-9,y-44,18,12,5,'#ffe08a')}
    if(S.hat==='alien')for(const d of[-1,1]){line(c,[[x+d*4,y-34],[x+d*10,y-48]],col,3);circ(c,x+d*10,y-49,4,k);circ(c,x+d*4,y-27,2.6,'#d8ff3e')}
    if(S.hat==='cat')for(const d of[-1,1])poly(c,[[x+d*3,y-33],[x+d*9,y-46],[x+d*11,y-29]],col);
    if(S.hat==='phone'){line(c,[[x+10,y-10],[x+15,y-34]],col,6);rr(c,x+9,y-54,13,21,2,INK);rr(c,x+10.5,y-52,10,17,1,'#bfe9ff');if((t*1.1+n*.37)%4<.08)glow(c,x+15,y-46,60,'#fff',1)}
    else if(o>.45||up){line(c,[[x-10,y-10],[x-17,y-28],[x-12,y-46-o*8]],col,6);for(let i=0;i<2;i++)line(c,[[x-15.5+i,y-34-i*5],[x-10+i,y-35-i*5]],LED[(n+i)%5],2.4);if(o>.65||up){line(c,[[x+10,y-10],[x+17,y-28],[x+13,y-48]],col,6);line(c,[[x+13,y-48],[x+16,y-62]],k,3.5);glow(c,x+15,y-57,18,k,.7)}}
    n++}
  const W=(v.x1-v.x0)/5;for(let i=0;i<5;i++){const x=v.x0+W*(i+.5),y=884-Math.abs(Math.sin((beat+i*.21)*Math.PI))*(hot?14:5)-hype*8,s=S.signs[i%S.signs.length],z=Math.min(17,(W-34)/s.length/.66),w=s.length*z*.66+20;c.save();c.translate(x,y-46);c.rotate(Math.sin(beat*Math.PI+i)*.05);line(c,[[0,10],[0,46]],'#fff',4);rr(c,-w/2-2,-17,w+4,34,5,INK);rr(c,-w/2,-15,w,30,4,LED[i%5]);for(const d of[-1,1])rr(c,d*(w/2-9)-6,-18,12,6,1,'#ffffffaa');txt(c,s,0,6,z,'#14051f');c.restore()}}

/* ---------- One extra gag for each of the first venues ---------- */
const TOUCH={
moth(c,v,t){tubeMan(c,590,190,'#ff8a3e',t);const x=v.x0+((t*38)%(v.x1-v.x0+500))-200,y=150+Math.sin(t)*8;ell(c,x,y,34,14,'#1a0a35');line(c,[[x-30,y],[x-66,y-6]],'#1a0a35',6);const r=Math.sin(t*40)*46;line(c,[[x-r,y-19],[x+r,y-19]],'#ffffffaa',3);line(c,[[x,y+14],[x-30,y+44]],'#fff',1);txt(c,'VIP (VERY IFFY PILOT)',x-34,y+58,15,'#fff')},
camp(c,v,t){for(const d of[0,13]){rr(c,650+d,GROUND-13+Math.sin(t*2+d)*2,9,13,3,'#e8b28e')}rr(c,560,GROUND-40,96,40,16,'#ff914d');txt(c,'zzZ',668,GROUND-46+Math.sin(t*2)*4,20,'#fff');critter(c,'raccoon',500,GROUND,.9,t)},
greet(c,v,t){critter(c,'dog',560,GROUND,1,t);const a=Math.sin(t*5)*.4;c.save();c.translate(765,470);c.rotate(a);poly(c,[[-15,34],[15,34],[9,4],[-9,4]],'#ffcf3e');circ(c,Math.sin(t*5)*4,38,5,'#8a5a1c');c.restore()},
dust(c,v,t){const x=v.x0+((t*60)%(v.x1-v.x0+200))-100,y=GROUND-26-Math.abs(Math.sin(t*3))*26;c.save();c.translate(x,y);c.rotate(t*3);for(let i=0;i<11;i++){c.strokeStyle='#8a5a35';c.lineWidth=2;c.beginPath();c.ellipse(0,0,24,9+i,i*.6,0,TAU);c.stroke()}c.restore();shades(c,x,y,34)},
yoga(c,v,t){critter(c,'goat',500,GROUND-34,.8,t);critter(c,'llama',340,GROUND,1,t)},
pool(c,v,t){c.save();c.translate(640,716+Math.sin(t)*4);bit(c,'duck',36);circ(c,-14,-8,8,'#e8b28e');rr(c,-26,0,28,10,5,'#e2352f');c.restore();critter(c,'gull',410,GROUND,1.1,t)},
book(c,v,t){const x=560,y=560;for(const d of[-1,1])ell(c,x+d*8,y,9,20,'#8a6a4a');ell(c,x,y,17,24,'#a5845f');for(const d of[-1,1]){circ(c,x+d*8,y-14,8,'#fff');Math.sin(t*1.1)>.95?line(c,[[x+d*8-6,y-14],[x+d*8+6,y-14]],INK,3):circ(c,x+d*8,y-14,4,INK);circ(c,x+d*18,y-14,6,LED[0])}c.strokeStyle=LED[0];c.lineWidth=4;c.beginPath();c.arc(x,y-16,18,Math.PI,TAU);c.stroke();poly(c,[[x-4,y-8],[x+4,y-8],[x,y]],'#ffb03e');line(c,[[x-60,y+24],[x+46,y+24]],'#3a2a3f',8)},
wings(c,v,t){critter(c,'gull',618,500+Math.sin(t)*4,2,t);txt(c,'(HE WAS HERE FIRST)',640,520,13,'#8f2f59')},
ship(c,v,t){for(const[x,h]of[[560,150],[690,110]]){const P=Array.from({length:9},(_,i)=>[x+Math.sin(t*1.6+i*.6+x)*i*5,GROUND-h*i/8]);line(c,P,'#4a1f4f',26);line(c,P,'#a0457f',20);for(let i=1;i<8;i+=2)circ(c,P[i][0]+5,P[i][1],4,'#ffb7d5')}},
bath(c,v,t){rr(c,480,GROUND-18,64,18,8,'#d94f8f');critter(c,'cat',510,GROUND-16,1.1,t);for(let i=0;i<5;i++){const q=(t*.12+i/5)%1;c.globalAlpha=.3*(1-q);circ(c,760+Math.sin(q*8+i)*18,GROUND-20-q*300,6+q*26,'#fff')}c.globalAlpha=1},
warehouse(c,v,t){const x=400+((t*34)%500);critter(c,'rat',x,GROUND-2,1.2,t);rr(c,560,430,150,60,4,'#d8d2c4');txt(c,'NO PHOTOS',635,456,19,'#a0244a');txt(c,'NO PHONES. NO HELMETS.',635,476,11,'#2a1420')},
dome(c,v,t){critter(c,'dog',800-((t*30)%520),GROUND,1.1,t);line(c,[[700-((t*30)%520)+100,GROUND-34],[790-((t*30)%520)+80,GROUND-34]],'#d5d8ea',5)},
midway(c,v,t){tubeMan(c,420,230,'#ff3fa4',t);for(let i=0;i<4;i++){const x=690+i*20,y=300+Math.sin(t+i)*8-i%2*22;line(c,[[x,y],[720,GROUND-60]],'#fff8',1.4);ell(c,x,y,15,19,LED[i])}},
queue(c,v,t){const q=Math.max(0,Math.sin(t*.8));rr(c,650,GROUND-92,56,92,4,'#1f9fd0');rr(c,646,GROUND-98,64,13,4,'#e9f7ff');rr(c,660,GROUND-76,36,68,2,'#0c3a52');c.save();c.beginPath();c.rect(660,GROUND-76,36,68);c.clip();critter(c,'raccoon',678,GROUND-6+30*(1-q),1,t);c.restore()},
talk(c,v,t){const o=Math.sin(t*2)>0;rr(c,950,300,130,44,5,INK);rr(c,955,305,120,34,3,o?'#ff3a3a':'#4a1a22');txt(c,'APPLAUSE',1015,329,20,o?'#fff':'#8a4a52');if(o)glow(c,1015,322,90,'#ff3a3a',.5)},
roof(c,v,t){critter(c,'cat',690,GROUND-26,1.3,t);critter(c,'rat',480+Math.sin(t*.6)*60,GROUND-26,1,t)},
white(c,v,t){stroll(c,560+Math.sin(t*.4)*60,GROUND,1.5,1,t,8,'#fffdf8');c.save();c.translate(560+Math.sin(t*.4)*60,GROUND);ell(c,3,-42,5,7,'#a01838');c.restore();critter(c,'llama',380,GROUND,1.1,t)},
steam(c,v,t){for(let i=0;i<5;i++){const x=v.x0+((i*310+t*26)%(v.x1-v.x0+60))-30,y=250+i%3*40,f=Math.sin(t*9+i)*10;poly(c,[[x-14,y-f],[x,y],[x+14,y-f],[x,y+5]],'#3a2015');circ(c,x+4,y,4,'#d9a04e')}critter(c,'penguin',540,GROUND,1,t);rr(c,530,GROUND-62,22,15,2,INK)},
ice(c,v,t){for(let i=0;i<5;i++)critter(c,'penguin',470+i*52+Math.sin(t*.5)*30,GROUND,.85+i%2*.25,t+i*.4)},
moon(c,v,t){c.save();c.translate(690,420+Math.sin(t*.7)*22);c.rotate(Math.sin(t*.4)*.3);critter(c,'cow',0,20,1.1,t);c.restore()},
rich(c,v,t){const x=560+Math.sin(t*1.4)*70,a=Math.sin(t*6)*8;rr(c,x-11,GROUND-54,22,38,5,'#16161f');rr(c,x-4,GROUND-54,8,22,0,'#fff');circ(c,x,GROUND-64,9,'#e8b28e');for(const d of[-5,5])line(c,[[x+d,GROUND-18],[x+d,GROUND]],'#16161f',5);line(c,[[x+14,GROUND-50],[x+26+a,GROUND-6]],'#8a5a3b',4);rr(c,x+16+a,GROUND-9,22,9,1,'#e8bd55');for(let i=0;i<4;i++)glow(c,x+40+i*12+a,GROUND-8-i*4,16,'#efe0c4',.6);txt(c,'SWEEPING THE DESERT',x,GROUND-84,13,'#fff')},
trash(c,v,t){critter(c,'cat',640,GROUND-86,1,t);c.save();c.translate(720,GROUND-62);c.rotate(Math.sin(t*4)*.2);bit(c,'briefs',15);c.restore()},
exodus(c,v,t){critter(c,'llama',140,GROUND-72,.8,t);const x=460+Math.sin(t*.3)*50;rr(c,x-26,GROUND-46,54,34,5,'#fff');rr(c,x-26,GROUND-46,54,10,3,'#ff8fc8');for(const d of[-14,16])circ(c,x+d,GROUND-8,8,INK);txt(c,'ICE $90',x,GROUND-20,12,'#a0244a')},
spare(c,v,t){const x=690;circ(c,x,GROUND-60,10,'#120616');rr(c,x-11,GROUND-50,22,50,7,'#120616');rr(c,x+10,GROUND-46,8,16,2,'#e2352f');for(let i=0;i<4;i++)circ(c,x+22+i*8,GROUND-44+i*i+Math.sin(t*20)*1,2+i*.8,'#fff');txt(c,'FIRE MARSHAL (DAVE)',x,GROUND-78,12,'#ffe9b8')}};
/* machinery that isn't a block: wind, wells, portals, fire vents, bridge ropes, seesaw feet */
function rigs(c,t){
  for(const z of zones){const up=Math.abs(z.fy)>Math.abs(z.fx),W=z.x1-z.x0,H=z.y1-z.y0,k=c.globalAlpha;for(let i=0;i<16;i++){const q=(t*.7+i*.137)%1,u=(i*.381)%1;c.globalAlpha=Math.sin(q*Math.PI)*.6;up?line(c,[[z.x0+u*W,z.fy<0?z.y1-q*H:z.y0+q*H],[z.x0+u*W,(z.fy<0?z.y1-q*H:z.y0+q*H)+30]],'#fff',3):line(c,[[z.fx>0?z.x0+q*W:z.x1-q*W,z.y0+u*H],[(z.fx>0?z.x0+q*W:z.x1-q*W)+34,z.y0+u*H]],'#fff',3)}c.globalAlpha=k;
    if(up){const x=(z.x0+z.x1)/2;rr(c,x-W/2-6,z.y1-16,W+12,20,5,INK);rr(c,x-W/2-3,z.y1-13,W+6,14,4,'#8b93a8');for(let i=0;i<W/14;i++)line(c,[[z.x0+i*14,z.y1-12],[z.x0+i*14+6,z.y1]],INK,2.5)}else{const x=z.fx>0?z.x0-14:z.x1+14,y=(z.y0+z.y1)/2,r=H*.42;line(c,[[x,y],[x,GROUND]],'#5d6478',10);circ(c,x,y,r+5,INK);circ(c,x,y,r,'#dfe6f2');for(let i=0;i<4;i++)petal(c,x,y,t*22+i*TAU/4,r-5,r*.3,'#8b93a8');circ(c,x,y,8,'#ff3fa4')}}
  for(const w of wells){c.save();c.translate(w.x,w.y);for(let i=0;i<7;i++){c.rotate(t*.35+i);c.globalAlpha=.16+i*.09;c.strokeStyle=LED[i%5];c.lineWidth=5;c.beginPath();c.ellipse(0,0,w.r*(1-i*.13),w.r*(.55-i*.07),0,.4,4.6);c.stroke();c.rotate(-(t*.35+i))}c.globalAlpha=1;circ(c,0,0,30,'#05010c');glow(c,0,0,70,'#a06bff',.8);txt(c,'YES?',0,4,12,'#a06bff');c.restore()}
  portals.forEach((p,i)=>{const k=i%2?'#7dffea':'#c06bff';glow(c,p.x,p.y,95,k,.6);c.save();c.translate(p.x,p.y);for(let j=0;j<4;j++)ell(c,0,0,38-j*8+Math.sin(t*4+j)*2,56-j*11+Math.cos(t*4+j)*2,j%2?k:'#1a0a35',Math.sin(t+j)*.1);txt(c,i%2?'OUT-ISH':'IN-ISH',0,-66,14,'#fff');c.restore()});
  for(const j of jets){rr(c,j.x-20,j.y-14,40,16,4,INK);rr(c,j.x-15,j.y-18,30,10,3,j.on||j.warn?'#ff6a1f':'#6b6f80');if(j.on){for(let i=0;i<7;i++){const q=(t*2.4+i/7)%1;glow(c,j.x+Math.sin(t*14+i)*7,j.y-14-q*j.h,44*(1-q*.5),i%2?'#ff6a1f':'#ffd23e',.95*(1-q))}}else if(j.warn)glow(c,j.x,j.y-20,28,'#ffd23e',1)}
  for(const[x,y]of spans){line(c,[[x,y-46],[x,y>GROUND-20?y:GROUND]],'#5b3a22',13);line(c,[[x,y-46],[x,y>GROUND-20?y:GROUND]],'#a56c46',7);circ(c,x,y-48,8,LED[1])}
  for(const o of seesaws){const p=o.body.position;poly(c,[[p.x-30,o.foot],[p.x,p.y+4],[p.x+30,o.foot]],INK);poly(c,[[p.x-24,o.foot-3],[p.x,p.y+10],[p.x+24,o.foot-3]],'#e2504a')}}
