'use strict';
/* Nine more venues. Each has a static backdrop (still) and a moving layer (live). */
const cloud=(c,x,y,s,f)=>{for(const[a,b,r]of[[0,0,30],[34,-14,38],[74,-4,32],[40,10,36]])circ(c,x+a*s,y+b*s,r*s,f)};
const palm=(c,x,h,t)=>{const s=Math.sin(t*.9+x)*8;c.strokeStyle='#8a5a3b';c.lineWidth=15;c.beginPath();c.moveTo(x,GROUND);c.quadraticCurveTo(x+22,GROUND-h*.5,x+s,GROUND-h);c.stroke();for(let i=0;i<9;i++)petal(c,x+s,GROUND-h,-Math.PI*1.12+i*.31+Math.sin(t+i)*.04,100-Math.abs(i-4)*4,13,i%2?'#1f9a63':'#2fbf7b');for(const d of[-9,8])circ(c,x+s+d,GROUND-h+8,8,'#6d4226')};
const bunting=(c,x0,y0,x1,y1,t,n=14)=>{const P=i=>[x0+(x1-x0)*i/n,y0+(y1-y0)*i/n+Math.sin(i/n*Math.PI)*46];line(c,Array.from({length:n+1},(_,i)=>P(i)),'#ffffffcc',2);for(let i=0;i<n;i++){const[a,b]=P(i+.5),w=Math.sin(t*3+i)*4;poly(c,[[a-10,b],[a+10,b],[a+w,b+24]],LED[i%5])}};
const bulbs=(c,x0,y0,x1,y1,b,n=16)=>{for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n+Math.sin(i/n*Math.PI)*40,on=(i+Math.floor(b))%2;circ(c,x,y,4,on?'#fff3c4':'#c98a3e');if(on)glow(c,x,y,17,'#ffcf6b',.7)}};
const bigTop=(c,x,w,h,a,b)=>{const y=GROUND-h*.55;for(let i=0;i<8;i++){const u=x-w/2+i*w/8;poly(c,[[u,y],[u+w/8,y],[u+w/8,GROUND],[u,GROUND]],i%2?a:b);poly(c,[[u-(i<4?6:0),y],[u+w/8+(i>3?6:0),y],[x,GROUND-h]],i%2?a:b);circ(c,u+w/16,y,w/16,i%2?a:b)}line(c,[[x,GROUND-h],[x,GROUND-h-34]],'#fff',3);poly(c,[[x,GROUND-h-34],[x+30,GROUND-h-25],[x,GROUND-h-16]],LED[0])};
const wide=(c,v,y,h,f)=>{c.fillStyle=f;c.fillRect(v.x0,y,v.x1-v.x0,h)};
const hills=(c,v,y,h,f,seed,step=130)=>{const r=rng(seed);c.fillStyle=f;c.beginPath();c.moveTo(v.x0-60,GROUND);let x=v.x0-60,py=y;c.lineTo(x,y);while(x<v.x1+step){const ny=y-r()*h;c.quadraticCurveTo(x+step*.5,Math.min(py,ny)-h*.35,x+step,ny);x+=step;py=ny}c.lineTo(x,GROUND);c.fill()};

const NEW={
camp:{still(c,v){sky(c,v,[[0,'#5fb9e6'],[.6,'#bfe8ef'],[1,'#fff0c9']]);circ(c,1330,210,62,'#fff6cf');hills(c,v,640,70,'#d9b8a0',3,210);hills(c,v,700,60,'#e2c79c',8,170);
    const r=rng(12);for(let i=0;i<34;i++){const y=690+(i%4)*24,s=.5+(i%4)*.17,x=v.x0+((i*173)%(v.x1-v.x0)),k=['#ff6f91','#ffd23e','#5b8def','#ff914d','#9a6bff','#ffffff'][i%6];poly(c,[[x-46*s,y],[x,y-52*s],[x+46*s,y]],k);poly(c,[[x-12*s,y],[x,y-46*s],[x+12*s,y]],shade(k,-.35))}
    rr(c,80,664,190,96,12,'#fff4e0');rr(c,80,704,190,14,0,'#ff6f91');rr(c,104,678,50,24,4,'#7fc7e0');rr(c,176,678,34,24,4,'#7fc7e0');for(const x of[120,226])circ(c,x,762,17,'#2a2a38');
    playa(c,v,'#e6cfa8','#b8916a');for(let i=0;i<14;i++)rr(c,v.x0+r()*(v.x1-v.x0),GROUND+14+r()*40,12,7,3,LED[i%5])},
  live(c,v,t,b){for(let i=0;i<5;i++)cloud(c,v.x0+((i*390+t*9)%(v.x1-v.x0+260))-160,110+i%3*70,1.1+i%2*.4,'#ffffffd8');for(const[x,h]of[[430,330],[760,410],[1500,370]])line(c,[[x,GROUND],[x,GROUND-h]],'#eef4f2',7);bunting(c,430,470,760,390,t);bunting(c,760,390,1500,430,t,30);
    for(const[x,h,k]of[[430,330,0],[1500,370,3]]){const w=Math.sin(t*3+x)*8;c.fillStyle=LED[k];c.beginPath();c.moveTo(x,GROUND-h);c.bezierCurveTo(x+40,GROUND-h-20+w,x+70,GROUND-h+20-w,x+115,GROUND-h+w);c.lineTo(x+115,GROUND-h+60+w);c.bezierCurveTo(x+70,GROUND-h+80-w,x+40,GROUND-h+40+w,x,GROUND-h+60);c.fill()}
    for(let i=0;i<7;i++){const q=(t*.12+i/7)%1;c.globalAlpha=.28*(1-q);circ(c,560+Math.sin(q*7+i)*24,690-q*330,14+q*36,'#fff')}c.globalAlpha=1}},
midway:{still(c,v){sky(c,v,[[0,'#04202f'],[.5,'#0d5862'],[.85,'#e58b4b'],[1,'#ffc777']]);stars(c,v,90,300);
    c.strokeStyle='#0a3944';c.lineWidth=11;c.beginPath();c.moveTo(v.x0,560);c.bezierCurveTo(100,200,260,240,360,560);c.bezierCurveTo(440,760,560,560,640,470);c.stroke();for(let x=v.x0+20;x<640;x+=44)line(c,[[x,GROUND],[x+10,620]],'#0a3944',4);
    bigTop(c,560,300,280,'#e23d4f','#fff1da');bigTop(c,1500,280,230,'#1c8f8a','#fff1da');playa(c,v,'#c99a78','#5a3a3c');for(let i=0,x=v.x0;x<v.x1;x+=54,i++)rr(c,x,GROUND+10+(i%2)*14,46,5,2,'#5e3a30')},
  live(c,v,t,b){bulbs(c,v.x0,250,620,330,b*2,22);bulbs(c,620,330,1080,130,b*2,16);bulbs(c,1080,130,v.x1,320,b*2,18);
    c.save();c.translate(790,GROUND);rr(c,-105,-30,210,30,6,'#a02c5a');for(let i=0;i<6;i++){const a=t*.7+i*TAU/6,x=Math.sin(a)*84,z=Math.cos(a);line(c,[[x,-30],[x,-150]],'#ffd98a',4);if(z>-.4){const y=-84+Math.sin(t*3+i*2)*12,k=i%2?'#ffffff':'#ffb7d5';c.fillStyle=k;c.beginPath();c.ellipse(x,y,20,10,0,0,TAU);c.fill();line(c,[[x+14,y-4],[x+22,y-22]],k,8)}}for(let i=0;i<8;i++)poly(c,[[-116+i*29,-150],[-87+i*29,-150],[0,-220]],i%2?'#ffd23e':'#e23d7e');c.restore()}},
ship:{still(c,v){sky(c,v,[[0,'#120a2c'],[.45,'#4a2354'],[.8,'#b0564a'],[1,'#e59a5a']]);stars(c,v,120,360);circ(c,420,210,92,'#ffe2b8');circ(c,396,190,14,'#f1c793');circ(c,446,238,20,'#f1c793');hills(c,v,720,110,'#7a3a4a',14,260);hills(c,v,770,60,'#5b2a42',5,200);
    for(const[x,h]of[[620,190],[1500,150]]){poly(c,[[x-h*.7,GROUND],[x,GROUND-h],[x+h*.7,GROUND]],'#2a1438');for(let i=1;i<4;i++)line(c,[[x-h*.7*i/4,GROUND-h+h*i/4],[x+h*.7*i/4,GROUND-h+h*i/4]],LED[i],4);line(c,[[x-h*.7,GROUND],[x,GROUND-h],[x+h*.7,GROUND]],'#7dffea',4)}floor(c,v,'#a96848','#5e3040')},
  live(c,v,t,b){const p=1-b%1;for(let i=0;i<7;i++){const x=v.x0+90+i*230,h=150+i*67%130,s=Math.sin(t+i)*10,k=LED[i%5];c.strokeStyle='#3b7d5c';c.lineWidth=6;c.beginPath();c.moveTo(x,GROUND);c.quadraticCurveTo(x+s*2,GROUND-h/2,x+s,GROUND-h);c.stroke();for(let j=0;j<7;j++)petal(c,x+s,GROUND-h,j*TAU/7+t*.2,34+p*6,9,k);circ(c,x+s,GROUND-h,9,'#fff3c4');glow(c,x+s,GROUND-h,80,k,.45)}
    for(let i=0;i<16;i++){const x=v.x0+((i*197+t*(70+i%4*22))%(v.x1-v.x0+500))-250;c.globalAlpha=.1;c.fillStyle='#ffd6a0';c.beginPath();c.ellipse(x,430+(i*83%370),260,24+i%3*14,-.04,0,TAU);c.fill()}c.globalAlpha=1}},
pool:{still(c,v){sky(c,v,[[0,'#1fa9e0'],[.7,'#9fe6f2'],[1,'#fdf6d8']]);circ(c,260,170,64,'#fffbe0');wide(c,v,690,110,'#2fb6c9');
    for(const[x,w,h,k]of[[500,250,470,'#ffc2cf'],[742,210,360,'#fff3df'],[1390,280,520,'#ffe08a']]){rr(c,x,GROUND-h,w,h,10,k);for(let y=GROUND-h+28;y<GROUND-60;y+=56)for(let i=0;i<w/52-1;i++){rr(c,x+18+i*52,y,32,34,16,'#3f8fb0');rr(c,x+13+i*52,y+27,42,9,3,'#fff')}}
    c.save();c.font='800 34px "Avenir Next",sans-serif';c.fillStyle='#e23d7e';c.textAlign='center';c.fillText('HOTEL REGRET',625,GROUND-486);c.restore();floor(c,v,'#ffeec9','#eebf8d');for(let x=v.x0;x<v.x1;x+=64)line(c,[[x,GROUND+2],[x-20,900]],'#e2b685',2)},
  live(c,v,t,b){for(let i=0;i<4;i++)cloud(c,v.x0+((i*470+t*7)%(v.x1-v.x0+260))-160,120+i%2*80,1.2,'#fff');for(let i=0;i<9;i++){const x=v.x0+i*210+Math.sin(t+i)*20,y=716+i%3*22;line(c,[[x,y],[x+80,y]],'#bdf4f0',4)}palm(c,440,330,t);palm(c,1330,420,t+1);palm(c,60,300,t+2);
    for(const[x,k]of[[560,'#ff6f91'],[720,'#ffd23e']]){line(c,[[x,GROUND],[x,GROUND-120]],'#fff',6);for(let i=0;i<6;i++)poly(c,[[x-72+i*24,GROUND-110],[x-48+i*24,GROUND-110],[x,GROUND-162]],i%2?'#fff':k)}}},
warehouse:{still(c,v){wide(c,v,v.y0,GROUND-v.y0,'#331a22');const r=rng(4);let row=0;for(let y=v.y0;y<GROUND;y+=24,row++)for(let x=v.x0-30+(row%2)*28;x<v.x1;x+=56)rr(c,x,y,53,21,2,['#4a252b','#52292e','#43222a','#5b3032'][r()*4|0]);
    for(let i=0;i<5;i++){const x=v.x0+70+i*(v.x1-v.x0)/5;rr(c,x,250,170,250,6,'#150d14');for(let a=0;a<4;a++)for(let d=0;d<5;d++)rr(c,x+9+a*39,259+d*47,34,42,2,r()>.25?'#2f7f62':'#1d4b46')}
    for(const x of[v.x0+20,640,1540])rr(c,x,v.y0,46,GROUND-v.y0,2,'#22151d');wide(c,v,150,26,'#7b7f8c');wide(c,v,192,14,'#b0563e');for(let x=v.x0;x<v.x1;x+=120)rr(c,x,144,12,38,2,'#565a66');wide(c,v,GROUND-70,70,'#241821');floor(c,v,'#4a4450','#201a26');for(let x=v.x0;x<v.x1;x+=80)poly(c,[[x,GROUND],[x+40,GROUND],[x+26,GROUND+12],[x-14,GROUND+12]],'#f2c230')},
  live(c,v,t,b,hot){const p=1-b%1;for(let i=0;i<9;i++){const x=v.x0+40+i*(v.x1-v.x0)/9,on=(i+Math.floor(b))%3===0;rr(c,x,540,12,190,5,on?'#d8ff3e':'#3a5a2a');if(on)glow(c,x+6,635,120,'#d8ff3e',.25+p*.25)}
    c.save();c.globalCompositeOperation='lighter';for(let i=0;i<(hot?18:11);i++){const y=120+Math.sin(t*.8+i*.6)*70+i*22;line(c,[[640,215],[v.x1+60,y+Math.cos(t+i)*170]],'#1dff6a40',3);line(c,[[640,215],[v.x0-60,y+Math.sin(t+i)*170]],'#1dff6a40',3)}c.restore();glow(c,640,215,50,'#5dff9e',1);for(let i=0;i<9;i++){c.globalAlpha=.08;circ(c,v.x0+((i*211+t*18)%(v.x1-v.x0)),760-i%3*30,120,'#cfe8dc')}c.globalAlpha=1}},
roof:{still(c,v){sky(c,v,[[0,'#241352'],[.45,'#a23a86'],[.75,'#ff7e5f'],[1,'#ffc36b']]);circ(c,1130,560,120,'#ffe29a');const r=rng(17);for(const[k,lo,hi]of[['#6b2f6e',250,440],['#3a1a50',150,350]])for(let x=v.x0-20;x<v.x1;){const w=60+r()*90,h=lo+r()*(hi-lo);rr(c,x,GROUND-h,w,h,2,k);for(let y=GROUND-h+14;y<GROUND-30;y+=22)for(let u=x+9;u<x+w-13;u+=19)if(r()>.52)rr(c,u,y,9,12,1,r()>.3?'#ffd98a':'#ff8fc8');if(r()>.6)line(c,[[x+w/2,GROUND-h],[x+w/2,GROUND-h-60]],k,5);x+=w+4}
    floor(c,v,'#5c4660','#2c2036');wide(c,v,GROUND-22,22,'#7a5c78');wide(c,v,GROUND-28,8,'#a27f9a')},
  live(c,v,t,b){const s=(x,y,w,h,a,k,on)=>{for(const u of[x+20,x+w-20])line(c,[[u,y+h],[u,GROUND]],'#24122f',9);rr(c,x,y,w,h,8,'#1d0d2c');c.strokeStyle=on?k:shade(k,-.5);c.lineWidth=5;c.strokeRect(x+9,y+9,w-18,h-18);c.fillStyle=on?'#fff':shade(k,-.35);c.font='800 34px "Avenir Next",sans-serif';c.textAlign='center';c.fillText(a,x+w/2,y+h/2+12);if(on)glow(c,x+w/2,y+h/2,w*.7,k,.45)};s(450,330,300,86,'NO LAST CALL','#ff3fa4',Math.floor(b/2)%2);s(20,270,220,80,'KEBAB 24H','#7dffea',1);
    for(let i=0;i<4;i++){const x=v.x0+((i*430+t*30)%(v.x1-v.x0+100))-50,y=130+i*44;line(c,[[x-14,y],[x+14,y]],'#1d0d2c',4);circ(c,x+(t*4+i)%2*10,y+4,3,i%2?'#ff4a4a':'#7dffea')}}},
ice:{still(c,v){sky(c,v,[[0,'#031428'],[.6,'#0b3d5c'],[1,'#7cc7d6']]);stars(c,v,190,430);const r=rng(23);for(const[y,h,k,s]of[[730,330,'#5a8fb0','#d6eef7'],[790,210,'#8bbcd2','#ffffff']])for(let x=v.x0-60;x<v.x1+100;x+=200){const q=h*(.6+r()*.4);poly(c,[[x-150,GROUND],[x,y-q],[x+150,GROUND]],k);poly(c,[[x-46,y-q+90],[x,y-q],[x+46,y-q+90],[x+18,y-q+70],[x,y-q+100],[x-20,y-q+72]],s)}
    for(let x=v.x0;x<v.x1;x+=95){const h=70+r()*60;for(let j=0;j<3;j++)poly(c,[[x-30+j*6,GROUND-j*h*.27],[x,GROUND-h*.55-j*h*.24],[x+30-j*6,GROUND-j*h*.27]],j%2?'#1c5a5c':'#17484f');poly(c,[[x-9,GROUND-h*.86],[x,GROUND-h*1.04],[x+9,GROUND-h*.86]],'#fff')}
    rr(c,490,690,190,110,3,'#8a4b2d');poly(c,[[468,694],[585,612],[702,694]],'#fff');for(const x of[512,570,628])rr(c,x,718,32,34,2,'#ffcf6b');floor(c,v,'#f4fbff','#a8d3e6')},
  live(c,v,t,b){c.save();c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const g=['#3dffb0','#7dffea','#b06bff'][k];for(let x=v.x0;x<v.x1;x+=22){const y=150+k*66+Math.sin(x*.006+t*.5+k)*60+Math.sin(x*.017-t*.3)*20,h=130+Math.sin(x*.03+t+k)*50;c.globalAlpha=.075+.03*Math.sin(b*Math.PI);rr(c,x,y-h,24,h*1.5,12,g)}}c.restore();for(let i=0;i<90;i++){const x=v.x0+((i*131+Math.sin(t*.7+i)*30+t*12)%(v.x1-v.x0)),y=v.y0+((i*97+t*(34+i%5*11))%(GROUND-v.y0));circ(c,x,y,1.5+i%3,'#fff')}}},
moon:{still(c,v){sky(c,v,[[0,'#05030f'],[1,'#1d1040']]);stars(c,v,330,GROUND);circ(c,1290,200,128,'#1c6fc4');c.save();c.beginPath();c.arc(1290,200,128,0,TAU);c.clip();for(const[x,y,r]of[[1240,160,46],[1280,180,38],[1350,250,56],[1210,270,36]])circ(c,x,y,r,'#3fae6b');for(let i=0;i<5;i++){c.fillStyle='#ffffff99';c.beginPath();c.ellipse(1250+i*30,120+i*42,70,9,-.2,0,TAU);c.fill()}c.globalAlpha=.45;circ(c,1390,280,130,'#05030f');c.restore();
    circ(c,170,310,46,'#ff9e6b');c.strokeStyle='#ffd9b0';c.lineWidth=8;c.beginPath();c.ellipse(170,310,86,16,-.35,0,TAU);c.stroke();hills(c,v,740,70,'#6d62a0',9,240);hills(c,v,780,36,'#8f84bd',19,180);floor(c,v,'#b7aedb','#6e6399');for(let i=0;i<13;i++){c.fillStyle='#8a7fb5';c.beginPath();c.ellipse(v.x0+60+i*150,GROUND+24+i%3*16,42-i%3*8,8,0,0,TAU);c.fill()}
    poly(c,[[510,GROUND],[540,GROUND-60],[540,GROUND-190],[575,GROUND-262],[610,GROUND-190],[610,GROUND-60],[640,GROUND]],'#ffe3ef');poly(c,[[540,GROUND-190],[575,GROUND-262],[610,GROUND-190]],'#ff3fa4');circ(c,575,GROUND-150,20,'#7dffea');line(c,[[540,GROUND-70],[610,GROUND-70]],'#ff3fa4',9)},
  live(c,v,t,b){const p=1-b%1;c.save();c.translate(800,GROUND);c.fillStyle='#7dffea30';c.beginPath();c.arc(0,0,130,Math.PI,TAU);c.fill();c.strokeStyle='#c8fff6';c.lineWidth=5;c.stroke();for(let i=0;i<8;i++){const h=20+Math.abs(Math.sin(b*2+i*1.4))*65;rr(c,-78+i*20,-h,14,h,3,LED[i%5])}c.restore();for(let i=0;i<4;i++){const q=(t*.13+i*.25)%1;if(q<.25)line(c,[[v.x0+200+i*390+q*700,60+i*40+q*400],[v.x0+150+i*390+q*700,32+i*40+q*400]],'#fff',2.5)}glow(c,575,GROUND+4,46+p*26,'#ffb03e',.8)}},
queue:{still(c,v){sky(c,v,[[0,'#8f9fb8'],[.6,'#e6c5bd'],[1,'#ffe9b8']]);circ(c,520,610,88,'#fff7dc');for(let i=0;i<5;i++){c.strokeStyle=['#ff8f9f80','#ffc98780','#fff3a080','#a9e0b080','#a3c6ec80'][i];c.lineWidth=13;c.beginPath();c.arc(820,GROUND+60,560-i*13,Math.PI,TAU);c.stroke()}hills(c,v,740,46,'#93a37c',31,220);
    line(c,[[480,GROUND],[480,560],[760,560],[760,GROUND]],'#59606e',9);line(c,[[480,560],[620,510],[760,560]],'#59606e',7);for(let i=0;i<7;i++)line(c,[[480+i*40,560],[520+i*40,GROUND]],'#6d7584',4);
    floor(c,v,'#8d6a4e','#533c30');const r=rng(6);for(let i=0;i<30;i++){c.fillStyle=i%3?'#6b4d3a':'#b7a99b';c.beginPath();c.ellipse(v.x0+r()*(v.x1-v.x0),GROUND+12+r()*60,20+r()*40,5,0,0,TAU);c.fill()}for(let i=0;i<30;i++)rr(c,v.x0+r()*(v.x1-v.x0),GROUND+4+r()*40,13,8,2,[...LED,'#fff'][i%6])},
  live(c,v,t){for(let i=0;i<5;i++)cloud(c,v.x0+((i*380+t*11)%(v.x1-v.x0+300))-180,100+i%3*62,1.5,'#ffffff90');for(let i=0;i<7;i++){const x=v.x0+((i*250+t*36)%(v.x1-v.x0+80))-40,y=230+i%4*48+Math.sin(t+i)*16,f=Math.sin(t*7+i)*9;line(c,[[x-16,y-f],[x,y],[x+16,y-f]],'#fff',4)}for(let i=0;i<3;i++){const q=(t*.1+i*.33)%1,x=300+i*400+Math.sin(q*9)*40;line(c,[[x,470+q*330],[x+18,476+q*330]],'#fff',7)}}}
};
const VENUE_ART={moth:SCENES[0],dust:SCENES[1],book:SCENES[2],...NEW};

/* ---------- Buzzkills: eight kinds of joyless ---------- */
const KILLS=[
 {skin:'#e8b28e',coat:'#e3f23b',leg:'#34405a'},{skin:'#a86a48',coat:'#2b3050',leg:'#1b1d30'},{skin:'#f0c3a0',coat:'#7a8791',leg:'#b59a72'},{skin:'#7b4a32',coat:'#e9e4d8',leg:'#4d5a77'},
 {skin:'#d99a6c',coat:'#e2352f',leg:'#ffffff'},{skin:'#c98f66',coat:'#9a8a52',leg:'#5d5433'},{skin:'#7fd06f',coat:'#c9ccdf',leg:'#7e82a0'},{skin:'#f3c7ae',coat:'#ff7a1f',leg:'#23314f'}];
/* Every buzzkill is furious red with a white outline, so there's no doubt who to aim at. Their own colours come back when they loosen up. */
const FURY={skin:'#ff3a2f',coat:'#d8141f',leg:'#8f0c1c'},cutA=document.createElement('canvas'),cutB=document.createElement('canvas');
function target(c,kind,t,beat){
  const m=c.getTransform(),q=Math.min(3,Math.max(1,Math.hypot(m.a,m.b))),W=120*q|0,H=140*q|0,ox=60,oy=92;
  for(const k of[cutA,cutB])if(k.width!==W||k.height!==H){k.width=W;k.height=H}
  const a=cutA.getContext('2d'),b=cutB.getContext('2d');a.setTransform(1,0,0,1,0,0);a.clearRect(0,0,W,H);a.setTransform(q,0,0,q,ox*q,oy*q);grump(a,kind,t);
  b.globalCompositeOperation='copy';b.drawImage(cutA,0,0);b.globalCompositeOperation='source-in';b.fillStyle='#fff';b.fillRect(0,0,W,H);
  for(let i=0;i<12;i++)c.drawImage(cutB,-ox+Math.cos(i/12*TAU)*3.4,-oy+Math.sin(i/12*TAU)*3.4,W/q,H/q);
  c.drawImage(cutA,-ox,-oy,W/q,H/q)}
function hatOf(c,kind,x,K){
  const cap=(k,bill)=>{c.fillStyle=k;c.beginPath();c.arc(x,-24,12,Math.PI,TAU);c.fill();if(bill)rr(c,x-2,-27,17,4,2,shade(k,-.25))};
  if(kind===0){rr(c,x-12,-35,24,9,3,'#24304d');rr(c,x-2,-28,16,3,1,'#24304d');circ(c,x,-31,2.2,'#ffcf3e')}
  if(kind===1)cap('#1a1420');if(kind===2)cap('#b98540',1);
  if(kind===3)for(const d of[-1,1])circ(c,x+d*10,-22,3.6,'#cfcbd6');
  if(kind===4)cap('#ffffff',1);
  if(kind===5){c.fillStyle='#6f6236';c.beginPath();c.ellipse(x,-29,20,4.5,0,0,TAU);c.fill();rr(c,x-9,-42,18,13,5,'#7f7040');rr(c,x-9,-33,18,3,0,'#3e3820')}
  if(kind===6)for(const d of[-1,1]){line(c,[[x+d*4,-32],[x+d*9,-43]],K.skin,2.4);circ(c,x+d*9,-44,3,'#ff3fa4')}
  if(kind===7){cap('#7dffea');circ(c,x,-37,4,'#fff');rr(c,x-11,-29,22,5,2,'#23314f')}
}
/* An angry buzzkill isn't a person any more: a big square red slab of No, nothing like a fairy. */
function grump(c,kind,t){
  const G=GAZE||[Math.sin(t*.7+kind)*.7,.1,0],fe=G[2],hup=Math.sin(t*5)*.8,bl=Math.sin(t*1.3+kind*2)>.98;
  for(const d of[-1,1])rr(c,d*14-9,22,18,11,4,INK);
  for(const d of[-1,1]){line(c,[[d*27,2],[d*34,10],[d*25,15]],INK,11);line(c,[[d*27,2],[d*34,10],[d*25,15]],'#c40f1c',6.5);}
  rr(c,-30,-29+hup,60,56-hup,11,INK);rr(c,-27.4,-26.4+hup,54.8,50.8-hup,9,'#ff2a22');rr(c,-27.4,8,54.8,16.4,8,'#c40f1c');rr(c,-27.4,6,54.8,8,0,'#c40f1c');rr(c,-22,-23+hup,44,5,2.5,'#ff7a6a');
  for(const d of[-1,1]){circ(c,d*11,-6,10.6,INK);circ(c,d*11,-6,8.6,'#fff');if(!bl)circ(c,d*11+G[0]*4,-5+G[1]*3.4,4-fe,INK);else rr(c,d*11-9,-14,18,13,3,'#ff2a22')}
  const w=fe*9;line(c,[[-24,-20+w*.3],[-2,-9-w]],INK,7.5);line(c,[[24,-20+w*.3],[2,-9-w]],INK,7.5);
  if(fe>.25){ell(c,0,14,9,4+fe*5,INK);ell(c,0,17,5,2+fe*2,'#ff8fa0')}else{c.fillStyle=INK;c.beginPath();c.moveTo(-17,21);c.quadraticCurveTo(0,-1,17,21);c.quadraticCurveTo(0,13,-17,21);c.fill();for(const u of[-6,0,6])rr(c,u-2.4,10.6+Math.abs(u)*.3,4.8,4.6,1,'#fff')}
  if(S.tutu)grumpTutu(c,kind,t);
  c.save();c.translate(0,kind===8||kind===9?31:22);c.scale(2.05,2.05);if(kind<8)hatOf(c,kind,0,FURY);else extras(c,kind,0,false);c.restore()}
/* Big bouncing arrow: shoot this one */
function aimHere(c,x,y,t,s){c.save();c.translate(x,y-Math.abs(Math.sin(t*4.2))*11*s);c.scale(s,s);const A=o=>[[-8-o,-30-o],[8+o,-30-o],[8+o,-15-o],[20+o*2.1,-15-o],[0,7+o*1.6],[-20-o*2.1,-15-o],[-8-o,-15-o]];poly(c,A(6),'#fff');poly(c,A(3.4),INK);poly(c,A(0),'#ffe21f');c.restore()}
function person(c,kind,t,happy,beat,strip){
  const K=happy?KILLS[kind]:FURY,b=happy?Math.sin(beat*Math.PI)*5:0,coat=strip?K.skin:K.coat,leg=strip?K.skin:K.leg,L=(p,k,w)=>{line(c,p,INK,w+2.4);line(c,p,k,w)};
  c.save();if(happy)wings(c,[LED[kind%5],LED[(kind+2)%5]],.5+.5*Math.sin(t*16),.95);
  for(const d of[-1,1]){L([[d*6,12],[d*8+b*.5,29]],leg,8);if(strip)line(c,[[d*8+b*.5,22],[d*8+b*.5,29]],'#fff',8);rr(c,d*8-6+b*.5,28,13,5,2,INK)}
  for(const d of[-1,1]){const h=happy?[d*18+b,-36]:GAZE&&GAZE[2]>.55?[d*13,-30]:[d*(kind===2?10:9),kind===2?-10:9];L(happy||GAZE&&GAZE[2]>.55?[[d*12,-6],[d*20,-18],h]:[[d*12,-6],[d*18,6],h],coat,6.5);circ(c,h[0],h[1],4,INK);circ(c,h[0],h[1],3,K.skin)}
  rr(c,-15.2,-12.2,30.4,29.4,8,INK);rr(c,-14,-11,28,27,7,coat);c.globalAlpha=.16;rr(c,5,-11,9,27,5,INK);c.globalAlpha=1;if(!strip){line(c,[[-6,-11],[0,-7],[6,-11]],shade(coat,-.35),2);rr(c,-11,4,8,7,1.5,shade(coat,-.2))}
  if(strip){rr(c,-15,6,30,15,4,'#fff');rr(c,-15,6,30,3.5,1,LED[kind%5]);for(let i=0;i<4;i++)heart(c,-10+i*6.6,14+(i%2)*3,2.3,'#ff2e7e');line(c,[[-3,0],[0,2],[3,0]],shade(K.skin,-.3),1.2);if(S.tutu)tutu(c,0,4,58,LED[kind%5],t)}
  else{
    if(kind===0){rr(c,-14,-1,28,4,0,'#c9d0d8');rr(c,-14,7,28,4,0,'#c9d0d8')}
    if(kind===1){line(c,[[-6,-11],[0,4],[6,-11]],'#ffcf3e',2);rr(c,-7,3,14,9,2,'#fff');c.fillStyle='#d4145a';c.font='bold 6px sans-serif';c.textAlign='center';c.fillText('VIP',0,10)}
    if(kind===2&&!happy){rr(c,3,-22,11,19,2,'#101018');rr(c,4,-20,9,15,1,'#bfe9ff');glow(c,8,-13,22,'#bfe9ff',.6)}
    if(kind===3)poly(c,[[-3,-10],[3,-10],[1.5,9],[-1.5,9]],'#7b1530');
    if(kind===4){rr(c,-2,-6,4,12,1,'#fff');rr(c,-6,-2,12,4,1,'#fff')}
    if(kind===5){rr(c,-14,8,28,4,0,'#3e3820');circ(c,-7,-3,3.4,'#ffd23e')}
    if(kind===6){poly(c,[[-14,-11],[0,2],[14,-11]],'#8f94b5');circ(c,0,8,2,'#ff3fa4')}
    if(kind===7){for(const y of[-4,4])line(c,[[-13,y],[13,y]],'#d65a0c',2);rr(c,-2,-11,4,27,0,'#23314f')}
    if(kind===8){for(let i=0;i<5;i++)circ(c,-8+i*4,-6+Math.sin(i/4*Math.PI)*8,2.4,LED[i])}if(kind===9){rr(c,-14,-11,8,27,3,'#dfe3ee');rr(c,6,-11,8,27,3,'#dfe3ee')}if((kind===0||kind===6)&&!happy){rr(c,2,-2,15,19,2,'#8c5a35');rr(c,4,1,11,14,1,'#fff');for(let i=0;i<3;i++)line(c,[[6,4+i*3.5],[13,4+i*3.5]],'#99aaaa',1)}}
  const x=b*.6;c.fillStyle=INK;c.beginPath();c.ellipse(x,-21,11.9,13.4,0,0,TAU);c.fill();for(const d of[-1,1]){circ(c,x+d*10.8,-20,3.6,INK);circ(c,x+d*10.6,-20,2.5,K.skin)}c.fillStyle=K.skin;c.beginPath();c.ellipse(x,-21,10.5,12,0,0,TAU);c.fill();c.globalAlpha=.25;for(const d of[-1,1])circ(c,x+d*6.4,-16,2.4,'#ff3d6e');c.globalAlpha=1;
  hatOf(c,kind,x,K);extras(c,kind,x,happy);
  if(happy){rr(c,x-11,-25,22,7,3,'#ff3fa4');line(c,[[x-9,-21],[x+9,-21]],'#d8ff3e',1.8);c.fillStyle='#fff';c.beginPath();c.arc(x,-16,5,0,Math.PI);c.fill()}
  else{const bl=Math.sin(t*1.3+kind*2)>.98,G=GAZE||[Math.sin(t*.7+kind)*.7,.1,0],fe=G[2];for(const d of[-1,1]){if(!bl){circ(c,x+d*4,-21,3+fe*1.2,'#fff');circ(c,x+d*4+G[0]*1.5,-21+G[1]*1.4,1.6-fe*.4,'#1a1020')}line(c,[[x+d*7,-26.5+fe*1.5],[x+d*1.6,-23.6-fe*5]],'#1a1020',2)}line(c,[[x-.5,-18.5],[x+1.6,-15.8],[x-.4,-15.5]],shade(K.skin,-.35),1.2);if(fe>.25){for(const d of[-1,1]){const q=(t*1.6+d*.25+1)%1;ell(c,x+d*(13+q*7),-30+q*9,1.7,2.8,'#8fe0ff')}ell(c,x,-11.5,3.2,2+fe*3,'#5a1a22')}else{c.strokeStyle='#5a1a22';c.lineWidth=1.8;c.beginPath();c.arc(x,-11,4,Math.PI+.3,-.3);c.stroke()}}
  c.restore();
}

/* ---------- Extra building materials and machinery ---------- */
const PIECES={
  plinth(c,b,w,h,x,y){const k=b.tone;poly(c,[[x,y],[-x,y],[-x+16,-y],[x-16,-y]],k);line(c,[[x+3,y+3],[-x-3,y+3]],shade(k,.35),7);for(let i=1;i<w/70;i++)line(c,[[x+i*70,y+12],[x+i*70+(i%2?9:-9),-y-4]],shade(k,-.2),3)},
  concrete(c,b,w,h,x,y){rr(c,x,y,w,h,4,INK);rr(c,x+1.5,y+1.5,w-3,h-3,3,'#a9a6b5');rr(c,x+1.5,y+1.5,w-3,6,3,'#c9c6d4');for(let i=0;i<5;i++)circ(c,x+8+(i*31)%Math.max(5,w-14),y+12+(i*19)%Math.max(5,h-16),1.8,'#827e92');if(w>50&&h>30)heart(c,0,2,8,LED[b.c])},
  ice(c,b,w,h,x,y){rr(c,x,y,w,h,5,'#4a9cc2');rr(c,x+1.5,y+1.5,w-3,h-3,4,'#a9e6f7');poly(c,[[x+5,y+h*.6],[x+w*.55,y+4],[x+w*.75,y+4],[x+5,y+h*.85]],'#e6fbff');line(c,[[x+w*.6,-y-6],[-x-6,y+h*.55]],'#fff',2)},
  keg(c,b,w){circ(c,0,0,w/2,INK);circ(c,0,0,w/2-1.8,'#c3c8d6');circ(c,0,0,w*.36,'#8a90a6');circ(c,0,0,w*.29,'#dfe3ee');c.fillStyle='#d4145a';c.font=`800 ${w*.24}px "Avenir Next",sans-serif`;c.textAlign='center';c.fillText('XXX',0,w*.09)},
  roll(c,b,w){circ(c,0,0,w/2,INK);circ(c,0,0,w/2-1.8,'#fff');for(let i=1;i<4;i++){c.strokeStyle='#d6d3e0';c.lineWidth=1.4;c.beginPath();c.arc(0,0,w*(.2+i*.07),0,TAU);c.stroke()}circ(c,0,0,w*.17,'#c79a6b');circ(c,0,0,w*.1,'#5b3d28')},
  fridge(c,b,w,h,x,y){rr(c,x,y,w,h,6,INK);rr(c,x+2,y+2,w-4,h-4,5,'#ff9e8f');line(c,[[x+3,y+h*.36],[-x-3,y+h*.36]],INK,2);for(const q of[.18,.52])rr(c,-x-13,y+h*q,5,h*.13,2,'#fff');rr(c,x+8,y+h*.5,14,14,2,'#d8ff3e');circ(c,x+15,y+h*.75,5,'#7dffea')},
  tent(c,b,w,h,x,y){const k=['#ff6f91','#ffd23e','#5b8def','#ff914d','#9a6bff'][b.c];c.translate(0,-h/6);poly(c,[[x-1,-y+1],[0,y-3],[-x+1,-y+1]],INK);poly(c,[[x+3,-y-1],[0,y+2],[-x-3,-y-1]],k);poly(c,[[-w*.13,-y-1],[0,y+12],[w*.13,-y-1]],shade(k,-.45));line(c,[[0,y+2],[w*.3,-y-2]],shade(k,.4),3)},
  raft(c,b,w,h,x,y){rr(c,x,y,w,h,h/2,INK);rr(c,x+2,y+2,w-4,h-4,h/2,b.c%2?'#ff8fc8':'#ffd23e');for(let i=0;i<w/30-1;i++)rr(c,x+16+i*30,y+3,13,h-6,3,'#fff')},
  gond(c,b,w,h,x,y,t,beat){for(const d of[-1,1])line(c,[[d*(w/2-8),0],[0,-96]],'#ffd98a',3);c.fillStyle=LED[b.c];c.beginPath();c.moveTo(-w*.45,-82);c.quadraticCurveTo(0,-122,w*.45,-82);c.fill();rr(c,x,y,w,h+12,7,INK);rr(c,x+2,y+2,w-4,h+8,6,LED[b.c]);for(let i=0;i<4;i++)circ(c,x+12+i*(w-24)/3,y+13,3.4,(i+Math.floor(beat*2))%2?'#fff':'#7a4a1a')},
  lift(c,b,w,h,x,y){line(c,[[0,y],[0,-150]],'#24374f',5);circ(c,0,-150,8,'#ffcf3e');rr(c,x,y,w,h,6,INK);rr(c,x+2,y+2,w-4,h-4,5,'#e23d4f');for(let i=0;i<w/18-1;i++)line(c,[[x+10+i*18,y+4],[x+10+i*18,-y-4]],'#9c2036',2)},
  ship(c,b,w,h,x,y,t,beat){poly(c,[[x-30,y-4],[-x+86,y-30],[-x+30,-y],[x+16,-y]],INK);poly(c,[[x-24,y],[-x+76,y-24],[-x+26,-y-4],[x+20,-y-4]],'#7a3f2c');for(let i=1;i<4;i++)line(c,[[x-14+i*8,y+i*h/4.4],[-x+58-i*9,y+i*h/4.4-6]],'#5a2b20',3);for(let i=0;i<6;i++){circ(c,x+50+i*(w-60)/6,4,13,INK);circ(c,x+50+i*(w-60)/6,4,9,(i+Math.floor(beat*2))%3?'#ffb03e':'#7dffea')}for(let i=0;i<18;i++)circ(c,x-10+i*w/17,y+3,3.6,LED[(i+Math.floor(beat*2))%5]);for(const d of[-.36,0,.36]){circ(c,d*w,-y+8,26,INK);circ(c,d*w,-y+8,11,'#d8ff3e')}},
  ufo(c,b,w,h,x,y,t,beat){poly(c,[[-w*.25,8],[w*.25,8],[w*.42,190],[-w*.42,190]],'#7dffea33');c.fillStyle=INK;c.beginPath();c.ellipse(0,3,w/2+4,h*.75,0,0,TAU);c.fill();c.fillStyle='#b9bede';c.beginPath();c.ellipse(0,2,w/2,h*.62,0,0,TAU);c.fill();rr(c,x+16,y,w-32,9,4,'#e8ebff');for(let i=0;i<7;i++)circ(c,x+24+i*(w-48)/6,8,5,LED[(i+Math.floor(beat*2))%5])},
  ramp(c,b,w,h,x,y){rr(c,x,y,w,h,4,INK);rr(c,x+2,y+2,w-4,h-4,3,'#8b93a8');for(let i=0;i<w/26-1;i++)line(c,[[x+12+i*26,y+4],[x+22+i*26,-y-4]],'#ffd23e',4)},
  gate(c,b,w,h,x,y){rr(c,x,y,w,h,3,INK);rr(c,x+2,y+2,w-4,h-4,2,'#e2352f');for(let i=0;i<h/18-.6;i++)rr(c,x+2,y+6+i*18,w-4,8,0,'#fff')},
  wreck(c,b,w,h,x,y,t){circ(c,0,0,w/2+2,INK);mirror(c,w/2,t);rr(c,-8,y-9,16,12,3,'#cfd2f5')},
  wall(c,b,w,h,x,y){rr(c,x,y,w,h,8,INK);rr(c,x+2,y+2,w-4,h-4,7,'#ff6f91');for(let i=0;i<4;i++)rr(c,x+2,y+10+i*30,w-4,13,0,'#fff')},
  canopy(c,b,w,h,x,y){rr(c,x,y,w,h,5,INK);const n=Math.round(w/24),u=(w-4)/n;for(let i=0;i<n;i++){rr(c,x+2+i*u,y+2,u,h-4,1,i%2?'#fff':'#ff6f91');circ(c,x+2+(i+.5)*u,-y,u*.42,i%2?'#fff':'#ff6f91')}}
};
function piece(c,b,t,beat){
  const own=PIECES[b.type];if(!own||b.type==='sub'&&S.art!=='bounce')return drawBlock(c,b,t,beat);
  const w=b.w,h=b.h;c.save();own(c,b,w,h,-w/2,-h/2,t,beat);c.restore();
  const hurt=b.max?1-b.hp/b.max:0;
  if(hurt>.2)for(let i=0;i<(hurt>.6?4:2);i++){const s=-w/2+w*(.25+.5*((i*.37+b.c*.21)%1)),d=(i%2?1:-1)*Math.min(w,60)*.16;line(c,[[s,-h/2+3],[s+d,-h*.2],[s+d*.2,h*.05],[s+d*1.2,h*.32]],'#12061f',2.4)}
}
