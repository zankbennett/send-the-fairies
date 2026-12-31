'use strict';
/* The heart bus, side on: LED wall in the middle, subs in a row underneath it, line arrays hanging off both ends, everyone
   who matters up on the roof and the big heart over all of it. x is the middle, y the ground. About 440 wide at s=1. */
function heartCar(c,x,y,s,t,b,{heart:H=1,roof=1,people=1,arms=1,name='ROBOT HEART'}={}){c.save();c.translate(x,y);c.scale(s,s);const p=Math.pow(1-(b%1+1)%1,2),W=name==='ROBOT HEART'?['#fbfaf6','#d3d2da','#c9c8d2','#eeedf2','#b4b3c0','#b9b8c4','#fff']:['#2a2735','#1c1a26','#0b0a12','#4a4658','#2a2735','#0b0a12','#6b6779'];
  // wheels and shell
  for(const u of[-128,-92,120]){circ(c,u,-22,23,INK);circ(c,u,-22,17,'#3a3846');circ(c,u,-22,8,'#c3c8d6')}
  poly(c,[[-170,-34],[-170,-196],[-158,-210],[158,-210],[172,-190],[178,-110],[178,-34]],INK);poly(c,[[-165,-39],[-165,-194],[-156,-205],[156,-205],[167,-188],[173,-108],[173,-39]],'#ded8ca');rr(c,-165,-52,338,13,0,'#8b8790');rr(c,-165,-201,322,5,0,'#fffaf0');
  for(let i=0;i<30;i++)circ(c,-158+i*11.2,-46,1.6,'#5a5664');rr(c,146,-172,24,58,4,INK);rr(c,149,-169,18,52,3,'#5d8296');circ(c,172,-62,6,'#fff3c4');
  // subs, right down the middle
  for(let i=0;i<5;i++){const u=-105+i*52.5;rr(c,u-25,-96,50,50,3,INK);rr(c,u-23,-94,46,46,2,'#211e2c');circ(c,u,-71,20+p*1.6,'#0b0a12');circ(c,u,-71,16.5+p*2.4,'#4a4658');circ(c,u,-71,7+p,'#17151f');for(const[q,w]of[[-19,-90],[19,-90],[-19,-52],[19,-52]])circ(c,u+q,w,1.7,'#9a96a8')}
  // the LED wall
  rr(c,-124,-200,248,102,4,INK);rr(c,-119,-195,238,92,2,'#0a0614');c.save();c.beginPath();c.rect(-117,-193,234,88);c.clip();const m=Math.floor(t/5)%4;
  if(m===0)for(let k=5;k>0;k--)heart(c,0,-147,(k*17+(t*26)%17)*(1+p*.06),k%2?'#ff2e5e':'#3a0a24');
  if(m===1)for(let i=0;i<26;i++){const h=8+Math.abs(Math.sin(t*3+i*.9)*Math.cos(t*1.7+i*.4))*66+p*10;for(let j=0;j<h/7;j++)rr(c,-115+i*9,-112-j*7,7,5,0,j>7?'#fff':j>4?'#ff8fb0':'#ff2e5e')}
  if(m===2){for(let i=0;i<14;i++)poly(c,[[0,-149],[Math.cos(i*.449+t*.5)*180,-149+Math.sin(i*.449+t*.5)*180],[Math.cos(i*.449+.22+t*.5)*180,-149+Math.sin(i*.449+.22+t*.5)*180]],i%2?'#ff2e5e':'#ffb03e');heart(c,0,-147,24+p*5,'#fff')}
  if(m===3){txt(c,'GET IN THE HEART',0,-140,23,Math.floor(b*2)%2?'#ff8fb0':'#fff')}
  c.globalAlpha=.22;for(let i=0;i<30;i++)rr(c,-117+i*8,-193,1,88,0,'#000');for(let i=0;i<11;i++)rr(c,-117,-193+i*8,234,1,0,'#000');c.globalAlpha=1;c.restore();glow(c,0,-148,190,'#ff2e5e',.22+p*.16);
  // the roof rail, the arms, and what hangs off them
  if(roof){line(c,[[-166,-210],[-166,-238],[166,-238],[166,-210]],INK,7);line(c,[[-166,-210],[-166,-238],[166,-238],[166,-210]],'#c3c8d6',3);for(let i=1;i<8;i++)line(c,[[-166+i*41.5,-212],[-166+i*41.5,-238]],'#c3c8d6',2.4)}
  if(arms)for(const d of[-1,1]){line(c,[[d*120,-212],[d*214,-262],[d*250,-262]],INK,13);line(c,[[d*120,-212],[d*214,-262],[d*250,-262]],'#8a8794',7);line(c,[[d*160,-206],[d*226,-262]],'#8a8794',4);line(c,[[d*216,-262],[d*216,-246]],'#fff',2.5);line(c,[[d*246,-262],[d*246,-246]],'#fff',2.5);
    for(let i=0;i<7;i++){c.save();c.translate(d*(230-i*i*.55),-232+i*28);c.rotate(d*i*.035);rr(c,-36,-14,72,28,4,INK);rr(c,-34,-12,68,24,3,W[0]);rr(c,-34,8,68,4,2,W[1]);for(const q of[-21,21]){circ(c,q,0,9.5,W[2]);circ(c,q,0,7+p*1.3,W[3]);circ(c,q,0,2.6,W[4])}rr(c,-8,-9,16,18,1,W[5]);for(let j=0;j<3;j++)rr(c,-6,-7+j*6,12,3,0,W[6]);c.restore()}}
  if(people)for(let i=0;i<6;i++)fancy(c,-130+i*52,-211,.74,t,i,b+i*.2);
  if(H){line(c,[[0,-210],[0,-326]],INK,9);line(c,[[0,-210],[0,-326]],'#c3c8d6',4);c.save();c.translate(0,-440);c.scale(1+p*.04,1+p*.04);heartCage(c,112,b,p,t);c.restore()}
  txt(c,name,0,-38.5,11,'#fff');c.restore()}
/* the big heart: a welded cage you can see the sky through. Bars bulge round it like ribs, hoops go across, lights go round the rim */
function heartCage(c,r,b,p,t){const q=r/15,X=a=>16*Math.sin(a)**3*q,Y=a=>-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*q*.92,rim=k=>{c.beginPath();for(let i=0;i<=72;i++){const a=i/72*TAU;c.lineTo(X(a)*k,Y(a))}c.closePath()},bar=(w,k)=>{c.lineWidth=w;c.strokeStyle=k;c.stroke()};
  c.lineJoin=c.lineCap='round';glow(c,0,0,r*1.9,'#ff2e5e',.34+p*.4);rim(1);c.fillStyle='#ff2e5e';c.globalAlpha=.16+p*.2;c.fill();c.globalAlpha=1;
  // the far side of the cage first, then the near side
  const hoops=(dy,w,k)=>{c.save();rim(1);c.clip();for(const h of w?[-.55,-.2,.15,.5]:[-.74,.1,.66]){const y=h*r;c.beginPath();c.moveTo(-r*1.1,y);c.quadraticCurveTo(0,y+dy*3.2,r*1.1,y);if(w)bar(w,k);else{bar(5.5,INK);bar(2.7,'#e4e2ea')}}c.restore()};
  hoops(-5,3,'#8a3a58');c.save();rim(1);c.clip();for(const[x,y,w]of[[-r,r*.33,r*2],[-r*.36,r*.55,r*.72]]){rr(c,x,y,w,8,0,INK);rr(c,x,y+1.8,w,4,0,'#c3c8d6')}c.restore();
  for(const[n,x,y]of[[0,-.43,.33],[2,.43,.33],[1,0,.55]])heartGirl(c,x*r,y*r+1,r*.0066,n,t,b);
  hoops(4,0);
  c.save();rim(1);c.clip();for(const k of[.7,.21]){rim(k);bar(5.5,INK);bar(2.7,'#e4e2ea')}c.restore();
  rim(1);bar(14,INK);bar(8.5,'#d8d4cc');bar(3,'#fff');for(let i=0;i<20;i++){const a=(i+.5)/20*TAU,on=(i+Math.floor(b*2))%2;circ(c,X(a),Y(a),4.6,INK);circ(c,X(a),Y(a),3.4,on?'#fff':'#ff5c86')}}
/* the three in the heart. Nobody on the playa is dressed better and they all know it: white boots, braids to the hip, mirrored goggles.
   About 120 tall at s=1, y is the soles */
function heartGirl(c,x,y,s,n,t,b){const K=['#ffc93a','#ff3f9c','#25c9b8'][n],K2=['#ff7a3a','#ffd23e','#ff7ab8'][n],S=[SK[2],SK[1],SK[3]][n],H=['#ff7ad0','#eef0f8','#5b3fd0'][n],LZ=['#7dffea','#ff7a1f','#ff3f9c'][n],hip=Math.sin(b*Math.PI+n*1.7)*5,up=Math.abs(Math.sin((b+n*.25)*Math.PI))*5,sw=Math.sin(t*4+n*2)*4,L=(p,k,w)=>{line(c,p,INK,w+3);line(c,p,k,w)};
  c.save();c.translate(x,y);c.scale(s,s);
  // a fan of light-up feathers, a halo of spikes, shoulders like clouds: one each
  c.save();c.translate(hip*.4,-up);
  if(n===0)for(let i=0;i<7;i++){const a=-Math.PI*.98+i*Math.PI*.96/6;c.save();c.translate(0,-84);c.rotate(a);ell(c,24,0,20,6.5,INK);ell(c,24,0,18,4.6,i%2?'#fff4dc':K2);circ(c,38,0,3,LED[(i+Math.floor(b*2))%5]);c.restore()}
  if(n===1)for(let i=0;i<9;i++){const a=-Math.PI*1.06+i*Math.PI*1.12/8,P=[[0,-106],[Math.cos(a)*30,-106+Math.sin(a)*30]];line(c,P,INK,4.6);line(c,P,GOLD,2.6);circ(c,...P[1],2.6,(i+Math.floor(b*2))%2?'#fff':K2)}
  if(n===2)for(const d of[-1,1])for(let i=0;i<3;i++){circ(c,d*(15+i*3),-88+i*7,10-i,INK);circ(c,d*(15+i*3),-88+i*7,8.4-i,i%2?'#fff':K2)}
  c.restore();
  // legs, then the boots: white, to the knee, on a platform, with a buckle or three
  for(const d of[-1,1]){const lift=d*Math.sin(b*Math.PI+n)>0?Math.abs(Math.sin(b*Math.PI+n))*7:0,kx=d*8.5+hip*.6;L([[d*5.5+hip,-46-up],[kx,-27-lift]],S,7.5);line(c,[[d*5.5+hip-3,-37-up],[d*5.5+hip+3.5,-36-up]],K,2.4);
    c.save();c.translate(kx,-lift);c.scale(d,1);poly(c,[[-7,-31],[7,-31],[6.5,-10],[14,-7],[14,1],[-7.5,1]],INK);poly(c,[[-5,-29],[5,-29],[4.5,-8.5],[12,-5.5],[12,-3],[-5.5,-3]],'#fff');rr(c,-6,-3,18.5,3,0,'#d9dbe6');rr(c,-6.5,-32,13,5,2.4,'#fff');for(let i=0;i<3;i++){rr(c,-5,-23+i*5.6,9.6,1.7,0,'#b9bccb');circ(c,3,-22.2+i*5.6,1.6,GOLD)}c.restore()}
  c.translate(hip*.7,-up);
  // sequins, corset, a belt of coins and a skirt that is mostly fringe
  poly(c,[[-12,-89],[12,-89],[12.5,-74],[8,-62],[13,-44],[-13,-44],[-8,-62],[-12.5,-74]],INK);poly(c,[[-10,-87],[10,-87],[10.5,-74],[6,-62],[11,-46],[-11,-46],[-6,-62],[-10.5,-74]],K);poly(c,[[-6.6,-66],[6.6,-66],[6.4,-58],[-6.4,-58]],K2);
  for(let i=0;i<9;i++)circ(c,-7+(i*5)%15,-84+(i*7)%20,1+Math.abs(Math.sin(t*5+i))*1.2,'#fff');line(c,[[-10,-86],[0,-74],[10,-86]],GOLD,2);circ(c,0,-74,2.8,LZ);
  for(let i=0;i<8;i++)line(c,[[-11+i*3.15,-48],[-13+i*3.7+sw*.5,-37]],i%2?GOLD:K2,2.6);for(let i=0;i<6;i++)circ(c,-11+i*4.4,-48,2.5,GOLD);
  const w=Math.sin(b*Math.PI+n*.8)*9;for(const d of[-1,1]){const P=(n+(d>0))%2?[[d*11,-84],[d*21,-96],[d*14+w,-121]]:[[d*11,-84],[d*24,-78],[d*25+w*.5,-99]];L(P,S,5.6);const[u,v]=P[2],[q,z]=P[1];rr(c,(u+q)/2-3.6,(v+z)/2-2,7.2,5,2,GOLD);circ(c,u,v,3.6,S)}
  // the head, the plaits, and the goggles that cost more than the ticket
  rr(c,-3.5,-95,7,8,2,S);ell(c,0,-106,12.4,13.8,INK);
  ell(c,0,-106,10.4,11.8,S);c.fillStyle=H;c.beginPath();c.moveTo(-12,-103);c.quadraticCurveTo(-13,-120,0,-119.6);c.quadraticCurveTo(13,-120,12,-103);c.quadraticCurveTo(8,-113,0,-117);c.quadraticCurveTo(-8,-113,-12,-103);c.fill();
  for(const d of[-1,1])for(const[k,r]of[[INK,1.7],[H,0]]){for(let i=0;i<9;i++)circ(c,d*(12+Math.sin(i*.5)*3.4)+sw*i*.13,-104+i*6,4.5-i*.16+r,k);if(!r){for(let i=0;i<9;i++)line(c,[[d*(12+Math.sin(i*.5)*3.4)+sw*i*.13-2.6,-105+i*6],[d*(12+Math.sin(i*.5)*3.4)+sw*i*.13+2,-102.6+i*6]],shade(H,-.22),1.3);for(const i of[2,5])rr(c,d*(12+Math.sin(i*.5)*3.4)+sw*i*.13-4.8,-103.4+i*6+1,9.6,3,1,GOLD);circ(c,d*(12+Math.sin(4)*3.4)+sw*1.17,-51,3.6,K2)}}
  rr(c,-12.6,-111.5,25.2,5,1,'#5a2f1e');for(const d of[-1,1]){circ(c,d*5.4,-108.6,7,INK);circ(c,d*5.4,-108.6,5.8,GOLD);circ(c,d*5.4,-108.6,4.2,LZ);c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(d*5.4,-108.6,2.6,Math.PI,Math.PI*1.6);c.stroke()}
  c.fillStyle='#c4205e';c.beginPath();c.arc(0,-100.5,3.6,0,Math.PI);c.fill();rr(c,-2.6,-100.5,5.2,1.3,0,'#fff');
  for(let i=-2;i<3;i++)circ(c,i*4.2,-119.500+Math.abs(i)*1.8,2.5,i%2?K2:LED[(i+7+Math.floor(b*2))%5]);
  c.restore()}
