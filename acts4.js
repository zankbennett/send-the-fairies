'use strict';
/* Tutu Tuesday, the Whomp Wagon, and the pickle. */
function tutu(c,x,y,w,k,t,h=w*.42){for(let j=2;j>=0;j--){const W=w*(.36+j*.075),q=h*(.62+j*.2),n=9;for(const[o,f]of j===2?[[2,INK],[0,shade(k,-.12)]]:[[0,j?k:shade(k,.35)]]){c.fillStyle=f;c.beginPath();c.moveTo(x-w*.17-o,y-o);c.lineTo(x+w*.17+o,y-o);c.lineTo(x+W+o,y+q*.72);for(let i=0;i<n;i++){const u=x+W+o-(i+1)*(2*W+2*o)/n;c.quadraticCurveTo(u+(W+o)/n,y+q+o+Math.sin(t*4+i+j)*2+5,u,y+q*.72)}c.closePath();c.fill()}}
  rr(c,x-w*.18,y-3,w*.36,6,3,'#fff');for(let i=0;i<5;i++)circ(c,x-w*.24+i*w*.12,y+h*.42+(i%2)*4,1.6,'#fff')}
Object.assign(PIECES,{
 tutu(c,b,w,h,x,y,t){tutu(c,0,y+4,w*1.16,LED[b.c],t*.4,h*.92)},
 wagon(c,b,w,h,x,y,t,beat){const top=-392,g=75,hit=Math.pow(1-beat%1,2);
  // the canvas cover on its hoops, flared at both ends like the real thing
  const cover=o=>{c.beginPath();c.moveTo(x+8-o,y+4);c.lineTo(x-26-o,top+96);c.quadraticCurveTo(x-30-o,top-o+6,x+70,top+8-o);c.quadraticCurveTo(0,top+34-o,-x-70,top+8-o);c.quadraticCurveTo(-x+30+o,top-o+6,-x+26+o,top+96);c.lineTo(-x-8+o,y+4);c.closePath()};
  c.fillStyle=INK;cover(5);c.fill();c.fillStyle='#ead9b2';cover(0);c.fill();c.save();cover(0);c.clip();
  for(let i=0;i<8;i++){const u=x+18+i*(w-36)/7;c.strokeStyle='#cdb685';c.lineWidth=7;c.beginPath();c.moveTo(u,y);c.quadraticCurveTo(u*1.12,top+120,u*1.03,top);c.stroke();c.strokeStyle='#fff5d8';c.lineWidth=2;c.stroke()}
  for(const[u,v,k,a]of[[-210,-80,'#c77f5a',.2],[205,-250,'#7d9a8c',-.2],[-205,-300,'#a86a86',.1],[214,-70,'#b99a4a',.15]]){c.save();c.translate(u,v);c.rotate(a);rr(c,-21,-19,42,38,3,k);c.strokeStyle='#5b3d28';c.setLineDash([5,4]);c.lineWidth=2;c.strokeRect(-17,-15,34,30);c.restore()}
  rr(c,x+34,-140-134,w-68,136,14,'#3a2418');rr(c,x+34,y-114,w-68,112,10,'#4a2e1e');glow(c,0,-200,230,LED[Math.floor(beat)%5],.35+.35*hit);c.restore();
  // upstairs: the DJs and their booth
  djGuy(c,-66,-141,.92,t,beat);c.save();c.translate(62,-141-58);c.scale(.95,.95);fairy(c,2,t,'dance',beat+.5);c.restore();rr(c,16,-170,94,30,4,'#17142a');for(let i=0;i<7;i++){const q=4+Math.abs(Math.sin(beat*2+i*1.7))*17;rr(c,22+i*12,-143-q,9,q,1,LED[(i+2)%5])}
  // name board, bulbs
  rr(c,-176,top+52,352,62,9,INK);rr(c,-172,top+56,344,54,7,'#7a3a1e');c.save();c.translate(0,top+97);c.scale(1+.05*hit,1+.05*hit);txt(c,'WHOMP WAGON',0,0,36,'#ffe08a');c.restore();for(let i=0;i<18;i++)for(const v of[top+53,top+113])circ(c,-170+i*20,v,3.6,(i+Math.floor(beat*2))%2?'#fff':'#ff7a1a');
  for(const[u,v,r]of[[-238,-34,34],[-150,-318,26],[196,-196,30],[120,-24,26]]){c.save();c.globalAlpha=.16;ell(c,u,v,r,r*.7,'#1b0a05');ell(c,u+6,v-8,r*.6,r*.5,'#1b0a05');c.restore()}
  for(const u of[-150,0,150]){rr(c,u-22,top-16,44,40,5,INK);rr(c,u-18,top-12,36,32,4,'#8b8f9e');rr(c,u-24,top-22,48,12,4,'#4a4c58')}
  // the bed, and wheels taller than you
  rr(c,x-4,y-4,w+8,h+14,6,INK);rr(c,x,y,w,h+6,4,'#8a4f2e');for(let i=0;i<13;i++)rr(c,x+8+i*40,y+4,34,h-3,2,i%2?'#a8643a':'#98592f');
  for(const d of[-1,1]){c.save();c.translate(d*168,12);c.rotate(Math.sin(t*.8)*.12);for(const[r,q,f]of[[56,18,INK],[56,12,'#c98a4a']]){c.strokeStyle=f;c.lineWidth=q;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}for(let i=0;i<10;i++){const a=i*TAU/10;line(c,[[0,0],[Math.cos(a)*50,Math.sin(a)*50]],INK,10);line(c,[[0,0],[Math.cos(a)*50,Math.sin(a)*50]],'#c98a4a',6);circ(c,Math.cos(a)*56,Math.sin(a)*56,3.6,LED[(i+Math.floor(beat*2))%5])}circ(c,0,0,15,INK);circ(c,0,0,11,'#ffd23e');c.restore()}
  // the tailgate, let down at the back, so everybody stuck behind it knows who it is
  c.save();c.translate(-x+6,-52);c.transform(1,-.12,0,1,0,0);for(const v of[-34,30])line(c,[[-16,v],[12,v]],INK,9);rr(c,4,-52,122,96,8,INK);rr(c,9,-47,112,86,5,'#a8643a');for(let i=1;i<4;i++)line(c,[[10,-47+i*21.5],[120,-47+i*21.5]],'#7a3a1e',2);txt(c,'JIMMY',65,11,35,'#ffe08a');for(const u of[18,112])for(const v of[-39,31])circ(c,u,v,3,'#ffd23e');c.restore()},
 exting(c,b,w,h,x,y){rr(c,x+3,y+13,w-6,h-13,7,INK);rr(c,x+6,y+16,w-12,h-19,5,'#e2352f');rr(c,x+9,y+19,4,h-26,2,'#ff8a7a');rr(c,-6,y+4,12,12,2,INK);line(c,[[-8,y+6],[12,y+1]],INK,5);line(c,[[7,y+10],[-x-1,y+18],[-x-2,y+36]],INK,4);rr(c,x+7,-6,w-14,17,2,'#fff');txt(c,'NEW',0,7,Math.min(11,w*.27),'#c4205e')},
});
Object.assign(VENUE_ART,{
tutu:{still(c,v){sky(c,v,[[0,'#7a6be0'],[.45,'#ff9ccb'],[1,'#ffe3c0']]);circ(c,1240,250,64,'#fff0cf');hills(c,v,740,70,'#c98fc0',411,240);playa(c,v,'#ffd9d0','#d79ab0');
   for(const x of[330,1560])line(c,[[x,GROUND],[x,330]],'#7a4a6a',11);
   for(const u of[560,690])line(c,[[u,470],[u,GROUND]],'#7a4a6a',12);rr(c,436,330,378,150,10,INK);rr(c,441,335,368,140,8,'#ff4fa8');txt(c,'TUTU TUESDAY',625,392,43,'#fff');txt(c,'(IT IS THURSDAY)',625,424,20,'#ffe08a');txt(c,'NO TUTU, NO SERVICE. YES, YOU, DAVE.',625,456,14.5,'#fff')},
  live(c,v,t,b){// a washing line of tulle
   const P=u=>[330+u*1230,338+Math.sin(u*Math.PI)*62+Math.sin(t+u*9)*3];c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();for(let i=0;i<=40;i++)c.lineTo(...P(i/40));c.stroke();for(let i=5;i<11;i++){const[x,y]=P(i/11.6+.06);tutu(c,x,y+3,96,LED[i%5],t+i)}
   // the porta-potty made an effort
   c.save();c.translate(392,GROUND);c.rotate(Math.sin(b*Math.PI)*.05);rr(c,-35,-128,70,128,6,INK);rr(c,-32,-125,64,122,5,'#2f8fc4');rr(c,-36,-138,72,16,5,'#fff');rr(c,-24,-108,48,96,4,'#4fb0e0');shades(c,0,-88,44);tutu(c,0,-62,150,'#ff7ac0',t);c.restore();
   bub(c,cyc(t,3.8,['It is Thursday.','Mine is Italian tulle.','I made this from a mosquito net.','My tutu has a tutu.','Is Diplo wearing one? Diplo is ONLY wearing one.','Chafing is a community issue.']),625,540,18)}},
whomp:{still(c,v){sky(c,v,[[0,'#0e0a2c'],[.55,'#5a2358'],[1,'#ff8a4a']]);strew(c,{...v,x0:v.x0},90,433,(x,a,q)=>circ(c,x,a*420,1+q*1.4,'#ffffffaa'));hills(c,v,745,80,'#3b1c40',431,250);playa(c,v,'#a86a56','#5c3040');for(let i=0;i<16;i++)glow(c,v.x0+i*120,738+i%3*6,26,LED[i%5],.6);board(c,440,430,300,118,'#ffe9bf',['WHOMP 2','NOW WITH EXTINGUISHER'],'#7a3a1e');
   // what's left of last year's
   c.save();c.translate(762,GROUND);ell(c,0,0,74,9,'#1b0a0566');for(const[r,q,f]of[[40,15,INK],[40,8,'#3a2620']]){c.strokeStyle=f;c.lineWidth=q;c.beginPath();c.arc(0,-34,r,Math.PI*.82,Math.PI*2.05);c.stroke()}for(let i=0;i<5;i++){const a=Math.PI*(.95+i*.24);line(c,[[0,-34],[Math.cos(a)*38,-34+Math.sin(a)*38]],'#3a2620',6)}for(const[u,v]of[[-52,-12],[-20,-8],[30,-14],[54,-9]])line(c,[[u-16,0],[u+12,v]],'#2a1a18',8);for(const u of[-62,62]){rr(c,u-4,-22,8,22,2,'#fff4dc');glow(c,u,-28,26,'#ffb02e',.8);circ(c,u,-27,4,'#ffd23e')}c.restore();
   rr(c,668,634,176,56,6,INK);rr(c,672,638,168,48,4,'#efe6d6');line(c,[[762,690],[762,722]],INK,6);txt(c,'WAGON 1',756,660,20,INK);txt(c,'WELL DONE. VERY.',756,679,13,'#a0244a')},
  live(c,v,t,b){const hit=Math.pow(1-b%1,2);// so much fire
   for(let i=0;i<5;i++){const x=1030+i*75,H=(230+130*hit)*(i%2?1:.8)+Math.sin(t*5+i)*26,w=Math.sin(t*7+i*2)*16;for(const[W,h,k]of[[40,1,'#ff4a12cc'],[27,.76,'#ff9a1fdd'],[13,.5,'#fff0a0']]){c.fillStyle=k;c.beginPath();c.moveTo(x-W,345);c.bezierCurveTo(x-W*1.3,345-H*h*.45,x-W*.2+w,345-H*h*.55,x+w*1.4,345-H*h);c.bezierCurveTo(x+W*.5+w,345-H*h*.6,x+W*1.3,345-H*h*.4,x+W,345);c.closePath();c.fill()}for(let j=0;j<3;j++){const q=(t*.9+j/3+i*.23)%1;circ(c,x+Math.sin(t*3+j*4+i)*34,340-H-q*70,4*(1-q),'#ffd23e')}}
   glow(c,1180,250,250,'#ff6a1f',.3+.25*hit);
   
   // two very patient oxen
   for(const[x,k,n]of[[560,'#8a5a3c',0],[690,'#b07a50',1]]){const h=Math.abs(Math.sin(b*Math.PI*.5+n))*5;c.save();c.translate(x,GROUND);for(const u of[-34,-20,22,36])rr(c,u-6,-34,12,34,3,shade(k,-.3));rr(c,-52,-88+h*.4,104,60,24,INK);rr(c,-49,-85+h*.4,98,54,22,k);circ(c,-58,-84+h,25,INK);circ(c,-58,-84+h,22,shade(k,.12));for(const d of[-1,1]){line(c,[[-58+d*18,-98+h],[-58+d*36,-104+h],[-58+d*39,-122+h]],INK,10);line(c,[[-58+d*18,-98+h],[-58+d*36,-104+h],[-58+d*39,-122+h]],'#fff1d6',6);circ(c,-58+d*39,-123+h,4,LED[n+2]);circ(c,-58+d*22,-84+h,8,'#ff3fa4')}c.strokeStyle='#ff3fa4';c.lineWidth=5;c.beginPath();c.arc(-58,-86+h,25,Math.PI*1.08,-.08*Math.PI);c.stroke();ell(c,-58,-72+h,13,9,'#f0c8a4');circ(c,-63,-73+h,2,INK);circ(c,-53,-73+h,2,INK);shades(c,-58,-90+h,32);line(c,[[50,-70],[62+Math.sin(t*3+n)*8,-40]],k,5);c.restore()}
   line(c,[[610,GROUND-54],[930,GROUND-64]],'#5b3d28',9);
   bub(c,cyc(t,4,['Last year\'s burnt down. We\'d only just parked.','The one thing NOT meant to burn. Burnt.','Best burn of the week. Nobody planned it.','New wagon. Same flamethrowers. No lessons.','It was insured as "a shed".','Who\'s Jimmy? EVERYBODY\'S Jimmy.','I said WHOMP, not womp.','Nobody died of dysentery. Yet.','Second floor: bass. First floor: regret.','You have been hit by a drop.','The oxen are union.']),480,600,16)}}});
TOUCH.tutu=(c,v,t)=>{// the parade: everyone is in one, including the dog
  const W=v.x1-v.x0+300;for(let i=0;i<7;i++){const x=v.x0-120+(t*30+i*W/7)%W,y=GROUND-1;if(i%3===2){critter(c,['dog','llama','goat'][i%2],x,y,.95,t+i);tutu(c,x-2,y-23,56,LED[i%5],t)}else{stroll(c,x,y,1.25,1,t,i,'#5a3560');tutu(c,x,y-31,46,LED[(i+2)%5],t+i)}}};
TOUCH.whomp=(c,v,t,b)=>{for(let i=0;i<3;i++){const q=(t*.22+i/3)%1;c.globalAlpha=.3*(1-q);circ(c,1180+(i-1)*150+q*60,300-q*220,24+q*50,'#2a1a2e')}c.globalAlpha=1};
STAGES.push(
{name:'Tutu Tuesday',art:'tutu',song:5,tr:3,g:1,tutu:1,sky:0,dim:'#ffd0e81c',crowd:'#7a3f78',hat:'',line:[15,0,14,1],
 build(a){a.on(1180,640,30,'#b8609a');a.k(1,825,-30);let y=fr(a,'wood',[950,1090],0,112);a.k(9,1020,0);a.b('tutu',985,y,76,40);a.b('tutu',985,y+40,76,40);a.k(3,1055,y);for(let i=0;i<3;i++)a.b('tutu',1190,i*46,150-i*26,46);a.k(0,1190,138);y=fr(a,'truss',[1290,1430],0,112);a.k(13,1360,0);a.b('tutu',1360,y,120,46);a.k(10,1360,y+46)}},
{name:'The Whomp Wagon',art:'whomp',song:4,tr:-3,g:1,nocar:1,sky:3,dim:'#1c08182c',crowd:'#24101f',hat:'sun',line:[3,15,14,5,0],
 build(a){a.mov('wagon',1180,60,520,30);for(const u of[-150,0,150])a.jet(1180+u,486,290,.6,Math.abs(u)/600);
  for(const x of[965,1180,1395])a.b('speaker',x,90,54,110);for(const x of[1072.5,1287.5])a.b('wood',x,200,213,16);a.k(5,1040,90);a.k(3,1108,90);a.k(14,1322,90);a.b('boomer',1254,90,46,46);a.k(2,1010,216);a.k(12,1350,216);a.b('hay',870,0,64,46);a.k(9,870,46)},
 more(a,lv){a.b('exting',1112,216,34,64);if(lv>1)a.b('exting',1158,216,34,64);if(lv>3){a.b('exting',930,0,34,64);a.k(0,1215,216)}if(lv>5)a.b('safe',1290,216,46,46)}});
LINES.arrive.push('Dress code: tulle.','Something is going WHOMP.');
/* The pickle */
LINEUP.push({name:'Pickle',trick:'fires 3 spears straight ahead',wing:['#8fce5a','#d8ff3e'],w:34,h:66,dens:.0052});
{const base=prop;prop=function(c,k,t,beat){if(k!==15)return base(c,k,t,beat);c.save();c.rotate(.12);
  for(const[g,f]of[[2.5,INK],[0,'#5b9a3a']]){c.fillStyle=f;c.beginPath();c.ellipse(-2,-14,16+g,21+g,.12,0,TAU);c.ellipse(1,14,17+g,21+g,-.12,0,TAU);c.fill();rr(c,-16-g,-16,33+g*2,32,8,f)}
  c.globalAlpha=.5;ell(c,-9,-3,3.5,25,'#a5dc6a',.06);c.globalAlpha=1;for(const[x,y]of[[6,-28],[11,-12],[-11,8],[10,12],[-4,22],[7,27],[-9,-26],[1,14]]){circ(c,x,y,3,'#3f7428');circ(c,x-.8,y-.9,1.7,'#9ad662')}
  shades(c,0,-12,34);line(c,[[-6,2],[0,5],[7,1]],INK,2.6);rr(c,-5,-39,10,7,3,INK);rr(c,-3.5,-38,7,5,2,'#3f7428');c.restore()}}
LINES.prop.push(['I\'m kind of a big dill!','Pickle, motherfuckers!','Hydration is mostly brine!','No, that\'s an actual pickle.','Fermented and furious!','Somebody left me in a jar since Tuesday!']);
LINES.spear=['Dill with it!','Spear me the drama!','Kosher this!','That was a bread and butter shot.','Crunch time, bitches!','You\'re in a pickle now.'];
/* The Mayan Worrier, towing Robot Heartburn. Affectionate parody of two famous art cars; drawn from scratch. */
const lattice=(c,x,y,r,k)=>{circ(c,x,y,r+2.5,INK);circ(c,x,y,r,shade(k,-.55));c.strokeStyle=k;c.lineWidth=Math.max(1.4,r*.08);for(let i=0;i<6;i++){const a=i*TAU/6;c.beginPath();c.ellipse(x+Math.cos(a)*r*.46,y+Math.sin(a)*r*.46,r*.5,r*.24,a,0,TAU);c.stroke()}c.beginPath();c.arc(x,y,r*.94,0,TAU);c.stroke();circ(c,x,y,r*.16,'#fff3c0')};
function poser(c,x,y,s,t,n){c.save();c.translate(x,y);c.scale(n%2?-s:s,s);const h=Math.sin(t*4+n*1.7),k=['#cbb591','#1d1a28','#e8dcc6','#6d5a48'][n%4],sk=['#c98f66','#7b4a32','#e8b28e'][n%3],m=n%5;c.rotate(h*.09);
  for(const d of[-1,1])line(c,[[d*4,-22],[d*7+h*2,-10],[d*6,0]],INK,6);
  if(n%2)poly(c,[[-9,-46],[9,-46],[15+h*3,-12],[-15+h*3,-12]],k);else rr(c,-9,-47,18,28,6,k);
  const up=m===0?[[7,-43],[17,-52],[14,-66]]:m===1?[[7,-43],[18,-40],[9,-30]]:m===2?[[7,-43],[16,-56],[4+h*3,-70]]:m===3?[[7,-43],[20,-46],[30,-52+h*3]]:[[7,-43],[13,-34],[17,-24+h*4]];line(c,up,sk,5);line(c,m===2?[[-7,-43],[-16,-56],[-6+h*3,-70]]:[[-7,-43],[-16,-34],[-9,-27]],sk,5);
  if(m===0||m===3){const[u,v]=up[2];rr(c,u-4,v-9,8,14,2,INK);rr(c,u-3,v-8,6,11,1,'#cfefff');if(Math.sin(t*2+n*2)>.97)glow(c,u,v,60,'#ffffff',1)}
  circ(c,0,-56,8.5,sk);shades(c,0,-57,17);if(n%3===0){ell(c,0,-63,17,3.6,k==='#1d1a28'?'#cbb591':'#1d1a28');rr(c,-8,-73,16,10,4,k==='#1d1a28'?'#cbb591':'#1d1a28')}else if(n%3===1){ell(c,0,-65,13,9,LED[n%5]);for(let i=0;i<5;i++)circ(c,-10+i*5,-60,4,shade(LED[n%5],.3))}else circ(c,0,-67,5,'#3a241c');line(c,[[-3,-51.5],[4,-52.5]],INK,1.6);c.restore()}
Object.assign(PIECES,{
 mask(c,b,w,h,x,y,t,beat){const hit=Math.pow(1-beat%1,2),neon=(p,k,q=4)=>{line(c,p,k,q+3);line(c,p,'#fff',q*.35)};
  // crest of tall plates, brow, one enormous worried eye, tusky grille
  for(const[u,a,H]of[[-46,-.42,64],[-22,-.2,86],[6,0,100],[34,.2,86],[58,.42,64]]){c.save();c.translate(u,y+26);c.rotate(a);poly(c,[[-15,0],[15,0],[21,-H],[-21,-H]],INK);poly(c,[[-11,-2],[11,-2],[17,-H+4],[-17,-H+4]],'#8c1420');neon([[-11,-4],[-16,-H+5],[16,-H+5],[11,-4]],'#ff3b2a',3.5);c.restore()}
  poly(c,[[x-2,y+20],[-x+2,y+12],[-x+2,-y],[x+10,-y],[x-16,-y-46],[x-8,y+110]],INK);poly(c,[[x+3,y+25],[-x-3,y+17],[-x-3,-y-5],[x+14,-y-5],[x-10,-y-46],[x-3,y+110]],'#2b1722');
  neon([[x+4,y+30],[-x-8,y+22],[-x-8,y+48],[x+40,y+54],[x+4,y+44]],'#4a5bff',5);
  circ(c,14,y+88,29,INK);circ(c,14,y+88,26,'#ffb52e');circ(c,14,y+88,20,INK);circ(c,14,y+88,15,'#3a6bff');circ(c,14+Math.sin(t*2)*5,y+88,7,'#fff');neon([[-14,y+58],[14,y+68],[46,y+52]],'#ffcf3e',4);
  neon([[x+16,y+62],[x+2,y+118],[x-8,y+136],[x+34,y+138]],'#ffb52e',5);
  rr(c,x+2,-y-62,w*.62,30,6,'#5a1a22');for(let i=0;i<6;i++)rr(c,x+7+i*14,-y-60,10,14+(i%2)*9,2,'#fff1d6');
  for(let i=0;i<5;i++){rr(c,x+12+i*25,-y-24,19,14,2,INK);c.strokeStyle='#52e8ff';c.lineWidth=2;c.strokeRect(x+15+i*25,-y-21,13,8)}
  for(const[u,v,r]of[[52,y+122,15],[58,y+158,13],[34,y+150,9]])lattice(c,u,v,r*(1+.06*hit),'#ffa24a');
  // a bead of sweat. he has concerns.
  const q=(t*.5)%1;ell(c,-32,y+64+q*60,4,7,'#8fe0ff')},
 worrier(c,b,w,h,x,y,t,beat){rr(c,x-6,y,w+12,h+34,8,INK);rr(c,x-2,y+4,w+4,h+26,6,'#2b1722');for(let j=0;j<2;j++)for(let i=0;i<11;i++){const on=(i+j+Math.floor(beat*2))%3;circ(c,x+12+i*23+j*10,y+15+j*20,8,INK);circ(c,x+12+i*23+j*10,y+15+j*20,6,on?'#ff7a2a':'#5a2430')}for(const d of[-70,70]){circ(c,d,46,27,INK);lattice(c,d,46,20,'#ffa24a')}},
 heartbus(c,b,w,h,x,y,t,beat){c.save();c.translate(0,-y+26);c.scale(w/345,(h+26)/210);heartCar(c,0,0,1,t,beat,{heart:0,roof:0,people:0,arms:0,name:'ROBOT HEARTBURN'});c.restore()},
 wireheart(c,b,w,h,x,y,t,beat){const q=w/36*(1+.05*Math.pow(1-beat%1,2)),P=(a,k)=>[16*Math.sin(a)**3*q*k,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*q*k*h/w*1.02-4];for(const[k,W,f]of[[1,9,INK],[1,5,'#ff5a8a'],[.55,3,'#ffb0c8']])line(c,Array.from({length:29},(_,i)=>P(i/28*TAU,k)),f,W);for(let i=0;i<14;i++){const a=i/14*TAU;line(c,[P(a,1),P(a+.4,.55)],'#ffb0c8',1.8)}rr(c,-19,-15,38,24,5,INK);rr(c,-16,-12,32,18,4,'#c3c8d6');for(const d of[-1,1])circ(c,d*8,-5,3.6,'#ff3b2a');line(c,[[-7,2],[7,2]],INK,2)}});
VENUE_ART.worrier={still(c,v){sky(c,v,[[0,'#05040f'],[.6,'#2c0f2a'],[1,'#a83c22']]);strew(c,{...v},80,512,(x,a,q)=>circ(c,x,a*430,1+q*1.3,'#ffffff99'));glow(c,420,740,330,'#ff8a2a',.9);hills(c,v,752,44,'#1f0d1c',513,260);playa(c,v,'#8a3f36','#3e1a24');for(let i=0;i<18;i++)glow(c,v.x0+i*105,752+i%3*5,20,LED[i%5],.6);board(c,440,400,320,140,'#1b1026',['THE FAREWELL TOUR','(NINTH ANNUAL)'],'#ff8a5a')},
 live(c,v,t,b){const hit=Math.pow(1-b%1,2);
  // lasers, because of course
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.27+Math.sin(t*.7+i*.6)*.2,x=1010+i*25,k=i%3===1?'#c44bff':'#38ff6a';line(c,[[x,392],[x+Math.cos(a)*1300,392+Math.sin(a)*1300]],k+'44',9);line(c,[[x,392],[x+Math.cos(a)*1300,392+Math.sin(a)*1300]],k+'cc',2.4)}c.restore();
  // hair of blue neon, swept back
  for(let i=0;i<8;i++){c.strokeStyle='#2f7bff';c.lineWidth=5;c.beginPath();c.moveTo(955,560-i*14);c.bezierCurveTo(1060,470-i*16,1150,560-i*20+Math.sin(t*2+i)*16,1290,470-i*17+Math.sin(t*2.4+i)*22);c.stroke();c.strokeStyle='#d8ecff';c.lineWidth=1.5;c.stroke()}
  // scaffold with two floors of people being seen
  for(const x of[990,1110,1230]){line(c,[[x,GROUND-60],[x,400]],INK,13);line(c,[[x,GROUND-60],[x,400]],'#6a4a58',7)}for(const y of[400,500]){rr(c,972,y,276,13,3,INK);rr(c,975,y+2,270,8,2,'#ff7a2a')}
  for(const x of[978,1068,1152,1242]){line(c,[[x,402],[x+(x-1110)*.12,286]],INK,8);line(c,[[x,402],[x+(x-1110)*.12,286]],'#a8743f',4);const u=x+(x-1110)*.12;for(let j=0;j<4;j++){const q=(t*1.6+j/4+x)%1;glow(c,u+Math.sin(t*8+j+x)*5,284-q*(60+50*hit),30-14*q,j%2?'#ff6a1a':'#ffd23e',1-q)}}
  for(let i=0;i<6;i++)poser(c,1000+i*44,401-Math.abs(Math.sin((b+i*.3)*Math.PI))*6,.98,t,i);for(let i=0;i<5;i++)poser(c,1022+i*44,501-Math.abs(Math.sin((b+i*.4)*Math.PI))*5,.9,t+3,i+6);
  // the tow rope is somebody's scarf
  c.strokeStyle='#ff9ccb';c.lineWidth=8;c.beginPath();c.moveTo(1238,728);c.quadraticCurveTo(1264,756+Math.sin(b*Math.PI)*5,1292,722);c.stroke();
  for(let i=0;i<4;i++)poser(c,1336+i*44,660-Math.abs(Math.sin((b+i*.35)*Math.PI))*6,.92,t+7,i+11);
  bub(c,cyc(t,4,['Film me not noticing you filming.','Sunrise set starts at 11 a.m.','I preferred it before it came back.','Nobody dances here. We network.','This linen has its own agent.','Why is the bus sad? Why is the car sad?','Can you take it again, but candid?']),600,590,17)}};
TOUCH.worrier=(c,v,t,b)=>{for(let i=0;i<7;i++)poser(c,v.x0+60+i*118,GROUND-2-Math.abs(Math.sin((b+i*.2)*Math.PI))*4,.8,t+i,i+2)};
STAGES.push({name:'The Mayan Worrier Tows Robot Heartburn',art:'worrier',song:6,tr:-2,g:1,nocar:1,sky:9,dim:'#0a051428',crowd:'#1a0c18',hat:'phone',line:[5,0,15,4,14,1],
 build(a){a.b('mask',900,0,140,210);a.mov('worrier',1110,60,250,26);for(const x of[1006,1214])a.b('speaker',x,86,40,100);a.b('truss',1110,186,250,16);a.k(9,1070,86);a.k(1,1150,86);a.k(8,1050,202);a.k(7,1160,202);a.mov('heartbus',1400,50,220,90);for(const x of[1316,1484])a.b('speaker',x,140,44,80);a.b('wireheart',1400,140,116,104);a.k(4,1400,244);a.k(6,1484,220)}});
/* Billionaire Camp, second home edition: the desert is now climate controlled. */
const acUnit=(c,x,y,w,h,t,n=1)=>{rr(c,x-3,y-3,w+6,h+6,7,INK);rr(c,x,y,w,h,5,'#eef2f6');rr(c,x,y+h-8,w,8,3,'#c5ced8');const r=Math.min(h*.36,w/n*.36);for(let i=0;i<n;i++){const u=x+w*(i+.5)/n,v=y+h*.46;circ(c,u,v,r+3,INK);circ(c,u,v,r,'#53687c');for(let j=0;j<4;j++){const a=t*13+j*TAU/4;poly(c,[[u,v],[u+Math.cos(a)*r*.9,v+Math.sin(a)*r*.9],[u+Math.cos(a+.6)*r*.9,v+Math.sin(a+.6)*r*.9]],'#b9d3e6')}for(const q of[.45,.75]){c.strokeStyle='#ffffff88';c.lineWidth=1.5;c.beginPath();c.arc(u,v,r*q,0,TAU);c.stroke()}circ(c,u,v,r*.18,'#fff')}circ(c,x+w-8,y+8,2.6,'#46e08a')};
const GOLD='#e8b93e',butler=(c,x,y,t,n,hold)=>{c.save();c.translate(x,y);for(const d of[-1,1])line(c,[[d*4,-20],[d*4,0]],'#16161f',6);rr(c,-10,-50,20,33,5,'#16161f');poly(c,[[-5,-50],[5,-50],[0,-32]],'#fff');rr(c,-4,-49,8,3,1,'#d4283c');line(c,[[8,-44],[20,-46],[24,-56]],'#16161f',5);line(c,[[-8,-44],[-13,-30],[-6,-24]],'#16161f',5);circ(c,0,-59,8.5,['#e8b28e','#a86a48','#7b4a32'][n%3]);line(c,[[-4,-56],[4,-56]],INK,1.6);rr(c,-8,-68,16,5,2,'#2a2028');c.translate(24,-58);hold?.();c.restore()};
Object.assign(PIECES,{
 aircon(c,b,w,h,x,y,t){acUnit(c,x,y,w,h,t);txt(c,'OUTDOOR USE',0,-y-9+7,8,'#5b6b7a')},
 column(c,b,w,h,x,y){rr(c,x-3,y,w+6,h,3,INK);rr(c,x+1,y+8,w-2,h-16,2,'#f7f3ea');for(let i=1;i<4;i++)line(c,[[x+i*w/4,y+12],[x+i*w/4,-y-12]],'#cfc6b4',2);for(const q of[y+2,-y-10])rr(c,x-1,q,w+2,8,2,GOLD)},
 gilt(c,b,w,h,x,y){rr(c,x,y,w,h,3,INK);rr(c,x+2,y+2,w-4,h-4,2,GOLD);rr(c,x+2,y+2,w-4,3,1,'#fff0b0');for(let i=0;i<w/22-1;i++)circ(c,x+14+i*22,2,3,i%3?'#fff6d8':'#ff4f8a')},
 chandelier(c,b,w,h,x,y,t,beat){line(c,[[0,y],[0,-y-14]],INK,8);line(c,[[0,y],[0,-y-14]],GOLD,4);for(const[q,v]of[[.5,4],[.3,-16]]){c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.ellipse(0,v,w*q,9,0,0,Math.PI);c.stroke();c.strokeStyle=GOLD;c.lineWidth=3.5;c.stroke();for(let i=0;i<5;i++){const u=-w*q+i*w*q/2;rr(c,u-2.5,v-12,5,12,1,'#fff');glow(c,u,v-16,15,'#ffd98a',.9);poly(c,[[u-4,v+9],[u+4,v+9],[u,v+22]],i%2?'#dff6ff':'#ffd1e8')}}poly(c,[[-7,-y-14],[7,-y-14],[0,-y+4]],'#dff6ff')},
 goldloo(c,b,w,h,x,y,t){rr(c,x+w*.55,y,w*.45,h*.55,4,INK);rr(c,x+w*.55+2,y+2,w*.45-4,h*.55-4,3,GOLD);poly(c,[[x-2,y+h*.4],[-x,y+h*.4],[-x-6,y+h*.72],[-x-8,-y],[x+10,-y],[x+12,y+h*.72]],INK);poly(c,[[x+2,y+h*.46],[-x-3,y+h*.46],[-x-9,y+h*.7],[-x-11,-y-2],[x+13,-y-2],[x+15,y+h*.7]],GOLD);rr(c,x,y+h*.36,w*.72,6,3,'#fff0b0');const q=Math.abs(Math.sin(t*2));glow(c,x+10,y+8,16*q,'#ffffff',q)},
 swan(c,b,w,h,x,y,t){const k='#c9f1ff';c.lineCap='round';for(const[f,o]of[[INK,3],[k,0]]){ell(c,4,h*.2,w*.42+o,h*.24+o,f);c.strokeStyle=f;c.lineWidth=11+o*2;c.beginPath();c.moveTo(-w*.28,h*.18);c.bezierCurveTo(-w*.6,-h*.1,-w*.1,-h*.2,-w*.24,-h*.4);c.stroke();circ(c,-w*.27,-h*.38,8+o,f);poly(c,[[0,h*.2],[w*.46+o,-h*.26-o],[w*.44+o,h*.24]],f)}poly(c,[[-w*.36,-h*.4],[-w*.52,-h*.32],[-w*.35,-h*.31]],GOLD);circ(c,-w*.29,-h*.4,1.8,INK);line(c,[[8,h*.12],[w*.36,-h*.1]],'#fff',3);const q=(t*.6)%1;ell(c,-w*.4,-h*.2+q*h*.6,2.4,4,'#8fe0ff');rr(c,x+4,-y-6,w-8,6,2,GOLD)},
 coupe(c,b,w,h,x,y,t){for(let r=0;r<4;r++)for(let i=0;i<=r;i++){const u=(i-r/2)*w/4.2,v=y+4+r*h/4;c.fillStyle='#ffe9a0';c.strokeStyle=INK;c.lineWidth=1.8;c.beginPath();c.arc(u,v,w/9,0,Math.PI);c.closePath();c.fill();c.stroke();line(c,[[u,v+w/9],[u,v+h/4-4]],INK,1.8);circ(c,u+Math.sin(t*4+i)*2,v+2,1,'#fff')}},
 piano(c,b,w,h,x,y,t){for(const u of[x+10,-x-10])rr(c,u-4,y+h*.6,8,h*.4,2,INK);rr(c,x,y+h*.28,w,h*.42,6,INK);rr(c,x+3,y+h*.28+3,w-6,h*.42-6,4,'#fbf7ee');rr(c,x+5,y+h*.5,w*.5,7,1,'#fff');for(let i=0;i<9;i++)rr(c,x+7+i*w*.054,y+h*.5,2.6,4.5,0,INK);poly(c,[[x+w*.2,y+h*.28],[-x-4,y-6],[-x,y+h*.28]],INK);for(let i=0;i<9;i++)circ(c,x+w*.42+i*5,y+h*.24-(i%2)*4,4,'#1d1a28');txt(c,'CAVIAR',w*.24,y+h*.58,9,GOLD)}});
VENUE_ART.rich={still(c,v){sky(c,v,[[0,'#3f8fd0'],[.6,'#ffd9a0'],[1,'#fff0c8']]);hills(c,v,745,64,'#c99a78',81,260);playa(c,v,'#f0dab0','#b8945e');
  // a lawn. here.
  rr(c,v.x0,GROUND-5,1110-v.x0,11,0,'#4fb04f');for(let x=v.x0;x<1100;x+=9)line(c,[[x,GROUND-3],[x+3,GROUND-11]],'#6fd06a',2);
  // the yacht, 400 miles from the sea
  poly(c,[[352,650],[840,632],[790,775],[420,775]],INK);poly(c,[[362,656],[828,639],[784,770],[426,770]],'#ffffff');poly(c,[[392,712],[806,702],[798,722],[402,730]],'#1d3f6b');rr(c,440,590,300,62,10,INK);rr(c,444,594,292,58,8,'#f7f3ea');rr(c,490,536,190,56,10,INK);rr(c,494,540,182,52,8,'#fff');for(let i=0;i<6;i++)rr(c,458+i*46,606,34,24,5,'#2b5876');for(let i=0;i<3;i++)rr(c,508+i*54,552,42,24,5,'#2b5876');line(c,[[586,536],[586,470]],GOLD,6);txt(c,'TAX RESIDENCE',694,688,21,'#b98a1c');for(const u of[450,600,750])poly(c,[[u-20,GROUND],[u+20,GROUND],[u+8,770],[u-8,770]],'#8a5a3b');
  // the wall of cold
  rr(c,1448,286,166,GROUND-286,4,'#5c6676');for(const x of[1452,1606])line(c,[[x,280],[x,GROUND]],INK,8);
  },
 live(c,v,t,b){
  for(let j=0;j<5;j++)acUnit(c,1460,298+j*98,142,84,t+j,2);
  {const g=c.createLinearGradient(1450,0,930,0);g.addColorStop(0,'#8fdcffcc');g.addColorStop(1,'#8fdcff00');c.fillStyle=g;c.fillRect(930,v.y0,520,GROUND-v.y0);c.fillRect(1450,v.y0,v.x1-1450,286-v.y0)}
  for(let i=0;i<20;i++){const q=(t*.35+i*.137)%1,y=320+(i*97)%450;c.globalAlpha=Math.sin(q*Math.PI)*.9;c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();for(let u=0;u<6;u++)c.lineTo(1440-q*420-u*15,y+Math.sin(t*4+u+i)*6);c.stroke()}
  for(let i=0;i<34;i++){const q=(t*.13+i*.093)%1,x=1430-((i*83)%470)-q*50;c.globalAlpha=.9*Math.sin(q*Math.PI);circ(c,x,300+q*490,3+i%3,'#fff')}c.globalAlpha=1;
  sign(c,1330,300,206,62,'OUTDOORS: 17\u00b0C','#0f2436','#7dffea',21);
  // helicopter, delivering one lime
  const hx=640+Math.sin(t*.35)*190,hy=215+Math.sin(t*1.3)*9;line(c,[[hx,hy+30],[hx+Math.sin(t)*9,hy+130]],INK,2.5);circ(c,hx+Math.sin(t)*9,hy+140,13,INK);circ(c,hx+Math.sin(t)*9,hy+140,10.5,'#8fdc3a');rr(c,hx-140,hy-9,104,13,5,INK);rr(c,hx-137,hy-6,98,7,3,GOLD);ell(c,hx,hy,55,33,INK);ell(c,hx,hy,51,29,GOLD);c.fillStyle='#bfe9ff';c.beginPath();c.ellipse(hx+20,hy-3,26,18,0,0,TAU);c.fill();line(c,[[hx,hy-30],[hx,hy-46]],INK,6);c.globalAlpha=.55;ell(c,hx,hy-47,108*Math.abs(Math.cos(t*19))+14,4,INK);c.globalAlpha=1;line(c,[[hx-138,hy-24],[hx-138,hy+18]],INK,5);txt(c,'LIME 1 OF 1',hx-4,hy+20,12,INK);
  // hot tub on the yacht, with its own smaller yacht
  rr(c,700,612,96,32,8,'#c9a13e');ell(c,748,614,45,8,'#7dd8f0');const r=Math.sin(t)*16;poly(c,[[730+r,604],[768+r,604],[760+r,614],[737+r,614]],'#fff');line(c,[[749+r,604],[749+r,588]],GOLD,2.5);
  bub(c,cyc(t,4,['We are roughing it.','The sand was imported. From a better desert.','Someone turn the outside down.','Radical self-reliance! ...Marcus, my water.','The staff are gifting. Contractually.','My yurt has a wine cellar.','Is the sun included?','We flew in the silence.']),600,505,18)}};
TOUCH.rich=(c,v,t,b)=>{
  // hoovering the desert, forever
  const x=720+Math.sin(t*.9)*46;butler(c,x,GROUND-2,t,1);line(c,[[x+22,GROUND-54],[x+44,GROUND-8]],INK,5);rr(c,x+34,GROUND-13,28,11,3,'#d4283c');
  // shade and a cold drink for the cactus
  rr(c,520,GROUND-66,20,64,10,'#3f9a52');for(const d of[-1,1])line(c,[[530,GROUND-34],[530+d*20,GROUND-36],[530+d*20,GROUND-52]],'#3f9a52',9);shades(c,530,GROUND-54,20);butler(c,470,GROUND-2,t,0,()=>{line(c,[[0,8],[14,-44]],GOLD,3);c.fillStyle='#d4283c';c.beginPath();c.arc(36,-40,46,Math.PI,TAU);c.fill();for(let i=0;i<4;i++)circ(c,-2+i*25,-40,3.5,GOLD)});
  // velvet-roped golden potty with an attendant
  rr(c,366,GROUND-122,64,122,6,INK);rr(c,369,GROUND-119,58,117,5,GOLD);rr(c,378,GROUND-104,40,96,3,'#fff0b0');txt(c,'VVIPEE',398,GROUND-84,12,'#8a5a1a');circ(c,411,GROUND-52,3,INK);glow(c,398,GROUND-110,50*Math.abs(Math.sin(t*1.4)),'#ffffff',.6);
  critter(c,'penguin',618+Math.sin(t*.5)*16,GROUND-3,.95,t);critter(c,'penguin',660+Math.sin(t*.5)*16,GROUND-3,.75,t+1)};
{const s=STAGES.find(s=>s.art==='rich');Object.assign(s,{name:'Billionaire Camp (Outdoor Air Con)',dim:'#2a1a1c10',crowd:'#6b4a3a',nocar:1,sky:9,line:[7,8,14,5,9,1],
 build(a){a.b('aircon',850,0,92,68);a.fan(850,72,110,330,0,-.028);a.on(1180,520,40,'#f2ead8');a.hang('chandelier',1010,60,190,104,70);a.hang('chandelier',1336,60,176,104,70);for(const x of[960,1090,1270,1400])a.b('column',x,0,26,100);a.b('gilt',1025,100,172,18);a.b('gilt',1335,100,172,18);a.b('gilt',1180,118,172,16);a.k(9,1025,0);a.k(1,1150,0);a.b('goldloo',1214,0,48,58);a.k(9,1335,0);a.b('couch',1015,118,90,42);a.k(1,1015,160);a.b('piano',1345,118,108,56);a.k(10,1345,174);a.b('swan',1146,134,78,72);a.b('coupe',1224,134,52,62)}})}
/* A buzzkill's tutu: wide enough to go round a square person */
function grumpTutu(c,kind,t){const k=['#ff7ad0','#7dffea','#d8ff3e','#a06bff','#ffffff'][kind%5];for(let j=2;j>=0;j--){const W=36+j*8,q=15+j*4;for(const[o,f]of j===2?[[2.6,INK],[0,shade(k,-.14)]]:[[0,j?k:shade(k,.4)]]){c.fillStyle=f;c.beginPath();c.moveTo(-28-o,14-o);c.lineTo(28+o,14-o);c.lineTo(W+o,14+q*.75);for(let i=0;i<9;i++){const u=W+o-(i+1)*2*(W+o)/9;c.quadraticCurveTo(u+(W+o)/9,14+q+o+Math.sin(t*4+i+j)*1.6+5,u,14+q*.75)}c.closePath();c.fill()}}
  rr(c,-31,10.5,62,8,3,INK);rr(c,-29,12,58,5,2,'#fff');for(const d of[-1,1])poly(c,[[0,14.5],[d*11,8],[d*11,21]],'#ffd23e');circ(c,0,14.5,3,INK);for(let i=0;i<7;i++)circ(c,-30+i*10,26+(i%2)*4,1.8,'#fff')}
/* Bubbles and Bass: champagne, shade, and grown men in very small shorts */
function fizzBoy(c,x,y,s,t,n,beat,job){c.save();c.translate(x,y);c.scale(n%2?-s:s,s);const S=['#e0a878','#a0683f','#f0c3a0','#c98a5c','#7d4e35'][n%5],K=LED[(n*2+1)%5],b=Math.abs(Math.sin((beat+n*.3)*Math.PI))*4,h=Math.sin(beat*Math.PI+n)*3.5,H=['#3a241c','#1a1420','#c9853a','#6b6470','#1a1420'][n%5],L=(p,w)=>{line(c,p,INK,w+3);line(c,p,S,w)};
  for(const d of[-1,1]){L([[d*7+h,-40-b],[d*10+h*.4,-20],[d*9,-6]],9);rr(c,d*9-7,-15,15,15,4,INK);rr(c,d*9-5.5,-13.5,12,11,3,n%2?'#fff':'#2a1a30');line(c,[[d*9-5,-15],[d*9+6,-15]],K,3.4)}
  c.translate(h,-b);
  L([[-15,-82],[-25,-68],[-15,-56]],8);
  poly(c,[[-21,-90],[21,-90],[14,-48],[-14,-48]],INK);poly(c,[[-18.5,-88],[18.5,-88],[12,-46],[-12,-46]],S);const D=shade(S,-.25);for(const d of[-1,1]){c.strokeStyle=D;c.lineWidth=1.8;c.beginPath();c.arc(d*8,-78,7.5,.3,Math.PI-.3);c.stroke()}line(c,[[0,-74],[0,-52]],D,1.5);for(const v of[-65,-58])line(c,[[-6,v],[6,v]],D,1.4);if(n%2===0)for(let i=0;i<9;i++)circ(c,-7+(i*5)%15,-82+(i%3)*4,1.3,H);
  // the shorts. there is not a lot to say.
  poly(c,[[-15,-53],[15,-53],[18,-34],[3,-34],[0,-39],[-3,-34],[-18,-34]],INK);poly(c,[[-13,-51],[13,-51],[15.5,-36],[4,-36],[0,-42],[-4,-36],[-15.5,-36]],K);rr(c,-13.5,-53,27,4,1,'#fff');for(let i=0;i<4;i++){const q=Math.abs(Math.sin(t*3+i*1.9));circ(c,-9+i*6,-45+(i%2)*3,1.6*q,'#fff')}
  // bow tie, face, proper adult moustache
  rr(c,-5,-97,10,8,2,S);poly(c,[[0,-92],[-9,-97],[-9,-87]],K);poly(c,[[0,-92],[9,-97],[9,-87]],K);circ(c,0,-92,2.2,INK);ell(c,0,-108,13,14.5,INK);ell(c,0,-108,11,12.5,S);
  c.fillStyle=H;c.beginPath();c.ellipse(0,-114.5,10.4,7,0,Math.PI,TAU);c.fill();if(n%3===1){c.beginPath();c.ellipse(0,-99.5,8,5.5,0,0,Math.PI);c.fill()}shades(c,0,-109.5,18);for(const d of[-1,1])ell(c,d*3.4,-103.4,4,1.7,H,d*.25);c.fillStyle='#fff';c.beginPath();c.arc(0,-101.6,3.6,0,Math.PI);c.fill();if(n%4===2){ell(c,0,-119,20,4,K);rr(c,-9,-129,18,11,4,K)}
  // service
  if(job==='pour'){L([[15,-82],[28,-88],[36,-98]],8);c.save();c.translate(37,-100);c.rotate(1.9);rr(c,-6,-10,12,28,4,INK);rr(c,-4.5,-8.5,9,25,3,'#2f6b45');rr(c,-3,-24,6,16,2,'#e8b93e');rr(c,-4.5,0,9,8,0,'#fff3c0');c.restore();for(let i=0;i<7;i++){const q=(t*1.8+i/7)%1;circ(c,60+q*5,-92+q*62,2.6,'#ffe9a0')}}
  else{L([[15,-82],[27,-84],[30,-98]],8);ell(c,34,-101,25,5,INK);ell(c,34,-102,23,3.6,'#dfe3ee');for(let i=0;i<4;i++){const u=17+i*11;line(c,[[u,-104],[u,-111]],INK,1.6);rr(c,u-3.6,-126,7.2,16,2.5,INK);rr(c,u-2.4,-122,4.8,11,1.6,'#ffe08a');circ(c,u,-128-((t*14+i*7)%14),1.4,'#fff')}}
  c.restore()}
Object.assign(PIECES,{magnum(c,b,w,h,x,y,t){rr(c,x,y+h*.34,w,h*.66,9,INK);poly(c,[[x+1,y+h*.42],[-w*.2,y+h*.2],[-w*.2,y+4],[w*.2,y+4],[w*.2,y+h*.2],[-x-1,y+h*.42]],INK);rr(c,x+2.5,y+h*.37,w-5,h*.6,7,'#2f6b45');poly(c,[[x+4,y+h*.43],[-w*.14,y+h*.2],[w*.14,y+h*.2],[-x-4,y+h*.43]],'#2f6b45');rr(c,-w*.2,y+3,w*.4,h*.2,3,'#e8b93e');circ(c,0,y+3,w*.2,'#c98a4a');rr(c,x+3,y+h*.52,w-6,h*.28,2,'#fff3c0');txt(c,'FIZZ',0,y+h*.7,w*.3,'#d4145a');line(c,[[x+8,y+h*.45],[x+8,-y-8]],'#6fae84',3)}});
VENUE_ART.bubbles={still(c,v){sky(c,v,[[0,'#4fb6e6'],[.6,'#ffe2a8'],[1,'#fff3cf']]);circ(c,250,140,70,'#fff');glow(c,250,140,330,'#fff6c0',1);hills(c,v,748,60,'#d3a57f',611,250);playa(c,v,'#f3dcb0','#c29a68');
  c.globalAlpha=.2;poly(c,[[v.x0,GROUND],[v.x1,GROUND],[v.x1,GROUND+70],[v.x0,GROUND+40]],'#5a2a6a');c.globalAlpha=1;
  // the bass half of the arrangement
  for(const x of[356,820])for(let j=0;j<3;j++){rr(c,x-46,GROUND-96-j*98,92,94,6,INK);rr(c,x-42,GROUND-92-j*98,84,86,5,'#3a2a5c');circ(c,x,GROUND-49-j*98,34,INK);circ(c,x,GROUND-49-j*98,28,'#ff5aa8');circ(c,x,GROUND-49-j*98,11,INK)}
  // the bar
  rr(c,420,GROUND-74,336,74,5,INK);rr(c,424,GROUND-70,328,68,4,'#fff');for(let i=0;i<8;i++)rr(c,424+i*41,GROUND-70,20,68,0,'#ff9fcf');rr(c,410,GROUND-84,356,14,4,INK);rr(c,413,GROUND-81,350,8,3,'#e8b93e')},
 live(c,v,t,b,hot){const hit=Math.pow(1-b%1,2);
  for(const x of[356,820])for(let j=0;j<3;j++){c.globalAlpha=.7*hit;c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(x,GROUND-49-j*98,30+hit*9,0,TAU);c.stroke()}c.globalAlpha=1;
  // the shade structure: stretched sails, poles, guy ropes, a breeze
  const W=v.x1-v.x0,P=[v.x0-20,330,870,1530,v.x1+60];for(const x of[330,870,1530]){line(c,[[x,GROUND],[x,176]],INK,17);line(c,[[x,GROUND],[x,176]],'#f7f3ea',10);for(let i=0;i<9;i++)line(c,[[x-5,240+i*62],[x+5,220+i*62]],'#ff5aa8',7)}
  for(let i=0;i<4;i++){const x0=P[i],x1=P[i+1],y0=i%2?176:206,y1=i%2?206:176,m=(x0+x1)/2,s=Math.sin(t*1.3+i)*7,n=8;for(const[o,f]of[[4,INK],[0,i%2?'#ff7ac0':'#7de3ea']]){c.fillStyle=f;c.beginPath();c.moveTo(x0-o,y0-o-34);c.quadraticCurveTo(m,150+s-o,x1+o,y1-o-34);c.lineTo(x1+o,y1+o+24);for(let j=1;j<=n;j++){const u=1-j/n,x=x0+(x1-x0)*u,y=y1+(y0-y1)*u+24+Math.sin(u*Math.PI)*36+s*Math.sin(u*Math.PI);c.quadraticCurveTo(x+(x1-x0)/n/2,y+26+o,x,y+o)}c.closePath();c.fill()}
   c.save();c.globalAlpha=.32;for(let j=1;j<n;j+=2)poly(c,[[x0+(x1-x0)*j/n,152+s*.5],[x0+(x1-x0)*(j+1)/n,152+s*.5],[x0+(x1-x0)*(j+1)/n,214],[x0+(x1-x0)*j/n,214]],'#fff');c.restore()}
  sign(c,590,300,384,74,'BUBBLES & BASS','#ff3f9c','#fff',43);sign(c,590,382,300,30,'SHIRTS: NO. SHORTS: BARELY.','#fff',INK,15);
  // staff
  for(let i=0;i<3;i++)fizzBoy(c,470+i*112,GROUND-82,.92,t+i,i,b,i===1?'pour':0);
  // the coupe tower on the bar never empties, nobody asks
  for(let i=0;i<30;i++){const q=(t*.11+i*.137)%1,x=v.x0+((i*211)%W)+Math.sin(t*1.2+i)*18,y=GROUND-q*560,r=5+(i%5)*4;c.globalAlpha=.75*Math.min(1,(1-q)*5);c.strokeStyle='#fff';c.lineWidth=2.4;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();circ(c,x-r*.35,y-r*.35,r*.2,'#fff')}c.globalAlpha=1;
  bub(c,cyc(t,4,['Hold out your cup, gorgeous.','Hydration? Babe, it is 88% water.','These shorts were a gift. To everyone.','It is 2 p.m. You are behind.','You brought your own cup? MARRY ME.','A mimosa is champagne with a chaperone.','Dolores. That is your ninth.','I have a mortgage and a trampoline.']),640,470,18)}};
TOUCH.bubbles=(c,v,t,b)=>{for(let i=0;i<3;i++){const x=[398,560,690][i]+Math.sin(t*.45+i*2)*26;fizzBoy(c,x,GROUND+1,.98,t+i*3,i+3,b,i===2?'pour':0)}};
LINES.arrive.push('Bring a cup. Shirts are confiscated.');
STAGES.push({name:'Bubbles and Bass',art:'bubbles',song:3,tr:4,g:1,nocar:1,sky:9,dim:'#fff0f810',crowd:'#7a3a6a',hat:'',line:[8,0,15,11,14,5],
 build(a){a.sub(1470,110);const y=fr(a,'wood',[900,1060,1220,1380],0,150,'canopy',18);a.k(8,950,0);a.b('coupe',1014,0,52,66);a.b('speaker',1140,0,70,74);a.k(12,1140,74);a.k(9,1270,0);a.b('magnum',1334,0,36,104);a.k(1,970,y);a.b('magnum',1050,y,38,110);a.b('coupe',1140,y,64,78);a.b('magnum',1230,y,38,110);a.k(4,1310,y)}});
