'use strict';
/* The mud year. Nobody prepared. Everybody's feet are getting bigger. Only one thing works. */
{const M='#8a6a4a',MD='#6b4e34';
const clod=(c,x,y,r,n)=>{const R=rng(n*7+3);ell(c,x,y,r*1.25+2.5,r*.8+2.5,INK);ell(c,x,y,r*1.25,r*.8,M);for(let i=0;i<7;i++){const a=R()*TAU;circ(c,x+Math.cos(a)*r*1.05,y+Math.sin(a)*r*.6,r*.36,i%2?M:MD)}ell(c,x-r*.3,y-r*.25,r*.4,r*.18,'#a5835e');if(r>15){c.save();c.translate(x+r*.7,y-r*.3);c.rotate(R()*3);bit(c,['can','sock','tp'][n%3],7);c.restore()}};
/* g is how much of the lake bed they are wearing: it grows until they go over */
const mudder=(c,x,y,s,n,t,kit)=>{const T=(t*.075+n*.21)%1,g=Math.min(1,T/.78),down=T>.8,r=5+g*27,up=r*.75,st=Math.sin(t*(3.4-g*2.6)+n)*(1-g*.75);c.save();c.translate(x,y);c.scale(s,s);if(down){c.translate(0,-10);c.rotate((n%2?1:-1)*1.45*ease((T-.8)/.04));}
  const feet=[-1,1].map(d=>[d*(9+g*12),-up-Math.max(0,st*d)*16]);adultAt(c,0,-up,1,{skin:SK[n%5],hair:HR[(n*2)%5],bun:n%3===0,top:['#fff',...LED][n%6],legs:n%2?SK[n%5]:'#4e5f8a',sad:g>.4,legP:feet.map((f,i)=>[[[-6,6][i],-44],[f[0]*.9,-22],[f[0],f[1]+up-2]]),arms:g>.55?[[[-13,-82],[-34,-84+st*8],[-52,-74]],[[13,-82],[34,-84-st*8],[52,-74]]]:[[[-13,-82],[-24,-64],[-20,-44]],[[13,-82],[24,-64],[20,-44]]]});
  feet.forEach(([u,w],i)=>{if(kit==='boots'){rr(c,u-8,w-24,16,26,4,INK);rr(c,u-6,w-22,12,23,3,['#ffd23e','#ff5aa8','#2fb7a8'][n%3])}if(kit==='bags'){poly(c,[[u-10,w+4],[u+10,w+4],[u+6,w-24],[u-6,w-24]],INK);poly(c,[[u-8,w+3],[u+8,w+3],[u+4,w-22],[u-4,w-22]],'#fff');txt(c,'THANK',u,w-10,4.5,'#d4283c');line(c,[[u-6,w-20],[u+6,w-20]],'#ff7a1f',3)}if(kit==='heels'){line(c,[[u-6,w],[u-6,w-9]],'#ff3f9c',3)}clod(c,u,w,r,n+i)});c.restore();return{g,down}};
/* the one true way */
const sbs=(c,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);poly(c,[[-13,-44],[13,-44],[13,-12],[34,-4],[34,8],[-13,8]],INK);poly(c,[[-10,-41],[10,-41],[10,-9],[31,-2],[31,5],[-10,5]],'#fff');rr(c,-10,-41,20,5,0,'#ff3f9c');rr(c,-12,-33,24,9,1,'#bfe9ffdd');rr(c,-12,-25,24,18,0,'#fffaf0');rr(c,-10,-30,20,3,0,'#7dffea');c.restore()};
VENUE_ART.mud={still(c,v){sky(c,v,[[0,'#4e5a68'],[.6,'#8b929a'],[1,'#b3ada2']]);const r=rng(23);for(let i=0;i<26;i++){c.globalAlpha=.5;ell(c,v.x0+r()*(v.x1-v.x0),40+r()*150,120+r()*140,34+r()*30,i%2?'#3f4956':'#5c6672')}c.globalAlpha=1;hills(c,v,752,44,'#6d6a68',611,250);playa(c,v,'#8a6a4a','#5a4230');for(let i=0;i<16;i++){const x=v.x0+r()*(v.x1-v.x0),y=GROUND+12+r()*66,w=30+r()*70;ell(c,x,y,w,6,'#4a3626');ell(c,x,y-1,w*.9,4,'#a9b4bd')}
   // everyone's camp, sinking
   for(const[x,k,a]of[[470,'#ff5aa8',.1],[690,'#ffd23e',-.14]]){c.save();c.translate(x,GROUND+8);c.rotate(a);poly(c,[[-64,0],[0,-78],[64,0]],INK);poly(c,[[-57,-3],[0,-70],[57,-3]],k);c.restore()}camper(c,330,GROUND+16,1.5,'#fff4e0');board(c,452,214,276,150,'#fffdf0',['FORECAST: DRY','(IT IS A DESERT)','WHAT RAIN?'],INK)},
 live(c,v,t,b){for(let i=0;i<4;i++)mudder(c,[430,505,665,742][i],GROUND+4,.98,i,t,['bags','bare','boots','heels'][i]);
   // he alone is clean
   const x=585,y=GROUND-46+Math.sin(t*1.6)*5;glow(c,x,y-70,170,'#fff3c4',.75);for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.36;line(c,[[x+Math.cos(a)*84,y-88+Math.sin(a)*84],[x+Math.cos(a)*(112+Math.sin(t*3+i)*7),y-88+Math.sin(a)*(112+Math.sin(t*3+i)*7)]],'#ffe9a0',5)}
   adultAt(c,x,y,1.25,{skin:SK[1],hair:'#e6ddf2',beard:14,robe:GOLD,top:'#fff',legs:'#fff',zen:1,arms:[[[-13,-82],[-28,-90],[-26,-116]],[[13,-82],[28,-90],[26,-116]]]});for(const d of[-1,1])sbs(c,x+d*15-5,y+4,.62);
   bub(c,cyc(t,3.4,['SOCK. BAG. SOCK.','Is it dry? No. Is it over? No. Have you got socks? YES.','SOCK-BAG-SOCK!!','First, a sock.','Then, a bag.','THEN ANOTHER SOCK.','I tried to tell them. In June.']),585,470,21)},c:1};
delete VENUE_ART.mud.c;
TOUCH.mud=(c,v,t)=>{const S1=['SOCK-BAG-SOCK!','I brought heels!','They said it never rains!','Is this my foot?','SOCK! BAG! SOCK!','Leave me. Tell my camp I tried.','These are $300 boots!'];
  bub(c,S1[Math.floor(t/2.6)%S1.length],[430,742][Math.floor(t/2.6)%2],GROUND-196,16);
  c.save();c.globalAlpha=.5;for(let i=0;i<120;i++){const w=v.x1-v.x0+200,x=v.x0+((i*137.5-t*170)%w+w)%w-60,y=((i*83+t*(900+i%5*90))%980)-60;line(c,[[x,y],[x-6,y+25]],i%3?'#d3dfe8':'#fff',2)}for(let i=0;i<26;i++){const q=(t*2.4+i*.37)%1;c.strokeStyle='#e8f1f7';c.lineWidth=1.6;c.globalAlpha=1-q;c.beginPath();c.ellipse(v.x0+(i*271)%(v.x1-v.x0),GROUND+14+(i*37)%64,3+q*16,1+q*4,0,0,TAU);c.stroke()}c.restore()};
DRAW.socks=(c,t)=>{glow(c,0,-60,90,'#fff3c4',.6);boxy(c,-58,-34,116,34,'#8a6a4a',5);txt(c,'NEVER AGAIN',0,-12,14,'#fff');sbs(c,-26,-44,1.05);sbs(c,20,-44,1.05)};
STAGES.push({name:'The Mud Year (SOCK! BAG! SOCK!)',art:'mud',id:'mud',song:7,tr:-4,g:1,nocar:1,sky:9,dim:'#2a303a10',crowd:'#3a3f48',hat:'',line:[2,14,0,5,16,7],
 build(a){a.b('suitcase',890,0,74,50);a.k(4,890,50);let y=fr(a,'wood',[985,1115],0,96,'plank',16);a.k(0,1050,0);a.b('cooler',1022,y,56,44);a.k(9,1086,y);a.b('potty',1205,0,58,98);a.k(7,1205,98);y=fr(a,'truss',[1300,1430],0,104);a.b('keg',1365,0,46,46);a.b('tent',1332,y,90,60);a.k(12,1410,y)}});
LINES.signs.push('SOCK-BAG-SOCK','FREE BAGS (ONE LEFT)','I AM MOSTLY MUD NOW');LINES.party.push('SOCK! BAG! SOCK!');LINES.sky.push('SOCK-BAG-SOCK. PASS IT ON.')}
