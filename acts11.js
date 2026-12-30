'use strict';
/* Two more camps: a half pipe with a soup kitchen on top of it, and a park for bikes that should have been stopped */
{
const G=GROUND,PLY='#d9a566',PLYD='#a8743e',DUST='#d8bd92';
/* somebody covered in the lake bed */
const dusted=(c,n)=>{c.save();c.globalAlpha=.5;for(const[x,y,r]of[[-6,-70,8],[7,-54,9],[-3,-46,6],[9,-78,5],[-5,-110,5],[5,-101,4]])circ(c,x+n%3-1,y,r,DUST);c.restore()};
const lid=(c,k)=>{c.fillStyle=INK;c.beginPath();c.ellipse(0,-109,14.5,13,0,Math.PI,TAU);c.fill();c.fillStyle=k;c.beginPath();c.ellipse(0,-110,12,10.5,0,Math.PI,TAU);c.fill();rr(c,-15,-111,30,4,2,INK)};
const puffs=(c,x,y,n,q,d)=>{for(let i=0;i<n;i++){const k=(q+i/n)%1;c.globalAlpha=(1-k)*.5;circ(c,x+d*k*46,y-4-k*20-(i%3)*4,5+k*13,DUST)}c.globalAlpha=1};

/* ---------- Sk8 Kamp. Drop in, turn round, soup ---------- */
const X0=400,X1=540,X2=590,X3=730,R=140,Q=R*Math.PI/2,HALF=Q+(X2-X1)/2,MID=(X1+X2)/2;
/* u: how far along the pipe from the middle. Past the lip you're in the air */
const pipe=u=>{const d=Math.sign(u)||1,a=Math.abs(u),f=(X2-X1)/2;if(a<=f)return[MID+u,G-6,0,0];const k=Math.min(1,(a-f)/Q)*Math.PI/2,over=Math.max(0,a-HALF);return[MID+d*(f+Math.sin(k)*R-over*.16),G-6-R+Math.cos(k)*R-over*1.25,-d*k,over]};
const deck=(c,k)=>{rr(c,-34,-11,68,7,3.5,INK);rr(c,-31,-10,62,4,2,k);for(const d of[-1,1]){circ(c,d*21,-3,4.6,INK);circ(c,d*21,-3,2.4,'#fff')}};
const skater=(c,t,n,rate,amp,o)=>{const w=t*rate+n*2.1,u=Math.sin(w)*amp,[x,y,rot,over]=pipe(u),dir=Math.cos(w)>0?1:-1,air=clamp(over/40,0,1),low=1-air;if(Math.abs(u)<Q&&!over)puffs(c,x-dir*18,y,4,t*1.7+n,-dir);
  c.save();c.translate(x,y);c.rotate(rot+(over?Math.sin(clamp(over/90,0,1)*Math.PI)*-Math.sign(u)*.5:0));c.scale(dir*.8,.8);deck(c,LED[n%5]);const kn=low*7;
  adultAt(c,0,-11+kn*.2,1,{skin:SK[(n*2+1)%5],hair:HR[n%5],top:LED[(n+2)%5],legs:['#3b3450','#4e5f8a','#5d6448'][n%3],oo:air>.3,legP:[[[-6,-44+kn],[-19,-26],[-19,0]],[[6,-44+kn],[20,-27],[19,0]]],arms:air>.35?[[[-13,-82],[-30,-96],[-40,-118]],[[13,-82],[25,-52],[14,-14]]]:[[[-13,-82],[-32,-80],[-50,-88]],[[13,-82],[32,-76],[50,-82]]],...o});
  c.save();c.translate(0,-11);dusted(c,n);lid(c,LED[(n+3)%5]);c.restore();
  // he came down with somebody's lunch
  if(o.bowl&&u>0&&(over||dir<0&&u>40)){c.save();c.translate(-42,-134);bowl(c,.7,t);c.restore()}c.restore()};
const bowl=(c,s,t)=>{c.save();c.scale(s,s);for(let i=0;i<4;i++){c.strokeStyle='#ffe9b0';c.lineWidth=2.6;c.beginPath();c.moveTo(-9+i*6,-8);c.quadraticCurveTo(-13+i*7+Math.sin(t*5+i)*3,-15,-8+i*6,-19);c.stroke()}ell(c,0,-7,20,6,INK);ell(c,0,-7,17,4,'#c9803a');circ(c,6,-8,3,'#5b9a3a');circ(c,-6,-7,3,'#ff8fa0');c.fillStyle=INK;c.beginPath();c.moveTo(-20,-7);c.quadraticCurveTo(-15,14,0,14);c.quadraticCurveTo(15,14,20,-7);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(-17,-5);c.quadraticCurveTo(-12,11,0,11);c.quadraticCurveTo(12,11,17,-5);c.quadraticCurveTo(0,1,-17,-5);c.fill();line(c,[[-13,1],[13,1]],'#2f7fd0',2);for(const d of[0,5])line(c,[[8+d,-9],[24+d,-26]],'#a0522d',2.4);c.restore()};
const pot=(c,t)=>{rr(c,-40,-50,80,52,8,INK);rr(c,-36,-46,72,45,6,'#b9c0ce');rr(c,-30,-42,9,34,4,'#e6eaf2');for(const d of[-1,1])rr(c,d*44-7,-40,14,9,4,INK);ell(c,0,-49,42,9,INK);ell(c,0,-49,37,6.4,'#c9803a');for(let i=0;i<5;i++)circ(c,-24+i*12,-50+Math.sin(t*4+i*2)*1.6,3.4,['#ffe9b0','#5b9a3a','#ff8fa0'][i%3]);c.save();for(let i=0;i<7;i++){const q=(t*.35+i/7)%1;c.globalAlpha=Math.sin(q*Math.PI)*.42;circ(c,Math.sin(t+i*2)*16+(i%3-1)*13,-58-q*92,9+q*15,'#fff')}c.restore()};
const skfish=(c,x,y,s,t)=>{c.save();c.translate(x,y);c.scale(s,s);c.rotate(Math.sin(t*1.6)*.05-.06);c.save();c.translate(0,46);c.scale(1.7,1.7);deck(c,'#ff3f9c');c.restore();const w=Math.sin(t*6)*8;
  for(const[q,k]of[[5,INK],[0,'#ff8a2e']]){c.fillStyle=k;c.beginPath();c.moveTo(-48,0);c.lineTo(-92-q,-30-q+w);c.lineTo(-78-q*.4,0);c.lineTo(-92-q,30+q+w);c.closePath();c.fill();c.beginPath();c.moveTo(-14,-24);c.lineTo(-2,-52-q*1.6);c.lineTo(26+q,-24);c.fill();ell(c,4,0,62+q,31+q,k)}
  for(let i=0;i<9;i++){c.strokeStyle='#d4602a';c.lineWidth=2.4;c.beginPath();c.arc(-34+(i%3)*18+(i>5?4:0),-14+(i/3|0)*14,7,-1.2,1.2);c.stroke()}ell(c,2,20,40,8,'#ffc48a');
  rr(c,20,-24,46,17,7,INK);rr(c,23,-21,18,10,4,'#7dffea');rr(c,45,-21,18,10,4,'#7dffea');c.strokeStyle=INK;c.lineWidth=3.4;c.beginPath();c.arc(48,4,10,.1,Math.PI*.8);c.stroke();line(c,[[18,31],[24,40]],'#ff8a2e',9);line(c,[[-18,31],[-22,40]],'#ff8a2e',9);c.restore()};
VENUE_ART.sk8={still(c,v){desert(c,v,[[0,'#3f86c4'],[.55,'#ffd0a8'],[.85,'#ff9f7a'],[1,'#ffc06a']],'#a8707e','#7e5468');circ(c,1290,420,66,'#fff3c8');glow(c,1290,420,260,'#ffd98a',.7);playa(c,v,'#ecc89a','#b48858');
  // plywood, borrowed from everybody else's camp
  const face=q=>{const P=[[330-q,G+4],[330-q,G-R-6-q],[X0+q*.2,G-R-6-q]];for(let i=0;i<=16;i++){const a=(1-i/16)*Math.PI/2;P.push([X1-Math.sin(a)*R,G-6-R+Math.cos(a)*R-q*.6])}for(let i=0;i<=16;i++){const a=i/16*Math.PI/2;P.push([X2+Math.sin(a)*R,G-6-R+Math.cos(a)*R-q*.6])}P.push([X3-q*.2,G-R-6-q],[866+q,G-R-6-q],[866+q,G+4]);return P};
  poly(c,face(5),INK);poly(c,face(0),PLYD);c.save();c.beginPath();face(0).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();for(let x=330;x<880;x+=34)line(c,[[x,G-R-10],[x,G+4]],'#7d5228',7);for(const y of[G-44,G-92])line(c,[[330,y],[870,y]],'#8d5f30',8);
  const S=['FOR SALE','BAR','CAMP NO PLAN','THIS WAY UP'];S.forEach((s,i)=>{const x=[364,776,836,790][i],y=[G-104,G-62,G-20,G-112][i];c.save();c.translate(x,y);c.rotate([.06,-.05,.04,0][i]);txt(c,s,0,0,i===1?26:12,'#fff4d8aa');c.restore()});c.restore();
  const U=[];for(let u=-HALF;u<=HALF;u+=8)U.push(pipe(u).slice(0,2));line(c,U,INK,13);line(c,U,PLY,8);for(const x of[X0,X3]){circ(c,x,G-R-7,7.5,INK);circ(c,x,G-R-7,5,'#e6eaf2')}
  for(const[a,b]of[[330,X0],[X3,866]]){rr(c,a-6,G-R-14,b-a+12,13,3,INK);rr(c,a-3,G-R-11,b-a+6,7,2,PLY)}
  for(const x of[336,372])line(c,[[x,G-R-12],[x,G-R-64]],INK,6);line(c,[[332,G-R-62],[376,G-R-62]],INK,6)},
 live(c,v,t,b){skfish(c,565,252,1.02,t);sign(c,565,322,330,52,'SK8 KAMP','#ff3f9c','#fff',40);sign(c,565,386,250,27,'HALF PIPE. WHOLE PHO.','#ffd23e',INK,16);
  // the kitchen, up on the deck, where it is safest
  const y=G-R-14;for(const x of[742,858])line(c,[[x,y],[x,y-150]],INK,7);
  adultAt(c,826,y-6,.86,{skin:SK[3],hair:HR[1],top:'#fff',legs:'#3b3450',arms:[[[-13,-82],[-32,-74],[-46,-62+Math.sin(t*3)*6]],[[13,-82],[24,-62],[16,-48]]]});c.save();c.translate(826,y-6);c.scale(.86,.86);poly(c,[[-24,-112],[24,-112],[0,-134]],INK);poly(c,[[-19,-114],[19,-114],[0,-130]],'#e8c98a');c.restore();
  line(c,[[787,y-56+Math.sin(t*3)*5],[780,y-88]],INK,5);
  rr(c,736,y-34,128,35,4,INK);rr(c,739,y-31,122,30,3,'#d4283c');txt(c,'PHO GIVE',800,y-9,19,'#fff');c.save();c.translate(772,y-32);c.scale(.68,.68);pot(c,t);c.restore();c.save();c.translate(842,y-42);bowl(c,.62,t);c.restore();
  for(let i=0;i<6;i++)poly(c,[[732+i*23,y-160],[755+i*23,y-160],[755+i*23,y-136],[743.5+i*23,y-126],[732+i*23,y-136]],i%2?'#fff':'#d4283c');line(c,[[730,y-161],[872,y-161]],INK,5);
  burner(c,352,y+2,.72,2,t,b);
  skater(c,t,0,1.55,HALF+62,{bowl:1});skater(c,t,2,1.32,HALF+20,{beard:9});
  // this one has been getting up since noon
  {const q=(t*.2)%1,x=MID+Math.sin(q*TAU)*34;puffs(c,x,G-8,5,t,Math.cos(q*TAU)>0?-1:1);c.save();c.translate(x,G-12);c.rotate(-1.45);c.scale(.76,.76);adultAt(c,0,0,1,{skin:SK[2],hair:HR[2],top:'#7dffea',legs:'#5d6448',oo:1,arms:[[[-13,-82],[-30,-96],[-24,-120+Math.sin(t*8)*8]],[[13,-82],[24,-100],[22,-122-Math.sin(t*8)*8]]]});dusted(c,1);lid(c,'#d8ff3e');c.restore()}
  bub(c,cyc(t,4.1,['Drop in. Turn round. Soup.','You can do a 360, or you can hold a bowl. Kevin.','That\'s not seasoning. That\'s the lake bed.','I pulled a hammy and a noodle.','It\'s bone broth. Do NOT ask whose.','Skate or dine!','He landed it! ...In the hoisin.','The dust IS the wax.']),565,442,16)}};
TOUCH.sk8=(c,v,t)=>critter(c,'raccoon',318,G,.85,t);

/* ---------- The bike park. Everything here was built by someone who'd seen a picture of one ---------- */
const TH=(x,tilt)=>x<345?120:x<430?60+60*Math.cos(Math.PI*(x-345)/85):x<560?12-12*Math.cos(TAU*(x-430)/43.333):x<570?0:x<690?Math.max(0,30-(x-630)*tilt):x<700?0:x<755?62*((x-700)/55)**1.6:(()=>{const k=(x-755)/85;return 62+k*96-k*k*126})();
const tiltOf=f=>f<0?-.5:f<1?-.5+ease(clamp((f-.42)/.3,0,1)):.5-ease(clamp((f-1)/.22,0,1));
const wheel=(c,x,y,r,a,k)=>{circ(c,x,y,r+2.5,INK);circ(c,x,y,r-1.5,'#fff3d6');for(let i=0;i<3;i++){const q=a+i*Math.PI/3;line(c,[[x-Math.cos(q)*r,y-Math.sin(q)*r],[x+Math.cos(q)*r,y+Math.sin(q)*r]],'#9a94a8',1.3)}c.strokeStyle=k;c.lineWidth=2.2;c.beginPath();c.arc(x,y,r-1.5,0,TAU);c.stroke();circ(c,x,y,3,INK)};
/* five bikes, none of them roadworthy. seat is where whoever it is sits */
const BK=[
 {n:'cruiser',w:[[-21,12],[21,12]],seat:[-9,-38],bar:[13,-44],fr:[[-21,-12],[-9,-34],[14,-33],[0,-13],[-21,-12]],k:'#ff5aa8'},
 {n:'tall',w:[[-19,12],[19,12]],seat:[-7,-84],bar:[14,-90],fr:[[-19,-12],[-8,-46],[-7,-80],[13,-80],[12,-44],[-8,-46],[12,-44],[19,-12]],k:'#d8ff3e'},
 {n:'penny',w:[[14,29],[-27,8]],seat:[4,-63],bar:[19,-72],fr:[[-27,-8],[-18,-42],[4,-60],[14,-60],[14,-29]],k:'#7dffea'},
 {n:'couch',w:[[-27,10],[27,10]],seat:[-6,-34],bar:[24,-42],fr:[[-27,-12],[27,-12],[24,-40]],k:'#a06bff',couch:1},
 {n:'tiny',w:[[-10,6],[10,6]],seat:[-4,-17],bar:[8,-25],fr:[[-10,-6],[-4,-15],[7,-15],[10,-6]],k:'#ffd23e'}];
const bikeOf=(c,x,y,rot,s,n,t,o={})=>{const B=BK[n%5],[sx,sy]=B.seat,[bx,by]=B.bar,a=x*.09,sp=t*7+n;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  for(const[u,r]of B.w)wheel(c,u,-r,r,a*12/r,B.k);line(c,B.fr,INK,8);line(c,B.fr,B.k,4.5);if(B.couch){rr(c,-32,-34,46,22,7,INK);rr(c,-29,-31,40,16,5,'#b5476f');rr(c,-38,-52,14,40,6,INK);rr(c,-35,-49,8,34,4,'#b5476f')}else rr(c,sx-9,sy-3,18,6,3,INK);line(c,[[bx-2,by+12],[bx,by],[bx-7,by-2]],INK,4.5);
  // hips on the seat, feet going round, hands on, hope
  const px=sx+10,py=Math.min(-6,sy+26),f=i=>[px+Math.cos(sp+i*Math.PI)*6,py+Math.sin(sp+i*Math.PI)*5],K=.8;c.save();c.translate(sx,sy);c.scale(K,K);const T=p=>[(p[0]-sx)/K,(p[1]-sy)/K-0];c.translate(0,40);const F=p=>{const q=T(p);return[q[0],q[1]-40]},hand=F([bx-4,by-1]);
  adult(c,{skin:SK[(n*3+1)%5],hair:HR[n%5],bun:n%2,top:LED[(n+1)%5],legs:['#3b3450','#4e5f8a','#c4527e'][n%3],oo:o.air,legP:[0,1].map(i=>{const q=F(f(i));return[[i?5:-5,-44],[Math.max(16,q[0]+9),(q[1]-44)/2-6],q]}),arms:o.air&&n%2?[[[-13,-82],[-28,-96],[-34,-118]],[[13,-82],[28,-96],[34,-118]]]:[[[-13,-82],[4,-64],hand],[[13,-82],[23,-66],hand]]});dusted(c,n);
  if(n%5===0){for(const d of[-1,1]){c.save();c.translate(-8,-76);c.rotate(-.5+d*.35+Math.sin(t*9)*.1);ell(c,-17,0,20,9,INK);ell(c,-17,0,17,6.5,'#ffd0f0');c.restore()}}else lid(c,LED[(n+2)%5]);c.restore();c.restore()};
VENUE_ART.bikepark={still(c,v){desert(c,v,[[0,'#2f6fb0'],[.55,'#a8dcee'],[1,'#ffeccb']],'#c09a86','#a07a68');circ(c,1330,210,60,'#fffbe0');playa(c,v,'#ecd0a4','#bd9468');
  // up at the back: a plank, a loop, and another plank
  for(const x of[372,452,520,680,748,824]){line(c,[[x,G],[x,G-214]],INK,11);line(c,[[x,G],[x,G-214]],PLYD,6)}for(const[a,b]of[[372,452],[748,824]]){line(c,[[a,G-20],[b,G-200]],INK,7);line(c,[[a,G-20],[b,G-200]],PLYD,3.5)}
  c.strokeStyle=INK;c.lineWidth=15;c.beginPath();c.arc(600,G-218-66,66,0,TAU);c.stroke();c.strokeStyle=PLY;c.lineWidth=9;c.stroke();c.strokeStyle='#ff3f9c';c.lineWidth=3;c.stroke();
  for(const[a,b]of[[340,860]]){rr(c,a,G-220,b-a,14,3,INK);rr(c,a+3,G-217,b-a-6,8,2,PLY);for(let x=a+20;x<b;x+=26)line(c,[[x,G-217],[x,G-209]],PLYD,2)}
  // the drop, the lumps and the kicker
  const top=[];for(let x=326;x<=560;x+=4)top.push([x,G-TH(x,0)]);const kick=[];for(let x=700;x<=755;x+=5)kick.push([x,G-TH(x,0)]);for(const P of[top,kick]){const A=P[0][0],B=P.at(-1)[0];poly(c,[[A-4,G+6],...P.map(([x,y])=>[x,y-3]),[B+4,G+6]],INK);poly(c,[[A,G+3],...P,[B,G+3]],PLYD);line(c,P,PLY,7)}
  for(let i=0;i<4;i++)poly(c,[[708+i*12,G+2],[714+i*12,G+2],[718+i*12,G-10-i*8],[712+i*12,G-10-i*8]],i%2?'#1b0a35':'#ffd23e');
  // for landing on
  for(let i=0;i<3;i++){rr(c,794+(i%2)*4,G-14-i*13,84,15,6,INK);rr(c,797+(i%2)*4,G-11-i*13,78,10,4,['#ff8fd0','#fff','#7dcfe8'][i])}},
 live(c,v,t,b){const N=4,D=8,xs=[...Array(N)].map((_,i)=>326+((t/D+i/N)%1)*600);let f=9;for(const x of xs){const q=(x-570)/120;if(q>-.03&&q<1.24)f=q}const tl=f===9?-.5:tiltOf(f);
  sign(c,600,196,330,46,'THE BIKE PARK','#d8ff3e',INK,34);sign(c,600,252,330,24,'','#fff',INK,14);txt(c,'HELMETS OPTIONAL. REGRETS INCLUDED.',600,269,13.5,INK);
  // round and round at the back
  for(let i=0;i<3;i++){const q=((t*.16+i/3)%1),L=[260,415,260],tot=935,d=q*tot,n=(i*2+Math.floor(t*.16+i/3))%5;let x,y,r=0;if(d<260){x=340+d;y=G-219}else if(d<675){const a=(d-260)/415*TAU;x=600+Math.sin(a)*58;y=G-284+Math.cos(a)*58;r=-a}else{x=600+d-675;y=G-219}bikeOf(c,x,y,r,.46,n===1?0:n,t,{air:d>330&&d<600})}
  // the seesaw
  poly(c,[[612,G+4],[630,G-32],[648,G+4]],INK);poly(c,[[618,G+1],[630,G-25],[642,G+1]],'#ff3f9c');c.save();c.translate(630,G-31);c.rotate(Math.atan(tl));rr(c,-68,-5,136,11,3,INK);rr(c,-65,-2,130,5,2,PLY);c.restore();
  xs.forEach((x,i)=>{const n=(i*3+Math.floor(t/D+i/N)*2)%5;if(x>842){const k=clamp((x-842)/84,0,1);c.save();c.globalAlpha=1-k;for(let j=0;j<9;j++){const a=j*.7;circ(c,836+Math.cos(a)*k*74,G-44-Math.abs(Math.sin(a))*k*60,7*(1-k)+4,j%2?'#fff':DUST)}c.restore();if(k<.35){c.save();c.globalAlpha=1-k/.35;bikeOf(c,836,G-34,.5,.82,n,t,{air:1});c.restore()}return}
   const h=TH(x,tl),r=Math.atan2(TH(x-9,tl)-TH(x+9,tl),18),air=x>755,flip=air&&n%2===0?-(x-755)/87*TAU:0;let y=G-h-(x>570&&x<690?7:3);if(air){c.save();c.translate(x,y-34);c.rotate(flip+(flip?0:-.25));bikeOf(c,0,34,0,.82,n,t,{air:1});c.restore()}else{if(x>430&&x<700)puffs(c,x-16,y,3,t*2+i,-1);bikeOf(c,x,y,r*.85,.82,n,t)}});
  bub(c,cyc(t,4.1,['It\'s not a crash. It\'s an unplanned art piece.','That ISN\'T my bike. That\'s why I\'m brave.','Is it a ramp, or did the shade fall over?','My brakes are mostly spiritual.','Lock your bike! Somebody might ENJOY it.','I came off at the seesaw. In every sense.','The couch has the right of way.','He did a backflip! He wanted to turn left.']),600,392,16)}};
TOUCH.bikepark=(c,v,t)=>critter(c,'dog',884,G,.8,t);

DRAW.pho=(c,t)=>{for(const d of[-1,1])line(c,[[d*34,0],[d*24,-22]],INK,8);blaze(c,0,-2,26,20,t,4,0);c.save();c.translate(0,-22);c.scale(1.15,1.15);pot(c,t);c.restore();sign(c,0,-62,64,24,'PHO','#d4283c','#fff',18);c.save();c.translate(62,-10);bowl(c,.9,t);c.restore()};
DRAW.kicker=(c,t)=>{const P=[];for(let i=0;i<=10;i++)P.push([-86+i*12,-62*(i/10)**1.6]);poly(c,[[-92,5],...P.map(([x,y])=>[x,y-4]),[39,5]],INK);poly(c,[[-88,1],...P,[34,1]],PLYD);line(c,P,PLY,7);c.save();c.translate(52,-74-Math.abs(Math.sin(t*2))*16);c.rotate(-.5);bikeOf(c,0,0,0,.62,4,t,{air:1});c.restore();for(let i=0;i<3;i++){rr(c,44,-10-i*10,56,12,5,INK);rr(c,46,-8-i*10,52,8,4,['#ff8fd0','#fff','#7dcfe8'][i])}};
STAGES.push(
{name:'Sk8 Kamp: Half Pipe, Whole Pho',art:'sk8',id:'sk8',song:0,tr:0,g:1,nocar:1,sky:9,dim:'#40180808',crowd:'#7a4a48',hat:'beanie',line:[1,14,0,6,3],
 build(a){a.b('crate',890,0,64,56);a.b('cooler',890,56,56,44);a.k(5,890,100);let y=fr(a,'wood',[1000,1140],0,100);a.k(3,1070,0);a.b('drum',1034,y,46,58);a.k(9,1104,y);a.b('tire',1236,0,50,50);a.b('tire',1288,0,50,50);a.b('wood',1262,50,140,14);a.k(12,1262,64);y=fr(a,'truss',[1376,1500],0,104);a.k(4,1438,0);a.b('disco',1438,y,50,50)}},
{name:'The Bike Park',art:'bikepark',id:'bikepark',song:0,tr:0,g:1,nocar:1,sky:9,dim:'#ffffff08',crowd:'#7a6048',hat:'',line:[10,0,2,15,16],
 build(a){a.b('tire',920,0,50,50);a.b('tire',972,0,50,50);a.b('bike',946,50,88,58);a.k(11,946,108);let y=fr(a,'wood',[1060,1200],0,100);a.k(7,1130,0);a.b('bike',1130,y,88,58);y=fr(a,'truss',[1290,1430],0,96);a.k(0,1360,0);a.k(9,1322,y);a.b('tire',1398,y,48,48);a.k(2,1494,0)}});
LINES.signs.push('SKATE OR DINE','PHO REAL','BORROWED BIKES RETURNED NEVER');LINES.party.push('FULL SEND, FULL BOWL');
}
