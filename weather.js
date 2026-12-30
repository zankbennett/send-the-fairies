'use strict';
/* Weather that doesn't care which party you're at. It rolls in, does its thing over the next few, and wanders off.
   The sky keeps a queue, one entry for each party to come: what it's like when you walk in, and what it's like if you hang about.
   c cloud, d dust, r rain, s blazing sun (or, after dark, a very good sky), b a rainbow */
const Wx=(()=>{
  const NOSKY=new Set('airport mart wings bath warehouse orgy rope talk karaoke medic arcade chapel bunker mirror void office loo crew dip chomp cheese moon cloud milehigh sea dust mud'.split(' '));
  const E=(k,a,z,say)=>({k,a,z,say}),any=Math.random;
  const PROG={
    clear:()=>Array.from({length:1+(any()*2|0)},()=>E('clear',{},{})),
    cloud:()=>[E('cloud',{},{c:.5},'in'),...(any()<.6?[E('cloud',{c:.6},{c:.9},'on')]:[]),E('cloud',{c:.7},{c:.1},'out')],
    sun:()=>[E('sun',{s:.1},{s:.9},'in'),...(any()<.5?[E('sun',{s:1},{s:1},'on')]:[]),E('sun',{s:.8},{s:0},'out')],
    dust:()=>[E('dust',{},{d:.35},'in'),E('dust',{d:.45},{d:1},'on'),...(any()<.55?[E('dust',{d:.95},{d:.85},'on')]:[]),E('dust',{d:.65},{d:0},'out')],
    // one to three wet ones, with a warning before and an apology after
    rain:()=>{const n=1+(any()*3|0),W=[];for(let i=0;i<n;i++)W.push(E('rain',{c:1,r:i?1:.55},{c:i===n-1?.7:1,r:i===n-1?.12:1},'on'));return[E('rain',{c:.25},{c:1},'in'),...W,E('rain',{c:.5,b:1},{c:.05,b:.7},'out')]}};
  const SAY={
    dust:{in:['What\'s that brown thing? ...Is it getting bigger?','Goggles. Where are my GOGGLES?','The horizon\'s gone. Who moved the horizon?'],on:['I can taste 1987.','WHICH WAY IS THE BAR?','I\'m holding somebody\'s hand. Whose hand is this?','This is fine. I live here now.'],out:['I can see! Oh. I look like THAT?','It\'s clearing. We\'ve all aged.','I was hugging a porta-potty. For AN HOUR.']},
    rain:{in:['That\'s a big cloud. It never rains here. Right? RIGHT?','I left my sofa outside. ON PURPOSE.','Was that a drop? That was a drop.'],on:['Nobody move! NOBODY RIDE ANYTHING!','My feet are getting taller.','It\'s a shower! A free shower! TAKE YOUR TURN!','Sock. Bag. Sock.'],out:['A RAINBOW! I\'m not crying, it\'s runoff.','It\'s stopped. My tent\'s a lake with a zip.','Gate\'s open! I can smell it. It smells of foot.']},
    cloud:{in:['Ooh, a cloud. We should name it.','Shade! FREE SHADE!'],on:['It\'s not gloomy, it\'s flattering.','That one looks like my ex. Moving on slowly.'],out:['Bye, Kevin. You were a good cloud.','Sun\'s back. So are the regrets.']},
    sun:{in:['Is it getting warmer or did I put on wool?','I can hear my own skin.'],on:['It\'s a dry heat. So\'s an OVEN.','My lip balm is a drink now.','I\'m wearing a colander. Don\'t ask.'],out:['Ohh, a breeze. I\'d marry that breeze.']},
    star:{in:['Look UP. Everybody look up.'],on:['Make a wish! ...Another wish. How many have you GOT?','That\'s a satellite, Darren. Still beautiful.'],out:['The stars have gone to bed. Weaklings.']}};
  const TELL={dust:['There\'s a brown wall on the horizon.','Dust storm. Hold on to somebody.','The dust\'s settling. On you.'],rain:['That\'s a very big cloud.','It\'s raining. In a DESERT.','Drying out. Look for a rainbow.'],cloud:['A few clouds coming over.','Cloudy. Flattering.','The clouds are breaking up.'],sun:['It\'s getting hot.','Hot. Stupidly hot.','Cooling off, finally.'],clear:['Clear skies.']},STEP={in:0,on:1,out:2};
  let W=null,loose={q:[],id:'',cur:E('clear',{},{})},t=0,last=0,said=false,flash=-9,night=false,lumOf=null;
  const home=()=>{if(mode==='hunt'&&RUN){RUN.wx??={q:[E('clear',{},{})],id:'',cur:E('clear',{},{})};return RUN.wx}return loose};
  function fill(w){while(w.q.length<2){const p=w.q.at(-1)?.k??w.cur.k;let k='clear';if(p==='clear'||p==='cloud'&&any()<.35){const x=any();k=p==='cloud'?(x<.25?'rain':'dust'):x<.3?'dust':x<.62?'cloud':x<.94?'sun':'rain'}w.q.push(...PROG[k]())}}
  /* a new party: the weather moves on one. Trying the same one again doesn't rush it */
  function enter(){W=home();if(W.id===S.id)return;fill(W);W.cur=W.q.shift();fill(W);W.id=S.id;t=0;last=time;said=false;if(mode==='hunt')save()}
  const lv=k=>{if(!W)return 0;const a=W.cur.a[k]||0,z=W.cur.z[k]||0;return a+(z-a)*ease(clamp((t-2)/32,0,1))};
  const outside=()=>!NOSKY.has(S.art)&&!S.storm&&!S.wind;
  /* one cloud, drawn once in each colour and kept */
  const kept={};
  function puffy(n,k,lo){return kept[n+k]??=(()=>{const q=document.createElement('canvas');q.width=420;q.height=190;const c=q.getContext('2d'),r=rng(n*31+5),B=[];for(let i=0;i<9;i++){const u=i/8;B.push([50+u*320,140-Math.sin(u*Math.PI)*(38+r()*34),34+Math.sin(u*Math.PI)*(16+r()*24)])}
    for(const[x,y,R]of B)circ(c,x,y,R,lo);rr(c,34,118,352,54,27,lo);for(const[x,y,R]of B)circ(c,x-5,y-9,R*.86,k);c.globalCompositeOperation='destination-out';c.fillRect(0,172,420,20);return q})()}
  /* behind the party: sky, and whatever is coming over the hills */
  function back(c,v,T,st){const d0=time-last;last=time;t+=clamp(d0,0,.5);if(!W||!outside())return;
    if(lumOf!==st){lumOf=st;const q=document.createElement('canvas');q.width=q.height=1;const g=q.getContext('2d');g.drawImage(st,0,0,st.width,st.height*.4,0,0,1,1);const p=g.getImageData(0,0,1,1).data;night=p[0]*.3+p[1]*.6+p[2]*.1<92}
    const C=lv('c'),D=lv('d'),A=lv('r'),X=lv('s'),B=lv('b'),w=v.x1-v.x0,top=v.y0;c.save();
    if(X>.02){if(night){for(let i=0;i<70;i++){c.globalAlpha=X*(.4+.6*Math.abs(Math.sin(T*1.3+i)));circ(c,v.x0+(i*397)%w,top+(i*173)%(520-top),i%9?1.5:2.8,'#fff')}for(let i=0;i<3;i++){const n=Math.floor(T/3.1+i*.37),q=(T/3.1+i*.37)%1*4;if(q<1){const x=v.x0+((n*613+i*290)%1000)/1000*w,y=top+30+(n*97+i*60)%190;c.globalAlpha=X*Math.sin(q*Math.PI);line(c,[[x+q*220,y+q*80],[x+q*220-90,y+q*80-33]],'#bfe9ff',3);circ(c,x+q*220,y+q*80,3.4,'#fff')}}}
      else{const x=v.x0+w*.8,y=top+20;glow(c,x,y,900,'#fff1b0',.75*X);glow(c,x,y,300,'#ffffff',.8*X);c.globalAlpha=.13*X;for(let i=0;i<9;i++){const a=.55+i*.29+Math.sin(T*.2)*.06;poly(c,[[x,y],[x+Math.cos(a)*1500,y+Math.sin(a)*1500],[x+Math.cos(a+.1)*1500,y+Math.sin(a+.1)*1500]],'#fff6c4')}}c.globalAlpha=1}
    if(B>.02&&!night&&S.art!=='queue'){c.lineWidth=15;['#ff5a6a','#ff9a3e','#ffe04a','#5fd36a','#4aa8ff','#8a5bd6'].forEach((k,i)=>{c.globalAlpha=B*.5;c.strokeStyle=k;c.beginPath();c.arc(1120,GROUND+40,640-i*14,Math.PI,TAU);c.stroke()})}
    if(C>.02){const g=c.createLinearGradient(0,top,0,680);g.addColorStop(0,night?'#04030c':'#4c5768');g.addColorStop(1,night?'#04030c00':'#7a869600');c.globalAlpha=Math.min(.8,C*(.32+A*.4));c.fillStyle=g;c.fillRect(v.x0,top,w,680-top);
      const dark=clamp((C-.45)*1.5+A*.3,0,1),n=17,H=Math.max(150,220-top);for(let i=0;i<n;i++){const al=clamp(C*(n+2)-i,0,1);if(al<=0)continue;const z=.62+(i*7%5)*.17,W2=w+520,x=v.x0-440+(((i*389+T*(9+i%4*4))%W2)+W2)%W2,y=top-46+((i*61)%100)/100*H*.72;const dr=(q,k)=>{if(k>0){c.globalAlpha=k;c.drawImage(q,x,y,420*z,190*z)}};dr(night?puffy(i%4,'#3b3560','#241f42'):puffy(i%4,'#ffffff','#cfdbe8'),al*(night?.9:.95));dr(night?puffy(i%4,'#262238','#131020'):puffy(i%4,'#8b95a4','#5f6a7a'),al*dark)}
      if(A>.6&&!calm){const n=Math.floor(T/12),q=T-n*12;if(n!==flash&&q<.4){flash=n;setTimeout(()=>{if(playing&&!scene)Sound.fx('thunder')},700)}if(q<.35){const x=v.x0+((n*617)%1000)/1000*w;glow(c,x,top+130,420,'#e6e0ff',.55*(1-q/.35));let a=x,b=top+130;const P=[[a,b]];for(let i=0;i<6;i++){a+=((n*7+i*53)%60)-30;b+=58;P.push([a,b])}c.globalAlpha=1-q/.35;line(c,P,'#fff',4)}}}
    // a wall of it, a long way off, and then not
    if(D>.02){const K=night?['#4a3a4e','#5e4a5a']:['#b98f5e','#d3ad79'],h=90+D*620;for(let j=0;j<2;j++){c.globalAlpha=Math.min(.92,D*1.9)*(j?.75:.9);c.fillStyle=K[j];c.beginPath();c.moveTo(v.x1+90,GROUND);const reach=v.x1-(w+300)*clamp(D*1.7-j*.12,0,1);for(let x=v.x1+90;x>reach;x-=46){const q=clamp((x-reach)/520,0,1);c.lineTo(x,GROUND-h*(j?.72:1)*Math.sqrt(q)-Math.abs(Math.sin(x*.013+j*2+T*.35))*44*q)}c.lineTo(reach,GROUND);c.fill()}}
    c.restore()}
  /* in front of the party, but thin enough to aim through */
  function front(c,v,T){if(!W||!outside())return;const C=lv('c'),D=lv('d'),X=lv('s'),w=v.x1-v.x0,k=night?'#8a6f74':'#e8cda0';c.save();
    if(C>.05){c.globalAlpha=C*(night?.14:.17);c.fillStyle='#1f2c44';c.fillRect(v.x0,v.y0,w,v.y1-v.y0)}
    if(X>.05&&!night){c.globalAlpha=X*.1;c.fillStyle='#ffd23e';c.fillRect(v.x0,v.y0,w,v.y1-v.y0);for(let i=0;i<7;i++){c.globalAlpha=X*.32;const P=[];for(let x=v.x0;x<=v.x1;x+=34)P.push([x,GROUND-16-i*15+Math.sin(x*.03+T*3+i*1.7)*4]);line(c,P,'#ffffff55',2.4)}}
    if(D>.02){c.globalAlpha=D*.36;c.fillStyle=k;c.fillRect(v.x0,v.y0,w,v.y1-v.y0);c.globalAlpha=1;for(let i=0;i<16;i++){const W2=w+700,x=v.x1+350-(((i*331+T*(150+i%4*70))%W2)+W2)%W2;glow(c,x,300+(i*131)%520,130+i%4*50,k,D*.18)}for(let i=0;i<34*D;i++){const W2=w+300,x=v.x1+150-(((i*211+T*(700+i%5*130))%W2)+W2)%W2,y=(i*97)%840;c.globalAlpha=D*.42;line(c,[[x,y],[x+44+i%3*26,y-3]],night?'#c9b0a8':'#fff3d6',1.6+i%2)}}
    c.restore()}
  /* in front of everything */
  const lines=(c,v,T)=>{const A=lv('r');if(!W||!outside()||A<.02)return;const w=v.x1-v.x0+200;c.save();c.globalAlpha=.6;c.strokeStyle='#dbe8f2';c.lineWidth=1.8;c.beginPath();for(let i=0;i<150*A;i++){const x=v.x0+(((i*137.5-T*150)%w)+w)%w-60,y=v.y0-40+((i*83+T*(880+i%5*90))%(v.y1-v.y0+80));c.moveTo(x,y);c.lineTo(x-5,y+23)}c.stroke();
    for(let i=0;i<20*A;i++){const q=(T*2.2+i*.37)%1;c.strokeStyle='#e8f1f7';c.lineWidth=1.6;c.globalAlpha=(1-q)*.8;c.beginPath();c.ellipse(v.x0+(i*271)%w,GROUND+8+(i*37)%40,3+q*15,1+q*4,0,0,TAU);c.stroke()}
    // nobody packed an umbrella. Somebody packed nine
    c.globalAlpha=clamp(A*2,0,1);for(let i=0;i<7;i++){const x=v.x0+90+i*(w-200)/6.6,y=0,k=LED[i%5];c.save();c.translate(x,884+(i*37)%10+Math.sin(T*2.4+i)*3);c.scale(.8,.8);c.translate(-x,0);line(c,[[x,y],[x,y+46]],INK,5);for(const[q,f]of[[4,INK],[0,k]]){c.fillStyle=f;c.beginPath();c.arc(x,y+6,40+q,Math.PI,TAU);for(let j=0;j<4;j++)c.quadraticCurveTo(x+30-j*20,y-4+q,x+20-j*20,y+6);c.fill()}line(c,[[x,y-32],[x-14,y+3]],'#0003',2);line(c,[[x,y-32],[x+14,y+3]],'#0003',2);c.restore()}c.restore()};
  function chat(){if(said||!W||!W.cur.say||t<5||state!=='play'||COACH||trans)return;said=true;const k=W.cur.k,o=!NOSKY.has(S.art);if(!o){if(k==='rain'&&W.cur.say==='on')say(404,GROUND-150,'Is that rain on the roof?',2.6);if(k==='dust'&&W.cur.say==='on')say(404,GROUND-150,'It\'s howling out there. Shut the flap!',2.6);return}if(!outside()||OFFPLAYA.has(S.id))return;const L=SAY[k==='sun'&&night?'star':k][W.cur.say];say(404,GROUND-150,L[any()*L.length|0],2.8)}
  // the noise it makes. Quieter when you're indoors, gone when you're not there
  setInterval(()=>{const on=playing&&!scene&&!document.hidden&&W&&S,m=on?(outside()?1:NOSKY.has(S.art)?.4:0):0;Sound.air(m*lv('d'),m*lv('r'));if(on)chat()},400);
  const ahead=()=>{const w=home();fill(w);const n=w.q[0],i=STEP[n.say]??0;return TELL[n.k][i]??TELL[n.k][0]};
  return{enter,back,front,lines,ahead,lv,test(k,i=0){W=home();W.cur=PROG[k]()[i];t=0;said=false;return W.cur},set(e){W=home();W.cur=e;t=0},at(s){t=s},prog:k=>PROG[k]()}})();
