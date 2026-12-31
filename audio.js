'use strict';
// All music is generated live. Every converted buzzkill adds a layer; clearing a set triggers the drop.
const Sound=(()=>{
  let ac,master,duck,delay,noise,step=0,nextT=0,t0=0,muted=false,song,layers=0,dropStep=-1,seed=1,tapped=null,air=null;
  const songs=[
    {bpm:128,root:41,ch:[[0,3,7,10],[8,12,15,19],[5,8,12,15],[7,10,14,17]],arp:[0,2,1,3,2,0,3,1],wave:'sawtooth',bass:[0,0,1,1,0,1,1,1,0,0,1,1,0,1,1,0]},
    {bpm:118,root:38,ch:[[0,3,7,10],[0,5,7,14],[5,9,12,15],[3,7,10,14]],arp:[0,3,1,2,3,0,2,1],wave:'triangle',bass:[0,0,0,1,0,0,1,0,0,1,0,0,0,0,1,1]},
    {bpm:126,root:43,ch:[[0,4,7,11],[9,12,16,19],[4,7,11,14],[5,9,12,16]],arp:[3,1,2,0,1,3,0,2],wave:'square',bass:[0,0,1,0,0,0,1,1,0,0,1,0,0,1,1,0]},
    {bpm:122,root:40,ch:[[0,4,7,14],[5,9,12,19],[2,5,9,12],[7,11,14,17]],arp:[0,1,3,2,1,3,0,2],wave:'triangle',bass:[0,0,1,0,0,1,0,0,0,0,1,0,1,0,0,1]},
    {bpm:124,root:45,ch:[[0,3,7,14],[5,8,12,15],[10,14,17,20],[3,7,10,14]],arp:[2,0,3,1,0,2,1,3],wave:'square',bass:[0,1,0,1,0,0,1,0,0,1,0,1,0,0,1,1]},
    {bpm:134,root:36,ch:[[0,3,7,12],[0,3,8,12],[1,5,8,13],[0,3,7,10]],arp:[0,0,2,0,3,0,1,2],wave:'sawtooth',bass:[0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1]},
    {bpm:100,root:43,kick:[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0],ch:[[0,3,7,10],[0,3,7,10],[5,8,12,15],[3,7,10,14]],arp:[1,3,2,3,1,0,2,3],wave:'square',bass:[1,0,0,1,0,0,1,0,0,1,0,0,1,0,1,0]},
    {bpm:172,root:38,kick:[1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0],ch:[[0,3,7,14],[8,12,15,19],[3,7,10,14],[10,14,17,20]],arp:[0,2,3,1,2,0,3,2],wave:'triangle',bass:[1,0,0,0,1,0,0,1,0,0,1,0,0,1,0,0]},
    {bpm:120,root:41,ch:[[0,4,7,11],[2,5,9,12],[4,7,11,14],[5,9,12,16]],arp:[0,2,1,3,0,3,1,2],wave:'sawtooth',bass:[1,0,0,1,0,0,1,0,1,0,1,0,0,1,0,1]},
    {bpm:142,root:40,ch:[[0,3,7,12],[1,5,8,13],[0,3,7,12],[10,13,17,22]],arp:[0,1,0,2,0,3,0,1],wave:'sawtooth',bass:[0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1]},
    {bpm:66,root:45,soft:1,kick:[0],ch:[[0,3,7,10],[8,12,15,19],[3,7,10,14],[5,8,12,15]],arp:[0,2,3,2,1,2,3,2],wave:'sine',bass:[0]}];
  // eleven onwards are Circling The Sun, Drift Away With The Tide, Something Sweeter, Feels Like Home, Tomorrow and Who We Are
  for(const k of['circling','drift','sweeter','feels','tomorrow','who','armchair','heart','rome','need','alone','hard'])songs.push({bpm:TUNES[k].bpm,root:0,ch:[[0]],tune:TUNES[k]});
  song=songs[0];
  /* The camp's tune: somebody shouting a name across a field, twice, then giving up and wandering home.
     Sixteenth-note steps, semitones from the root; four bars, and it comes round in every song. */
  const CALL={min:[{0:10,3:7,8:10,11:7},{0:5,2:7,4:10,6:12,10:7},{0:10,3:7,8:10,11:7},{0:5,2:3,4:0,6:3,8:0}],maj:[{0:7,3:4,8:7,11:4},{0:2,2:4,4:7,6:9,10:4},{0:7,3:4,8:7,11:4},{0:5,2:4,4:2,6:4,8:0}]};
  const MOODS=['saw','bell','square','flute','square','filth','flute','bell','saw','filth','alone'];let mood='saw',room;
  const isMaj=()=>song.ch[0].includes(4);
  const hz=m=>440*2**((m-69)/12), spb=()=>60/song.bpm;
  const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  function env(t,peak,dur,a=.004){const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);return g}
  function tone(type,f,t,dur,peak,out,cut,det=0){const o=ac.createOscillator(),g=env(t,peak,dur);o.type=type;o.frequency.setValueAtTime(f,t);o.detune.value=det;
    if(cut){const q=ac.createBiquadFilter();q.type='lowpass';q.Q.value=3;q.frequency.setValueAtTime(cut,t);q.frequency.exponentialRampToValueAtTime(Math.max(120,cut*.25),t+dur);o.connect(q).connect(g)}else o.connect(g);
    g.connect(out);o.start(t);o.stop(t+dur+.02);return o}
  function hiss(t,dur,peak,type,f0,f1,out=master,a=.004){const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=env(t,peak,dur,a);s.buffer=noise;s.loop=true;q.type=type;q.Q.value=1.2;q.frequency.setValueAtTime(f0,t);q.frequency.exponentialRampToValueAtTime(f1||f0,t+dur);s.connect(q).connect(g).connect(out);s.start(t,rnd());s.stop(t+dur+.02)}
  /* the voice that sings it, a different one for each mood */
  function sing(n,t,dur,v,m){const f=hz(n),bend=(o,c)=>{const l=ac.createOscillator(),g=ac.createGain();l.frequency.value=5.4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(c,t+Math.min(.25,dur*.6));l.connect(g).connect(o.detune);l.start(t);l.stop(t+dur+.05)};
    if(m==='bell'){for(const[k,p,d]of[[1,1,1.5],[2,.35,.9],[3.01,.16,.5]])tone('sine',f*k,t,Math.min(d,dur*2.6),v*p,room)}
    else if(m==='flute'){bend(tone('triangle',f,t,dur*1.15,v*1.15,room,0),16);hiss(t,.07,v*.18,'bandpass',f*2,f*2,room)}
    else if(m==='filth'){for(const d of[-11,9])tone('sawtooth',f/2,t,dur*.95,v*.5,delay,2600,d);tone('square',f/4,t,dur*.8,v*.6,duck,900)}
    else if(m==='wonk'){const o=tone('triangle',f*.94,t,dur*1.3,v*1.1,room);o.frequency.linearRampToValueAtTime(f*1.03,t+dur*.35);o.frequency.linearRampToValueAtTime(f*.985,t+dur*1.2);bend(o,55)}
    else if(m==='alone'){bend(tone('triangle',f,t,dur*2.2,v*1.3,room),9);tone('sine',f*2,t,dur*1.4,v*.22,room)}
    else if(m==='square'){bend(tone('square',f,t,dur,v*.42,delay,3200),13);tone('square',f,t,dur*.8,v*.2,delay,2400,8)}
    else for(const d of[-8,7])bend(tone('sawtooth',f,t,dur,v*.42,delay,3000,d),10)}
  function kick(t,p=.85){hiss(t,.012,p*.22,'highpass',3200);const o=tone('sine',165,t,.34,p,master);o.frequency.exponentialRampToValueAtTime(46,t+.09);duck.gain.cancelScheduledValues(t);duck.gain.setValueAtTime(.22,t);duck.gain.linearRampToValueAtTime(1,t+spb()*.7)}
  const band=Band({ac:()=>ac,duck:()=>duck,master:()=>master,room:()=>room,hiss:(...a)=>hiss(...a),kick:(...a)=>kick(...a)});
  function play(s,t){
    if(song.tune)return band.play(s,t,{L:layers,big:dropStep>=0&&s>=dropStep,build:dropStep>=0&&s<dropStep,since:s-dropStep,left:dropStep-s});
    const q=s%16,bar=s>>4,ch=song.ch[bar%4],big=dropStep>=0&&s>=dropStep,build=dropStep>=0&&s<dropStep,L=big?5:layers;
    if(build){ if(s%2===0||dropStep-s<8)hiss(t,.09,.18,'bandpass',1800); if(s===dropStep-16)hiss(t,spb()*4,.22,'bandpass',300,7000,master,spb()*3.7); }
    else{
      if(song.kick?song.kick[q]:q%4===0)kick(t); if(big&&bar%4===3&&q===14)kick(t,.6);
      if(!song.soft){if(q%4===2)hiss(t,.075,.11,'highpass',7800);if(q%2)hiss(t,.03,.028+.02*(q%4===3),'highpass',10000);
        if(L>=1&&q%8===4){for(const o of[0,.011,.023])hiss(t+o,.02,.2,'bandpass',1700);hiss(t+.03,.15,.2,'bandpass',1500,1100,room)}
        if(L>=2&&[3,6,11,14].includes(q))tone('triangle',q%3?410:560,t,.05,.045,delay);if(bar%8===7&&q>11)hiss(t,.06,.1+.04*(q-12),'bandpass',1300+q*90)}
      if(song.bass[q]&&!song.soft){const n=song.root+ch[0]%12+(L>=2&&q===14?12:0);tone('sine',hz(n),t,.2,.24,duck);tone('sawtooth',hz(n),t,.17,.17,duck,big?1300:560+L*60)}
    }
    if(L>=1||q%4===2){const n=ch[song.arp[(q+bar*3)%8]]+song.root+24+(big&&q%3===0?12:0);if(q%2===0||L>=2)tone(song.wave,hz(n),t,.2,.055,delay,900+L*650+(build?1500:0))}
    // The camp's tune: four bars on, four bars off, so you miss it. Constant once you've won
    const on=!build&&(big||bar%8>=4||(bar%8===3&&q===99)||(song.soft&&bar%8>=2)),line=CALL[isMaj()?'maj':'min'][bar%4],k=line[q];
    if(on&&k!=null){let e=q+1;while(e<16&&line[e]==null)e++;const n=song.root+(song.root<41?36:24)+(mood==='bell'?12:0)+k,d=spb()/4*Math.min(e-q,5)*.95,v=big?.13:.085+L*.008;sing(n,t,d,v,mood);if(big){sing(n+12,t,d,.05,'bell');sing(n-(isMaj()?(k===4||k===9?4:5):(k===3||k===10?3:5)),t,d,.05,'saw')}}
    if(q===0)for(const n of ch)for(const d of[-9,8])tone('sawtooth',hz(song.root+12+n),t,spb()*4,.022,duck,700+L*300,d);
    if(big&&[0,3,6,10,12].includes(q))for(const n of ch)for(const d of[-14,0,13])tone('sawtooth',hz(song.root+24+n),t,.24,.045,duck,5200,d);
  }
  function tick(){if(!ac||ac.state!=='running')return;if(nextT<ac.currentTime-.2)nextT=ac.currentTime+.05;while(nextT<ac.currentTime+.14){if(step%16===0&&!t0)t0=nextT;play(step,nextT);nextT+=spb()/4;step++}}
  const ok=()=>ac&&ac.state==='running';
  return{
    get state(){return ac?ac.state:'none'},
    start(){if(!ac){ac=new(window.AudioContext||webkitAudioContext)();const comp=ac.createDynamicsCompressor(),out=ac.createGain();out.gain.value=.55;master=ac.createGain();master.connect(comp).connect(out).connect(ac.destination);
        duck=ac.createGain();duck.connect(master);delay=ac.createGain();delay.connect(duck);const d=ac.createDelay(1),fb=ac.createGain();d.delayTime.value=.35;fb.gain.value=.38;delay.connect(d);d.connect(fb).connect(d);fb.connect(duck);
        // a big soft room, made out of noise
        room=ac.createGain();const wet=ac.createGain(),rv=ac.createConvolver(),ir=ac.createBuffer(2,ac.sampleRate*2.2,ac.sampleRate);for(let k=0;k<2;k++){const a=ir.getChannelData(k);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**3.2}rv.buffer=ir;wet.gain.value=.34;room.connect(duck);room.connect(rv);delay.connect(rv);rv.connect(wet).connect(duck);tapped=out;
        noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;setInterval(tick,25);master.gain.value=muted?0:1}ac.resume()},
    world(i,tr=0,m){mood=m||MOODS[i]||'saw';song={...songs[i],root:songs[i].root+tr};band.plug(song.tune||null);step=0;layers=0;dropStep=-1;t0=0;if(ac)nextT=ac.currentTime+.08},
    title(){return song.tune?.title||''},
    tap(){return{ac,out:tapped}},layers(n){layers=n}, settle(){dropStep=-1;layers=0},
    drop(){const s=(Math.ceil(step/16)+1)*16;dropStep=s;return ok()?Math.max(.5,nextT-ac.currentTime+(s-step)*spb()/4):3},
    mute(m){muted=m;if(master)master.gain.setTargetAtTime(m?0:1,ac.currentTime,.03)},
    beat(){return ok()&&t0?Math.max(0,(ac.currentTime-t0)/spb()):performance.now()/1000/spb()},
    /* wind and rain: two long hisses, turned up and down */
    air(w,r){if(!ok())return;if(!air){if(w<.01&&r<.01)return;const mk=(type,f)=>{const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;s.loop=true;q.type=type;q.frequency.value=f;g.gain.value=0;s.connect(q).connect(g).connect(master);s.start();return{q,g}};air=[mk('lowpass',380),mk('bandpass',3200)]}const t=ac.currentTime;air[0].g.gain.setTargetAtTime(w*.2,t,.8);air[0].q.frequency.setTargetAtTime(300+Math.random()*340,t,.9);air[1].g.gain.setTargetAtTime(r*.07,t,.8)},
    fx(k,p=1,m){if(!ok())return;const t=ac.currentTime,j=.9+Math.random()*.2;
      if(m){const v=Math.min(.3,.05*p+(k==='smash'?.15:0));
        if(m==='glass'||m==='ice'||m==='mirror'||m==='crystal'||m==='jug'){for(let i=0;i<(k==='smash'?6:2);i++)tone('sine',(2100+Math.random()*2600)*j,t+i*.035,.16,v*.35,delay);if(k==='hit')return}
        else if(m==='truss'||m==='steel'||m==='anvil'||m==='safe'||m==='tub'||m==='keg'||m==='fridge'||m==='bike'||m==='tri'||m==='gong'){for(const f of[410,667,1130])tone('triangle',f*j,t,.22,v*.35,master)}
        else if(m==='duck'||m==='jelly'||m==='fur'||m==='flamingo'||m==='pillow'||m==='cake'||m==='gum'||m==='cheddar'){const o=tone('sine',(m==='duck'?900:300)*j,t,.16,v*.8,master);o.frequency.exponentialRampToValueAtTime((m==='duck'?1500:140)*j,t+.12)}
        else if(['wood','book','crate','pew','desk','plank','boot','suitcase'].includes(m)){const o=tone('triangle',230*j,t,.1,v,master);o.frequency.exponentialRampToValueAtTime(95,t+.08)}}
      if(k==='yelp'){const o=tone('sawtooth',(260+p*22)*j,t,.26,.1,master,1500);o.frequency.exponentialRampToValueAtTime((620+p*30)*j,t+.14)}
      if(k==='ding'){tone('sine',1320*j,t,.5,.2,delay);tone('sine',1980*j,t+.04,.4,.12,delay)}
      if(k==='squish'){const o=tone('sine',420*j,t,.2,.3,master);o.frequency.exponentialRampToValueAtTime(110,t+.16);hiss(t,.12,.12,'lowpass',1200)}
      if(k==='clunk'){tone('square',70,t,.18,.3,master,400);hiss(t,.06,.2,'lowpass',500)}
      if(k==='pop'){const o=tone('sine',700*j,t,.09,.3,master);o.frequency.exponentialRampToValueAtTime(180,t+.07)}
      if(k==='portal')for(let i=0;i<5;i++){const o=tone('sine',300+i*180,t+i*.03,.3,.09,delay);o.frequency.exponentialRampToValueAtTime(1200+i*200,t+i*.03+.25)}
      if(k==='launch'){hiss(t,.35,.35,'bandpass',500,3800);const o=tone('triangle',180,t,.3,.2,master);o.frequency.exponentialRampToValueAtTime(720,t+.25)}
      if(k==='hit')hiss(t,.09,Math.min(.35,.05*p),'lowpass',900);
      if(k==='smash'){hiss(t,.25,.3,'bandpass',2600,500);tone('square',90,t,.12,.12,master)}
      if(k==='boom'){hiss(t,.7,.6,'lowpass',1600,90);const o=tone('sine',120,t,.55,.8,master);o.frequency.exponentialRampToValueAtTime(30,t+.45)}
      if(k==='boing'){const o=tone('sine',160,t,.35,.4,master);o.frequency.exponentialRampToValueAtTime(520,t+.3)}
      if(k==='glitter'){const c=song.tune?band.chord(step).map(n=>n-(n<50?12:24)):song.ch[(step>>4)%4],o=song.tune?48:song.root+36;[0,1,2,3,0,1].forEach((n,i)=>tone('sine',hz(o+c[n%c.length]+(i>3?12:0)),t+i*.055,.3,.13,delay))}
      if(k==='honk'){const f=[311,349,392,262][Math.random()*4|0];for(const q of[1,1.26]){tone('square',f*q,t,.13,.045,master,1500);tone('square',f*q,t+.17,.2,.045,master,1500)}}
      if(k==='bass'){const o=tone('sawtooth',95,t,.8,.7,master,900);o.frequency.exponentialRampToValueAtTime(32,t+.7)}
      if(k==='womp')[0,1,2,3].forEach(i=>{const o=tone('sawtooth',[233,220,208,196][i],t+i*.3,i>2?1:.27,.22,master,1100);if(i>2)o.frequency.exponentialRampToValueAtTime(150,t+1.8)});
      if(k==='gong')for(const f of[98,147,233,311,470])tone('sine',f,t,2.6,.2,master);
      if(k==='thunder'){hiss(t,2.4,.32,'lowpass',260,50,master,.12);hiss(t+.5,1.8,.2,'lowpass',160,45,master,.2)}
      if(k==='fire')hiss(t,.7,.4,'lowpass',2400,200);
      if(k==='cheer')for(const f of[700,1100,1700])hiss(t,2.6,.16,'bandpass',f,f*1.25,master,.5)}
  };
})();
