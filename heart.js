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
  if(H){line(c,[[0,-210],[0,-318]],INK,9);line(c,[[0,-210],[0,-318]],'#c3c8d6',4);c.save();c.translate(0,-388);c.scale(1+p*.04,1+p*.04);heartCage(c,80,b,p);c.restore()}
  txt(c,name,0,-38.5,11,'#fff');c.restore()}
/* the big heart: a welded cage you can see the sky through. Bars bulge round it like ribs, hoops go across, lights go round the rim */
function heartCage(c,r,b,p){const q=r/15,X=a=>16*Math.sin(a)**3*q,Y=a=>-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*q*.92,rim=k=>{c.beginPath();for(let i=0;i<=72;i++){const a=i/72*TAU;c.lineTo(X(a)*k,Y(a))}c.closePath()},bar=(w,k)=>{c.lineWidth=w;c.strokeStyle=k;c.stroke()};
  c.lineJoin=c.lineCap='round';glow(c,0,0,r*1.9,'#ff2e5e',.34+p*.4);rim(1);c.fillStyle='#ff2e5e';c.globalAlpha=.16+p*.2;c.fill();c.globalAlpha=1;
  // the far side of the cage first, then the near side
  c.save();rim(1);c.clip();for(const[dy,w,k]of[[-5,3,'#8a3a58'],[4,0,'']]){for(const h of[-.62,-.3,.02,.34,.66]){const y=h*r;c.beginPath();c.moveTo(-r*1.1,y);c.quadraticCurveTo(0,y+dy*3.2,r*1.1,y);if(w)bar(w,k);else{bar(6.5,INK);bar(3.2,'#e4e2ea')}}}c.restore();
  for(const k of[.72,.38]){rim(k);bar(6.5,INK);bar(3.2,'#e4e2ea')}line(c,[[0,Y(0)],[0,Y(Math.PI)]],INK,6.5);line(c,[[0,Y(0)],[0,Y(Math.PI)]],'#fff',3.2);
  rim(1);bar(14,INK);bar(8.5,'#d8d4cc');bar(3,'#fff');for(let i=0;i<20;i++){const a=(i+.5)/20*TAU,on=(i+Math.floor(b*2))%2;circ(c,X(a),Y(a),4.6,INK);circ(c,X(a),Y(a),3.4,on?'#fff':'#ff5c86')}}
