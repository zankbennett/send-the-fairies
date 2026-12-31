'use strict';
/* How many burns you've been to, on the front page, and what that's done to you.
   One: frightened. Two: tells everybody it's two. Three and four: knows everything. Five: retiring. After that it goes strange.
   [from this burn on, what you are, the sign you brought, what the front page says, what you say] */
const VETERAN=[
 [1,'Virgin','WHERE ARE|THE TOILETS?','You again. You look nervous.',['I brought nine outfits and one litre of water.','Is there a phone signal? Is there ANY phone signal?','I\'ve read the whole survival guide. The cover.','Somebody hugged me at the gate. I think we\'re married.','What time does it finish?','I\'m only staying till Wednesday.']],
 [2,'Not a virgin','SECOND|BURN!!','You again. You did say never again.',['It\'s my SECOND burn, actually.','I\'ve brought a better tent. It\'s the same tent.','I\'m basically staff.','Aww, a virgin! That was me, fifty-one weeks ago.','This year I\'m pacing myself. Starting Thursday.','I own goggles now. Plural.']],
 [3,'Expert','ASK ME|ANYTHING','You again. Go on, then. Tell us.',['Well, ACTUALLY, it\'s not a festival.','You\'re putting that tent up wrong. I\'ll watch.','It was better my first year.','Nobody who really goes calls it that.','I don\'t look at the map. I AM the map. Where are we?','I\'ve got a system for the toilets. There\'s a diagram.','You brought WET wipes? Oh, sweetheart.','I could run this place.']],
 [4,'Insufferable','I DIDN\'T ASK,|I\'M TELLING','You again. Everybody hide.',['I\'ve prepared a short talk. It\'s three hours.','Three burns is nothing. You don\'t GET it until four.','I only like the parties that aren\'t on the map.','Sorry, is that a SHOP-BOUGHT tutu?','I gave the ranger some notes.','I knew that DJ when he was a dentist.','Vinegar. For your feet. I will not be taking questions.']],
 [5,'Retiring','MY LAST|BURN (AGAIN)','You again. You said last year was the last.',['This is definitely my last one. I\'ve booked next year.','I\'m not going out. I live in this chair now.','I have seen one sunrise. They\'re all that.','I came to see my friends. I hate my friends.','Wake me when he\'s on fire.','I know everything. It didn\'t help.']],
 [6,'Gone a bit odd','THE DUST|SAYS HI','You again. Or somebody wearing you.',['I don\'t put the tent up any more. I ask it.','I know nothing. It took six years.','The dust and I have an arrangement.','I haven\'t worn a shoe since Tuesday. Which Tuesday? Good.','That\'s not a spoon. That\'s Gerald.','I\'m not lost. The camp is.']],
 [7,'Speaks fluent dust','DO NOT FEED|(FEED)','You again. Your eyes are pointing different ways.',['I married a generator. It didn\'t work out. It never worked.','I came for the music. I AM the music. Bzzzz.','Time is a flat pancake, and I\'ve eaten it.','My raccoon does my taxes.','I went home once. They\'d painted it.','Shh. The porta-potty is dreaming.']],
 [10,'Mostly weather','THIS SIGN|IS ME','You again. You never left, did you?',['I don\'t go to the burn. It goes to me.','I was a person once. Lovely week.','I am forty per cent dust, and the rest is pickle.','You\'ve met me before. I was the wind.','The Man asked ME for directions.','Ten burns. Still can\'t put up a tent.']]];
const veteran=y=>VETERAN.findLast(q=>q[0]<=y),burnsBeen=()=>LIFE.year,plenty=n=>n+' burn'+(n===1?'':'s');
const sureAlone=()=>LIFE.year>1?'Sure? All '+plenty(LIFE.year)+' and the whole camp go':'Sure? The whole camp goes';
/* once you know everything, you say so wherever you turn up */
const mouthOff=()=>mode==='hunt'&&LIFE.year>2&&!OFFPLAYA.has(S.id)&&Math.random()<.35?'You: “'+deal('vet'+veteran(LIFE.year)[0],veteran(LIFE.year)[4])+'”':null;

/* one little Man for every burn. The ones you've finished are on fire. */
function tally(n,over){const q=document.createElement('canvas'),show=Math.min(n,20),per=show>10?10:Math.max(show,1),rows=Math.ceil(show/per),W=per*26+12,H=rows*48+6;q.width=W*2;q.height=H*2;q.style.width=W+'px';q.className='men';q.setAttribute('aria-hidden','true');
 const c=q.getContext('2d');c.scale(2,2);for(let i=0;i<show;i++){const x=(i%per)*26+19,y=Math.floor(i/per)*48+45,lit=over||i<n-1,k=lit?'#7a2a1a':'#ffd98a';
  if(lit){for(const[k,w,h]of[['#ff5a1f',11,34],['#ffb02e',7.5,25],['#fff0a0',4,14]])poly(c,[[x-w,y+2],[x-w*.9,y-h*.5],[x-w*.4,y-h*.36],[x+(i%3-1)*2,y-h],[x+w*.45,y-h*.4],[x+w*.9,y-h*.6],[x+w,y+2]],k)}
  line(c,[[x-6,y],[x,y-17],[x+6,y]],k,3);line(c,[[x,y-17],[x,y-29]],k,4);line(c,[[x-8,y-37],[x-7,y-27],[x,y-26],[x+7,y-27],[x+8,y-37]],k,2.6);poly(c,[[x-3.4,y-39],[x+3.4,y-39],[x+2.2,y-31],[x-2.2,y-31]],k)}
 return q}

/* you, the sign you brought, and whatever's started following you around */
const ORBIT=[c=>{ell(c,0,0,13,6,INK);ell(c,0,0,11,4,'#5fae3a')},c=>{line(c,[[-12,5],[6,-3]],INK,5);line(c,[[-12,5],[6,-3]],'#c3ccd6',2.6);ell(c,9,-5,7,5.4,INK);ell(c,9,-5,5,3.6,'#c3ccd6')},c=>{circ(c,0,0,9,INK);circ(c,0,0,7,'#ffd23e');circ(c,-2,-2,1.3,INK);circ(c,3,-2,1.3,INK);ell(c,.5,3,3,1.6,'#ff7a1f')},c=>{rr(c,-9,-7,18,14,3,INK);rr(c,-7,-5,14,10,2,'#ff9bd0')},c=>{circ(c,0,0,10,INK);circ(c,0,0,8,'#fff');circ(c,0,0,4.4,'#7a4bd0');circ(c,0,0,2.2,INK)}];
function drawYou(c,t,n){const y=LIFE.year,odd=y>5,A=veteran(y),up=odd?14+Math.sin(t*1.5)*6:0,X=108,Y=294,s=1.6;c.clearRect(0,0,340,300);
 ell(c,X,Y-2,48-up*.7,7,'#00000040');
 const N=odd?Math.min(ORBIT.length,y-4):0,thing=front=>{for(let i=0;i<N;i++){const a=t*.8+i*TAU/N;if(Math.sin(a)>0!==front)continue;c.save();c.translate(X+Math.cos(a)*84,Y-118+Math.sin(a)*26);c.rotate(Math.sin(t+i)*.5);ORBIT[i](c);c.restore()}};
 const wx=242,by=A[2].split('|');line(c,[[wx,Y],[wx,120]],INK,11);line(c,[[wx,Y-2],[wx,122]],'#c99a5a',6);c.save();c.translate(wx,102);c.rotate(-.05+(y===5?.16:0));rr(c,-90,-36,180,72,7,INK);rr(c,-85,-31,170,62,4,odd?'#ffb0d8':'#fff4dc');c.textAlign='center';c.fillStyle=y>2&&y<5?'#c4205e':INK;by.forEach((l,i)=>{let z=25;do c.font=`italic 800 ${z}px "Avenir Next",sans-serif`;while(c.measureText(l).width>156&&--z>12);c.fillText(l,0,-4+i*25)});c.restore();
 thing(false);if(odd)glow(c,X,Y-120,120,LED[Math.floor(t*.5)%5],.35);me(c,X,Y-up,s,t,odd?t*.4:.4,n);
 if(y>9)critter(c,'raccoon',178,Y,.8,t);thing(true)}

/* the whole lot, for the front page */
function whoYouAre(){const y=burnsBeen(),A=veteran(y),over=RUN.phase==='end',box=el('div','','you'),l=el('div','','been'),q=document.createElement('canvas'),b=el('button','','says');q.width=680;q.height=600;q.className='hello';
 const big=el('p','','count');big.append(el('b',String(y)),el('span',y===1?'burn':'burns'));l.append(big,tally(y,over),el('p',A[1],'rank'));if(!over)l.append(el('small','Counting this one'));
 const talk=()=>b.textContent='“'+deal('vet'+A[0],A[4])+'”';talk();b.onclick=talk;b.title='Go on';const c=q.getContext('2d');c.scale(2,2);drawYou(c,.3,RUN.items.length);
 if(!calm){const tick=n=>{if($('gate').hidden||q.isConnected===false)return;drawYou(c,n/1000,RUN.items.length);requestAnimationFrame(tick)};setTimeout(()=>requestAnimationFrame(tick))}
 box.append(l,q,b);return box}
