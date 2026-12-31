'use strict';
/* One week at Burning Man. You turn up alone. After every party you save you choose the next one, partly for the party and
   partly for what you'd bring home from it: a thing for your camp, and sometimes a person, who helps. Between parties you
   watch the camp get worse. The Man goes up in the background, and when he burns, time's up. */
let mode='hunt',RUN=null;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const WEEK=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'],POOLS=[];
{const D=Object.keys(DAYS).map(Number).sort((a,b)=>a-b);for(let i=0;i<7;i++)POOLS.push(STAGES.slice(D[i],D[i+1]).map(s=>s.id).filter(id=>id!=='man'))}
for(const id of POOLS.flat())if(!LOOT[id]||!DRAW[LOOT[id].d])throw new Error('Nothing to bring home from '+id);
const idx=id=>STAGES.findIndex(s=>s.id===id),dayAt=k=>k<2?0:Math.min(6,1+Math.floor((k-2)/3)),rand=n=>Math.random()*n|0,mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Strays ---------- */
const STRAYS={
 bag:{n:'Big Bag Deb',p:'One extra thing to fling at every party',k:1},
 phil:{n:'Spare Parts Phil',p:'One extra thing to fling at every party',k:7},
 sue:{n:'Sober Sue',p:'Has a quiet word. One buzzkill fewer at big parties',k:3},
 ranger:{n:'Ranger Tutu',p:'Lets you off. One extra throw whenever you retry',k:5},
 nana:{n:'Nana Speedwagon',p:'Drives. One more party to choose from every time',k:4},
 ian:{n:'Ice Cream Ian',p:'Leaves ice cream out. You meet twice as many strays',k:2},
 brenda:{n:'Boom Boom Brenda',p:'Everything that explodes explodes bigger',k:9},
 tim:{n:'Time-Is-A-Construct Tim',p:'Two more parties before the Man burns',k:6},
 tina:{n:'Tidy Tina',p:'Sweeps up a disco ball. You fling it first at every party',k:8},
 ray:{n:'Rope Bunny Ray',p:'Shows everybody the ropes. Every party trick works one extra time',k:10},
 dad:{n:'DJ Dad',p:'Does absolutely nothing. Lovely bloke',k:12},
 moth:{n:'Horny Moth',p:'Snogs the host. Every other party gives you two things',k:11}};
const has=k=>mode==='hunt'&&!!RUN&&RUN.strays.includes(k);
function stray(c,k,x,y,s,t,b){const q=STRAYS[k].k,o={bag:{top:'#ff8a2e'},ranger:{top:'#c9b08a',legs:'#ff9ad8'},nana:{hair:'#e6ddf2',bun:1},dad:{top:'#2fb7a8',beard:8},gil:{top:'#7a4bd0',hair:'#e6ddf2',beard:16},fran:{top:'#ff5aa8',bun:1},wanda:{top:'#2f7fd0'},pam:{top:'#17142a',hair:'#c9853a'},ray:{top:'#7a1f3a'},tim:{robe:'#7a4bd0',zen:1},ian:{top:'#fff'},phil:{top:'#ff7a1f',beard:6}}[k]||{};burner(c,x,y,s,q,t,b,o);
  c.save();c.translate(x,y);c.scale(s,s);if(k==='bag'){rr(c,16,-52,34,44,6,INK);rr(c,19,-49,28,38,5,'#ff3f9c')}if(k==='phil')cog(c,34,-30,14,t*.4,'#c3c8d6');if(k==='ranger'){poly(c,[[-30,-46],[30,-46],[20,-30],[-20,-30]],'#ff9ad8');ell(c,0,-122,24,5,'#8a6a3a');rr(c,-12,-136,24,14,5,'#8a6a3a')}
  if(k==='ian')iceBag(c,32,-30,.9);if(k==='brenda'){circ(c,34,-24,15,INK);line(c,[[34,-38],[42,-50]],'#d9bb94',3);glow(c,42,-52,26,'#ffd23e',1)}if(k==='tim'){circ(c,34,-60,13,INK);circ(c,34,-60,10,'#fff');line(c,[[34,-60],[34,-67]],INK,2);line(c,[[34,-60],[39,-58]],INK,2)}strayExtra(c,k);if(k==='tina'){line(c,[[34,-100],[34,-10]],'#8a5a3b',5);poly(c,[[24,-14],[44,-14],[48,4],[20,4]],GOLD)}
  if(k==='ray')for(let i=0;i<4;i++)line(c,[[-12,-86+i*9],[12,-80+i*9]],'#e6c27a',3);if(k==='dad'){rr(c,-17,-113,7,14,3,INK);rr(c,10,-113,7,14,3,INK)}if(k==='moth')for(const d of[-1,1])for(const a of[-.5,.35])petal(c,d*6,-76,d>0?a:Math.PI-a,46,18,'#ffd98acc');if(k==='sue'){rr(c,22,-98,12,20,3,'#8fe0ff')}if(k==='nana')shades(c,0,-108,24);c.restore()}

/* ---------- Running a week ---------- */
const save=()=>store.set('stf-run',RUN);
function newRun(){PHOTO=null;LIFE.year=1;keepLife();const n=store.get('stf-runs',0)+1,first=n===1&&!won.size?'airport':pick(POOLS[0]);store.set('stf-runs',n);mode='hunt';
  RUN={v:2,n,stop:0,total:20,seen:[first],trail:[],strays:[],items:[],rules:0,fresh:[],cur:{id:first},leads:null,phase:'play'};save();
  COACH=store.get('stf-taught',0)||won.size||store.get('stf-loot',[]).length?null:{k:0,t:0};play([['intro']],enter)}
const enter=()=>go(idx(RUN.cur.id),true);
function makeLeads(){const d=dayAt(RUN.stop),fresh=q=>q.filter(id=>!RUN.seen.includes(id)&&!RUN.items.includes(id));let P=fresh(POOLS[d]);const had=mix(POOLS[d].filter(id=>!RUN.seen.includes(id)&&RUN.items.includes(id)));if(P.length<4)P=[...P,...fresh(POOLS[d-1]||POOLS[1]),...fresh(POOLS[Math.min(6,d+1)])];// things you've already got come round again, bigger
  if(RUN.items.length>9)P=[...P,...had.slice(0,P.length<4?6:1)];if(P.length<4)P=[...P,...mix(POOLS.flat().filter(id=>!RUN.seen.includes(id))).slice(0,6)];if(P.length<4)P=[...P,...mix(POOLS.flat())];P=[...new Set(P)];
  // places you haven't been come up more, but nowhere is ever used up
  P=mix(P).sort((a,b)=>(WINS[a]||0)-(WINS[b]||0)).slice(0,Math.max(6,P.length*.75|0));const L=mix(P).slice(0,has('nana')||has('pam')?4:3).map(id=>({id,stray:null,twist:null}));
  // these two have been next door to each other for years
  const by={spankys:'glamcocks',glamcocks:'spankys'}[RUN.trail.at(-1)?.id];if(by&&!RUN.seen.includes(by)&&!L.some(l=>l.id===by))L[0].id=by;
  const S2=mix(Object.keys(STRAYS).filter(k=>!RUN.strays.includes(k)&&!((k==='tim'||k==='wanda')&&RUN.stop>16)&&(STRAYS[k].y||1)<=LIFE.year));mix(L).forEach((l,i)=>{if(S2.length&&Math.random()<(i?.2:.7)*(has('ian')||theme('stray')?1.6:1))l.stray=S2.pop()});
  if(RUN.stop>2&&Math.random()<.62){const l=pick(L.filter(l=>!NOTWIST.has(l.id)));if(l){const Z=Object.keys(TWISTS).filter(k=>k!==RUN.last&&!(k==='joy'&&starred(STAGES[idx(l.id)]))&&!(k==='white'&&STAGES[idx(l.id)].in));const th=themeOf(LIFE.year)?.t;l.twist=RUN.last=Z.includes(th)&&Math.random()<.6?th:pick(Z)}}
  // the door nobody mentions
  const F=findable().filter(id=>!RUN.seen.includes(id)),old=LIFE.found.filter(id=>!RUN.seen.includes(id)&&!RUN.items.includes(id));RUN.sec??=0;
  if(F.length&&(RUN.tip||RUN.sec<(has('gil')?2:1)&&RUN.stop>2&&(Math.random()<(has('gil')?.3:.16)||!RUN.sec&&RUN.stop>9))){L[rand(L.length)]={id:F.sort((a,b)=>SECRET[a]-SECRET[b])[0],stray:null,twist:null,secret:1};RUN.sec++;RUN.tip=0}else if(old.length&&Math.random()<.08)L[rand(L.length)]={id:pick(old),stray:null,twist:null,secret:1}
  RUN.leads=L;RUN.phase='pick';save()}
function choose(l){RUN.cur={id:l.id,stray:l.stray,twist:l.twist};RUN.seen.push(l.id);RUN.leads=null;RUN.phase='play';save();$('pick').hidden=true;$('map').hidden=true;fadeTo(enter,.5)}
/* called by the game */
const twistOn=id=>mode==='hunt'&&RUN&&RUN.phase==='play'&&RUN.cur?.id===id?RUN.cur.twist:null;
function huntLoad(){if(mode!=='hunt'||!RUN||!playing||S.id==='man')return;/* friends help, but two extra throws is plenty, and Tina's disco ball goes instead of your first throw, not as well as */
  const e=Math.min(2,(has('bag')?1:0)+(has('phil')?1:0)+(has('fran')?1:0)+(RUN.extra||0))+(has('ranger')&&tries>1?1:0)-(S.vet?0:Math.min(3,Math.floor(LIFE.year/2))),D=has('tina')?1:0;if(e+D)S={...S,shots:Math.max(3,S.shots+e),line:D?[DISCO,...S.line]:S.line};
  if(has('sue')&&kills.length>3){const k=[...kills].sort((a,b)=>a.body.position.y-b.body.position.y)[0];Matter.Composite.remove(engine.world,k.body);kills=kills.filter(q=>q!==k);total=kills.length}}
function huntWin(){if(mode!=='hunt'||!RUN||S.id==='man'||RUN.phase!=='play')return;const c=RUN.cur;RUN.extra=0;if(SECRET[c.id]&&!LIFE.found.includes(c.id)){LIFE.found.push(c.id);keepLife()}RUN.trail.push({id:c.id});RUN.fresh=[];
  const bring=id=>{if(RUN.items.includes(id)){letGo2(id);RUN.fresh.push('b:'+id)}else RUN.fresh.push(id);RUN.items.push(id);const A=store.get('stf-loot',[]);if(!A.includes(id)){A.push(id);store.set('stf-loot',A)}};bring(c.id);
  if(c.twist||theme('gift')&&RUN.stop%2||has('moth')&&RUN.stop%2){const Q=POOLS.flat().filter(id=>!RUN.items.includes(id)&&!RUN.seen.includes(id));if(Q.length)bring(pick(Q))}
  if(c.stray){RUN.strays.push(c.stray);RUN.fresh.push('s:'+c.stray);if(c.stray==='tim'||c.stray==='wanda')RUN.total+=2}
  RUN.stop++;RUN.phase='won';save()}
/* the button at the bottom of everything: what happens now? */
function huntNext(){if(!$('pick').hidden||scene||(trans&&!trans.done))return;$('msg').classList.remove('on');
  if(S.id==='man')return play([['party'],['temple'],['twist'],['exodus']],weekOver);
  if(RUN.phase==='play'){RUN.trail.push({id:RUN.cur.id,quit:true});RUN.fresh=[];RUN.stop++;RUN.phase='won'}
  afterwards()}
/* home, to see what you've done now */
function afterwards(){const over=RUN.stop>=RUN.total,seq=[...RUN.fresh],d=over?7:dayAt(RUN.stop);while(RUN.rules<d)seq.push('r'+RUN.rules++);RUN.fresh=[];
  RUN.phase=over?'burn':'next';save();const then=over?burn:nextLeads;if(!seq.length)return then();play([['build',{seq,over,d:1.1+seq.length*4.35+(over?4.1:0)}]],then)}
function nextLeads(){favour(()=>dressUp(()=>{makeLeads();openPick()}))}
/* you've already got one, so this one's bigger */
function letGo2(id){RUN.big??={};RUN.big[id]=Math.min(4,(RUN.big[id]||0)+1);RUN.items=RUN.items.filter(q=>q!==id)}
const burn=()=>{RUN.phase='burn';save();go(idx('man'),true)};
function weekOver(){$('msg').classList.remove('on');const n=RUN.items.length,ever=store.get('stf-loot',[]).length,all=POOLS.flat().length+Object.keys(SECRET).length,photo=groupPhoto(),url=photo.toDataURL('image/jpeg',.9);RUN.phase='end';save();keepLife();const s=RUN.strays.length,f=LIFE.found.length,N=Object.keys(SECRET).length;
  const P=$('pick');P.innerHTML='';P.className='end';const im=document.createElement('img');im.src=url;im.alt='Group photo of your camp';im.className='photo';
  // the photo keeps its own save button in the corner; next year is the only thing on the page that shouts
  const fig=el('figure','','snap'),icon=(d,l)=>{const w=el('a','','ico');w.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;w.title=l;w.setAttribute('aria-label',l);return w},say=el('span','','said');say.setAttribute('role','status');
  const a=icon('M12 3v12M6.5 10 12 15.5 17.5 10M4 20.5h16','Save the photo'),tools=el('div','','tools');a.href=url;a.download='my-terrible-camp.jpg';tools.append(say,a);fig.append(im,tools);
  photo.toBlob(b=>{const f=new File([b],'my-terrible-camp.jpg',{type:'image/jpeg'});try{if(navigator.canShare?.({files:[f]})){const h=icon('M12 15V3M6.5 8.5 12 3l5.5 5.5M5 12v8.5h14V12','Send it to your friends');h.href='#';h.onclick=e=>{e.preventDefault();navigator.share({files:[f],text:'This is my camp now.'}).catch(()=>{})};a.before(h)}}catch{}},'image/jpeg',.9);
  a.onclick=async e=>{if(!window.claude?.use){say.textContent='Saved';return}e.preventDefault();say.textContent='Saving…';try{const d=await claude.use('downloads');if(!d)throw 0;await new Promise((ok,no)=>photo.toBlob(b=>d.save({filename:'my-terrible-camp.jpg',data:b}).then(ok,no),'image/jpeg',.9));say.textContent='Saved'}catch{say.textContent='Press and hold the picture to save it'}};
  const again=btn('Turn up alone',()=>{if(again.dataset.sure)return askWho(newRun);again.dataset.sure=1;again.textContent=sureAlone()}),next=btn('',packUp,'nextyear');next.append(el('b','Next year'),el('span',f<N?'It\'s always better. There\'s more to find.':'It\'s always better. Everyone\'s coming back.'));
  const row=el('div','','others');row.append(again,btn('Do Exodus again',()=>{P.hidden=true;play([['exodus']],weekOver)}),btn('Just wander about',wander));P.append(el('h2',hooray(LIFE.year)),fig,el('p',`Year ${LIFE.year}: ${n} thing${n===1?'':'s'} and ${s} friend${s===1?'':'s'}. You've found ${ever} of the ${all} things there are${f?`, and ${f} of the ${N} that only veterans know about`:`. There are also ${N} places that only veterans ever find`}.${wentHomeIn()}`),next,row);P.hidden=false}
function resume(){mode='hunt';owed();if(RUN.phase==='end')return go(idx('man'),true),trans=null,weekOver();if(RUN.phase==='burn')return burn();if(RUN.phase==='play')return enter();go(idx(RUN.trail.at(-1).id),true);trans=null;if(RUN.phase==='pick')return openPick();if(RUN.phase==='won')return afterwards();nextLeads()}
function wander(){mode='wander';$('pick').hidden=true;trans=null;go(Math.max(0,idx(store.get('stf-wander','airport'))),true)}

/* ---------- Choosing ---------- */
const el=(t,s,k)=>{const e=document.createElement(t);if(s)e.textContent=s;if(k)e.className=k;return e},btn=(s,f,k)=>{const b=el('button',s,k);b.onclick=f;return b};
/* always on the map: a picture of each party, tied to where it is, and a very obvious way home */
function openPick(){const P=$('pick');P.innerHTML='';P.className='mapped';P.hidden=false;$('map').hidden=true;P.append(mapSheet(true));label(P.firstChild)}
function leadCard(l){const i=idx(l.id),G=LOOT[l.id],got=RUN.items.includes(l.id),b=el('button','','lead'),q=document.createElement('canvas');q.width=960;q.height=540;q.getContext('2d').drawImage(stagePic(i),0,0);const chip=(pic,h,s,k)=>{const w=el('span','','perk '+(k||'')),d=el('div');d.append(el('b',h),el('i',s));w.append(pic,d);return w};
  b.append(q,el('strong',STAGES[i].name));if(l.twist)b.append(el('em',TWISTS[l.twist].n));if(l.secret){b.classList.add('secret');b.append(el('em','PSST'),el('span',LIFE.found.includes(l.id)?'You know the way.':'Somebody just told you about this.','none'))}
  b.append(chip(lootPic(l.id),got?'A bigger one':G.n,got?'you\'ve got one already':'to take home'+(l.twist?', plus a surprise':''),'loot'));
  if(l.stray){const f=document.createElement('canvas');f.width=f.height=150;stray(f.getContext('2d'),l.stray,70,142,.98,1,.3);b.append(chip(f,STRAYS[l.stray].n+' wants to come too',STRAYS[l.stray].p))}
  if(l.twist)b.append(el('span',TWISTS[l.twist].p,'none'));b.append(el('span','Go here','gohere'));b.tabIndex=-1;b.onclick=()=>choose(l);return b}
/* a small marker on the real spot, with its name. Point at it for the whole story; tap once to look, again to go */
let peeked=null;
function pin(sh,l){const b=el('button','','pin'),q=lootPic(l.id),[x,y]=PLACE[l.id];b.style.left=x/16+'%';b.style.top=y/9+'%';b.append(q);if(l.stray){const f=document.createElement('canvas');f.width=f.height=150;stray(f.getContext('2d'),l.stray,70,142,.98,1,.3);f.className='pal';b.append(f)}
  const n=el('b',STAGES[idx(l.id)].name.replace(/ \(.*/,''));if(l.twist||l.secret)n.append(el('em',l.secret?'psst':TWISTS[l.twist].n.toLowerCase()));if(l.secret)b.classList.add('secret');b.append(n);
  let bye=0,was=false,touch=false,card=null;const off=()=>{card?.remove();card=null;b.classList.remove('on');if(peeked===off)peeked=null},soon=()=>{clearTimeout(bye);bye=setTimeout(off,220)},stay=()=>clearTimeout(bye);
  const on=()=>{stay();if(card)return;peeked?.();peeked=off;b.classList.add('on');card=leadCard(l);card.onmouseenter=stay;card.onmouseleave=soon;sh.append(card);
    // whichever side hides the fewest other things
    const k=sh.clientWidth/1600,W=sh.clientWidth,H=sh.clientHeight,w=card.offsetWidth,h=card.offsetHeight,px=x*k,py=y*k,g=46*k,O=[...sh.querySelectorAll('.pin,.home')].filter(e=>e!==b).map(e=>[e.offsetLeft,e.offsetTop]);let best=1e9;
    for(const[cx,cy]of[[px+g,py-h/2],[px-g-w,py-h/2],[px-w/2,py-g-h],[px-w/2,py+g]]){const X=clamp(cx,4,W-w-4),Y=clamp(cy,4,Math.max(4,H-h-4)),me=px>X-g*.6&&px<X+w+g*.6&&py>Y-g*.6&&py<Y+h+g*.6,c=(me?50:0)+O.filter(([u,v])=>u>X-20&&u<X+w+20&&v>Y-20&&v<Y+h+20).length;if(c<best){best=c;card.style.left=X+'px';card.style.top=Y+'px'}}};
  b.onpointerdown=e=>{was=!!card;touch=e.pointerType!=='mouse'};b.onmouseenter=b.onfocus=on;b.onmouseleave=b.onblur=soon;b.onclick=e=>{if(e.detail&&touch&&!was)return on();choose(l)};return b}
/* names go above, below or beside their markers: whichever way nobody's name sits on anybody */
function label(sh){const N=[...sh.querySelectorAll('.pin')],R=e=>{const a=e.getBoundingClientRect();return[a.left,a.top,a.right,a.bottom]},over=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0])+4)*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1])+4),S0=R(sh),D=['s','n','e','w'],fixed=[...sh.querySelectorAll('.home>*,.when>*')].map(R),dots=N.map(R),box=N.map(e=>D.map(d=>{e.dataset.d=d;return R(e.lastChild)}));
  let best=1e9,keep=0;for(let m=0;m<4**N.length;m++){let c=0;const B=N.map((_,i)=>box[i][m>>2*i&3]);B.forEach((a,i)=>{c+=(m>>2*i&3)*.5;for(let j=0;j<i;j++)c+=over(a,B[j]);dots.forEach((q,j)=>{if(j!==i)c+=over(a,q)});for(const f of fixed)c+=over(a,f);if(a[0]<S0[0]||a[2]>S0[2]||a[1]<S0[1]||a[3]>S0[3])c+=9000});if(c<best){best=c;keep=m}}
  N.forEach((e,i)=>{e.dataset.d=D[keep>>2*i&3]});label.last=best}
/* Placement decides where your camp goes, and changes its mind halfway through the week. All seven plots are clear of the parties. */
const PLOTS=[[1452,770,'Row Z, behind the toilets'],[158,745,'Row Z, but the nice toilets'],[330,165,'Out by the trash fence'],[1250,165,'Deep playa, next to a duck'],[1000,322,'Front row, behind a generator'],[600,322,'Front row. Actual front row']];
const plotNo=()=>Math.max(0,(LIFE.year-1)*2+(RUN.stop>=RUN.total/2?1:0)),plotAt=k=>PLOTS[k<PLOTS.length?k:2+(k-2)%4],plot=()=>plotAt(plotNo());
/* the camp itself, cut out and stood on the map, bigger the more you've dragged home */
function campPlot(){const q=document.createElement('canvas');q.width=640;q.height=400;const c=q.getContext('2d'),n=RUN.items.length;c.save();c.translate(320,344);
  const g=c.createRadialGradient(0,0,20,0,0,300);g.addColorStop(0,'#fff3d6');g.addColorStop(.75,'#f3dcae');g.addColorStop(1,'#f3dcae00');c.save();c.scale(1,.2);c.fillStyle=g;c.fillRect(-300,-300,600,600);c.restore();
  const show=RUN.items.filter(k=>LOOT[k].z!=='A').slice(-14),back=show.slice(0,-6),front=show.slice(-6);
  if(n>4){for(const d of[-1,1])line(c,[[d*250,0],[d*236,-232]],INK,7);bulbs(c,-236,-232,236,-232,1.2,46)}
  back.forEach((k,i)=>loot(c,k,(i-(back.length-1)/2)*66,-34,.62,1+i,.3));
  sadTent(c,n>14?-6:-34,6,n>14?1.1:1.55,.6);RUN.strays.slice(-6).forEach((k,i)=>stray(c,k,[170,-176,226,-232,116,-120][i],20,.95,.4+i,i*.5));
  front.forEach((k,i)=>loot(c,k,[-128,130,-206,208,-76,84][i],34,.74*(1+.12*(RUN.big?.[k]||0)),2+i,.3));me(c,52,42,1.35,.4,.3,n);c.restore();return q}
function campPic(){const q=document.createElement('canvas');q.width=800;q.height=450;const c=q.getContext('2d');c.scale(.5,.5);drawCamp(c,{x0:0,x1:1600,y0:0,y1:900},2.2,.3,campNow());return q}
function mapSheet(choosing){const sh=el('div','','sheet'),q=document.createElement('canvas');q.width=2400;q.height=1350;sh.append(q);const c=q.getContext('2d');c.scale(1.5,1.5);cityMap(c);
  const w=el('div','','when');if(LIFE.year>1)w.append(el('b','Year '+LIFE.year));w.append(el('b',WEEK[dayAt(Math.min(RUN.stop,RUN.total-1))]),el('span',choosing?'Where next?':'The Man burns in '+plural(RUN.total-RUN.stop)));if(choosing)w.append(el('span',Wx.ahead(),'sky'));sh.append(w);
  const h=el('button','','home'),[hx,hy,where]=plot();h.style.left=hx/16+'%';h.style.top=hy/9+'%';h.style.width=13+Math.min(20,RUN.items.length)*.16+'%';h.append(campPlot(),el('b',campName(RUN.items.length)),el('i',where));h.setAttribute('aria-label','Visit your camp, '+campName(RUN.items.length)+'. '+where);h.title='Visit your camp';h.onclick=()=>{$('map').hidden=true;lookCamp()};sh.append(h);
  if(choosing)for(const l of RUN.leads)sh.append(pin(sh,l));return sh}
addEventListener('resize',()=>{if(!$('pick').hidden&&$('pick').className==='mapped'&&RUN?.leads)openPick()});
function lookCamp(){const p=!$('pick').hidden;$('pick').hidden=true;play([['look']],()=>{if(p)$('pick').hidden=false;else Sound.world(S.song,S.tr,S.mood)})}

/* ---------- The Man goes up a bit more at every stop, and he is the clock ---------- */
function manBuild(c,x,y,s,p,near){c.save();c.translate(x,y);c.scale(s,s);const H=70+415*clamp(p,0,1);c.save();c.beginPath();c.rect(-300,-H,600,H+30);c.clip();c.translate(0,-GROUND);manDim=true;bigMan(c,0,1,0);manDim=false;c.restore();
  if(p<1){const T=Math.min(485,H+70);for(const d of[-1,1])line(c,[[d*112,0],[d*112,-T]],'#5d6478',7);for(let h=60;h<T;h+=62){line(c,[[-118,-h],[118,-h]],'#8a8fa0',5);line(c,[[-112,-h],[112,-h+62]],'#5d647888',3)}for(const d of[-1,1])if(near)burner(c,d*74,-Math.floor((T-20)/62)*62+2,.55,d+3,1,.4,{top:'#ff8a2e'})}c.restore()}
let manDim=false;
/* where he can be seen from: everywhere with a horizon */
const NOMAN=new Set(['man','embers','jumbo','spare','temple','bunker','warehouse','airport','mart','office','void','moon','cheese','sea','cloud','exodus','gas','mirror','dust']);
function horizon(c){if(S.in||NOMAN.has(S.art))return;const p=mode==='hunt'&&RUN?RUN.stop/RUN.total:si/(STAGES.length-1);c.save();c.globalAlpha=.8;manBuild(c,1548,GROUND+2,.36,p);c.restore()}

const arrive=()=>mode!=='hunt'||!RUN||S.id==='man'?null:[S.name,twistOn(S.id)?TWISTS[RUN.cur.twist].n+'. '+TWISTS[RUN.cur.twist].p:S.shots+' things to fling. '+(S.fresh.length?'New toy: '+LINEUP[S.fresh[0]].name+' '+LINEUP[S.fresh[0]].trick+'.':mouthOff()||line1('arrive'))];

/* ---------- The map: a city, not a queue ---------- */
const PLACE={};{const ids=mix2(POOLS.flat()),R=[[212,13],[284,16],[356,18],[428,20],[500,34]];let k=0;for(const[r,n]of R)for(let i=0;i<n&&k<ids.length;i++,k++){const a=(-9+i*(198/(n-1)))*Math.PI/180;PLACE[ids[k]]=[800+Math.cos(a)*r*1.27,300+Math.sin(a)*r]}for(;k<ids.length;k++)PLACE[ids[k]]=[120+(k%4)*46,840]}
{const[x,y]=PLACE.spankys,k=Object.keys(PLACE).filter(k=>k!=='spankys').sort((a,b)=>Math.hypot(PLACE[a][0]-x,PLACE[a][1]-y)-Math.hypot(PLACE[b][0]-x,PLACE[b][1]-y))[0];[PLACE[k],PLACE.glamcocks]=[PLACE.glamcocks,PLACE[k]]}
function mix2(a){const r=rng(5);a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function cityMap(c){c.fillStyle='#e6cf9f';c.fillRect(0,0,1600,900);const r=rng(12);for(let i=0;i<120;i++){c.globalAlpha=.07;circ(c,r()*1600,r()*900,8+r()*40,'#a87a42')}c.globalAlpha=1;const I='#6b4426',W=(s,x,y,z=20,k=I,a=0)=>{c.save();c.translate(x,y);c.rotate(a);c.font='700 '+z+'px "Bradley Hand","Segoe Print","Comic Sans MS",cursive';c.textAlign='center';c.fillStyle=k;c.fillText(s,0,0);c.restore()};
  c.strokeStyle='#c9a468';for(const R of[212,284,356,428,500]){c.lineWidth=15;c.beginPath();c.ellipse(800,300,R*1.27,R,0,-.2,Math.PI+.2);c.stroke()}for(let i=0;i<=12;i++){const a=(-9+i*16.5)*Math.PI/180;line(c,[[800+Math.cos(a)*200*1.27,300+Math.sin(a)*200],[800+Math.cos(a)*512*1.27,300+Math.sin(a)*512]],'#c9a468',10)}
  manBuild(c,800,350,.36,RUN.stop/RUN.total,0);W('THE MAN',800,380,19);W(plural(RUN.total-RUN.stop)+' until he burns',800,404,18,'#a0244a');for(let l=0;l<4;l++)line(c,[[766+l*8,148-l*16],[834-l*8,148-l*16]],I,4);W('temple (shh)',890,140,16);for(let x=130;x<1500;x+=40)line(c,[[x,72],[x,90]],I,2.5);line(c,[[130,80],[1480,80]],I,2);W('trash fence: end of world',1330,64,17);rr(c,440,8,720,54,6,'#ead2a4');W('WHERE THE FUCK ARE WE?',800,48,40,'#a0244a');
  const T=RUN.trail.map(q=>({...q,p:PLACE[q.id]})).filter(q=>q.p),cur=PLACE[S.id]&&RUN.phase==='play'?PLACE[S.id]:null;for(const id in PLACE)if(!SECRET[id]||LIFE.found.includes(id))circ(c,...PLACE[id],7,won.has(id)?'#2fb7a8':'#a5794c');c.save();c.setLineDash([4,12]);const P=T.map(q=>q.p);if(cur)P.push(cur);if(P.length>1)line(c,P,'#c4205e',6);c.restore();
  T.forEach((q,i)=>{const[x,y]=q.p;circ(c,x,y,18,INK);circ(c,x,y,14.5,q.quit?'#b9a98a':'#2fb7a8');txt(c,q.quit?'x':i+1,x,y+6,16,q.quit?INK:'#fff')});
  if(cur){c.save();c.translate(cur[0],cur[1]-40);c.scale(.6,.6);fairy(c,0,1,'dance',1);c.restore()}
  const pn=plotNo();if(pn){const[ox,oy]=plotAt(pn-1),[nx,ny]=plot();c.save();c.setLineDash([3,14]);line(c,[[ox,oy],[nx,ny]],'#14665f99',6);c.restore();for(const d of[-1,1])line(c,[[ox-13,oy-13*d],[ox+13,oy+13*d]],'#14665f',6);W('you used to live here',ox,oy+34,17,'#14665f')}
  if(RUN.leads)for(const l of RUN.leads){const[x,y]=PLACE[l.id];glow(c,x,y,80,'#ffd23e',1);circ(c,x,y,21,INK);circ(c,x,y,16,'#ffd23e')}
  W('numbered: parties you saved',800,868,18,'#14665f');
}
function huntMap(){const m=$('map');m.hidden=false;m.innerHTML='';delete m.dataset.done;const sh=mapSheet(false),tip=el('div'),sq=document.createElement('canvas'),nm=el('b'),why=el('p');tip.id='tip';tip.hidden=true;sq.width=960;sq.height=540;sq.className='shot';tip.append(nm,sq,why);
  const spots=[...RUN.trail.map(q=>({id:q.id,s:q.quit?'You gave up here.':'You saved this one and went home with: '+LOOT[q.id].n.toLowerCase()+'.'})),...(RUN.leads||[]).map(l=>({id:l.id,l,s:'To take home: '+LOOT[l.id].n.toLowerCase()+'.'+(l.stray?' '+STRAYS[l.stray].n+' wants to join you.':'')}))];if(RUN.phase==='play'&&PLACE[S.id])spots.push({id:S.id,s:'You are here.'});
  for(const o of spots){const[x,y]=PLACE[o.id]||[0,0];if(!x)continue;const b=el('button');b.style.left=x/16+'%';b.style.top=y/9+'%';b.setAttribute('aria-label',STAGES[idx(o.id)].name);const on=()=>{nm.textContent=STAGES[idx(o.id)].name;sq.getContext('2d').drawImage(stagePic(idx(o.id)),0,0);why.textContent=o.s;tip.hidden=false;const w=sh.clientWidth,h=sh.clientHeight,W=tip.offsetWidth,H=tip.offsetHeight,X=x/1600*w,Y=y/900*h;tip.style.left=clamp(X+(X>w/2?-W-34:34),4,w-W-4)+'px';tip.style.top=clamp(Y-H/2,4,Math.max(4,h-H-4))+'px'};b.onmouseenter=b.onfocus=on;b.onmouseleave=b.onblur=()=>{tip.hidden=true};b.onclick=()=>{if(o.l)choose(o.l)};sh.append(b)}
  sh.append(tip);m.append(sh)}

/* ---------- Scenes ---------- */
const campNow=o=>({items:RUN.items,big:RUN.big,strays:RUN.strays,rules:RUN.rules,man:RUN.stop/RUN.total,sky:RUN.items.length>12?1+RUN.items.length%2:RUN.items.length%3,...o});
const thingOf=k=>k.startsWith('s:')?{n:STRAYS[k.slice(2)].n+' moves in',why:STRAYS[k.slice(2)].p+'.'}:/^r\d$/.test(k)?RULES[+k[1]]:k.startsWith('b:')?{n:'A bigger one',why:pick2(k,['You already had one. It was lonely, and small.','The old one\'s inside it.','Nobody asked. Everybody clapped.','It didn\'t fit in the truck. You bought a truck.'])}:LOOT[k];
const pick2=(k,A)=>A[[...k].reduce((h,q)=>h+q.charCodeAt(0),0)%A.length];
/* the title, then the excuse */
function excuse(c,n,why,a=1){c.save();c.globalAlpha=a;c.textAlign='center';c.lineJoin='round';c.font='italic 800 58px "Avenir Next",sans-serif';c.strokeStyle=INK;c.lineWidth=15;c.strokeText(n,800,98);c.fillStyle='#ffd23e';c.fillText(n,800,98);if(why)cap(c,why,160,33);c.restore()}
let PHOTO=null;
function groupPhoto(){if(PHOTO)return PHOTO;const q=document.createElement('canvas');q.width=1600;q.height=1040;const c=q.getContext('2d'),v={x0:0,x1:1600,y0:0,y1:900};c.fillStyle='#fffdf6';c.fillRect(0,0,1600,1040);c.save();c.beginPath();c.rect(36,36,1528,820);c.clip();c.translate(36,0);c.scale(.955,.955);drawCamp(c,v,2.6,.35,campNow({burn:5,sky:2}));c.restore();
  const g=c.createRadialGradient(800,440,380,800,440,960);g.addColorStop(0,'#0000');g.addColorStop(1,'#2a103055');c.fillStyle=g;c.fillRect(36,36,1528,820);c.textAlign='center';c.fillStyle=INK;c.font='700 58px "Bradley Hand","Segoe Print","Comic Sans MS",cursive';c.fillText(campName(RUN.items.length),800,930);c.font='600 30px "Bradley Hand","Segoe Print","Comic Sans MS",cursive';c.fillText('Best week of our lives. Nobody can remember it.',800,984);c.font='700 20px "Avenir Next",sans-serif';c.fillStyle='#a0244a';c.fillText('SEND THE FAIRIES',800,1022);return PHOTO=q}
/* somebody new, with a suitcase and a tent from a petrol station */
function newbie(c,x,y,s,t,o={}){adultAt(c,x,y,s,{skin:SK[4],hair:HR[1],top:'#ffd98a',legs:'#6b7a5a',arms:[[[-13,-82],[-24,-62],[-28,-40]],[[13,-82],[24,-64],[22,-44]]],...o});c.save();c.translate(x,y);c.scale(s,s);boxy(c,-54,-40,30,40,'#5b8def',4);line(c,[[-46,-40],[-46,-52],[-32,-52],[-32,-40]],INK,3);line(c,[[-7,-88],[0,-62],[7,-88]],'#2f7fd0',2);rr(c,-6,-64,12,15,2,'#fff');c.restore()}
Object.assign(INTERLUDES,{
 intro:{d:11.5,song:14,tr:0,mood:'alone',draw(c,v,t){PHOTO=null;const again=RUN.n>1,w=clamp((t-.2)/2,0,1),up=t>2.3&&t<4;
   sky(c,v,[[0,'#b9a78c'],[.6,'#dcc7a2'],[1,'#ead9b4']]);hills(c,v,752,40,'#c2a985',611,250);playa(c,v,'#dcc79f','#b8976a');manBuild(c,1330,GROUND-4,.4,0,1);
   const x=v.x0-80+w*(650-v.x0);if(t>2.3){if(up)c.save(),poly(c,[[800,GROUND+10],[890,GROUND-104],[980,GROUND+10]],INK),poly(c,[[810,GROUND+6],[890,GROUND-94],[970,GROUND+6]],'#ffd23e'),poly(c,[[890,GROUND-94],[910,GROUND+6],[870,GROUND+6]],'#e0a82a'),c.restore();else{const q=t-4;if(q<1.4){c.save();c.translate(890+q*520,GROUND-30-q*330);c.rotate(q*4);sadTent(c,0,0,1.05,t);c.restore()}}}
   newbieMe(c,x,GROUND+20,2.1,t,w<1);line(c,[[410,GROUND+6],[410,GROUND-92]],'#8a5a3b',8);sign(c,410,GROUND-124,150,42,'PLOT 8:45 & WHY','#c79a6b',INK);
   for(let i=0;i<12;i++){const W=v.x1-v.x0,X=v.x0+((i*233+t*(70+i*9))%(W+300))-150;dusty(c,X,500+(i*71)%340,200+i%3*70,.45)}
   if(t>5.2){const q=ease((t-5.2)/.9);c.save();c.translate(v.x1+80-(v.x1+80-1040)*q,GROUND-60-Math.sin(q*3.1)*330);c.scale(1.6,1.6);if(q<1)c.rotate(-1.6);fairy(c,0,t,q<1?'fly':'dance',t*2);c.restore();if(t>6.1)bub(c,t<8.8?'Buzzkills are ruining the parties. Fling us at them!':'Then keep whatever\'s left. That\'s how you get a camp.',1040,GROUND-345,27)}
   cap(c,beatOf(t,again?[[0,'You sold the camp to a man called Brad.'],[2.4,'So it\'s just you and the tent again.'],[4.2,'It\'s just you again.'],[5.8,'']]:[[0,'You came to Burning Man on your own.'],[2.4,'You did bring a tent.'],[4.2,'You had a tent.'],[5.8,'']]),110,38)}},
 /* one new thing at a time, each a perfectly good idea */
 build:{d:8,song:16,tr:0,lv:2,mood:'bell',draw(c,v,t,o){const L=4.35,i=Math.floor((t-.7)/L),u=(t-.7)-i*L,Q=o.seq,on=i>=0&&i<Q.length,hide=new Set(i<0?Q:Q.slice(i+1)),fly=on?{[Q[i].replace(/^b:/,'')]:clamp(u/.95,0,1)}:{},gone=Q.filter((k,j)=>j>i&&LOOT[k]&&!k.startsWith('s:')).length;
   if(on&&u>.6&&o.hit!==i){o.hit=i;Sound.fx(LOOT[Q[i]]?.z==='B'||Q[i][0]==='r'?'boom':'clunk')}
   const rules=RUN.rules;c.save();if(on&&u>.58&&u<.9&&!calm)c.translate(Math.sin(t*90)*5*(1-u),Math.cos(t*70)*5*(1-u));drawCamp(c,v,t,t*1.6,campNow({n:RUN.items.length-gone,fly,hide,rules}));c.restore();
   if(on&&u>.55){const T=thingOf(Q[i]);excuse(c,T.n,u>1.05?T.why:'',ease((u-.55)/.2)*(1-ease((u-L+.25)/.25)))}else if(i<0&&!RUN.trail[1])excuse(c,'Home','Meet the camp.',ease(t/.4));
   if(o.over&&i>=Q.length)excuse(c,'SATURDAY NIGHT','You did it. You built a camp. Now go and burn a man.',ease((t-.7-Q.length*L)/.3))}},
 look:{d:900,song:16,tr:0,lv:2,mood:'bell',draw(c,v,t){drawCamp(c,v,t,t*1.6,campNow());const n=RUN.items.length;excuse(c,campName(n),n?n+' thing'+(n>1?'s':'')+', '+RUN.strays.length+' friend'+(RUN.strays.length===1?'':'s')+', '+(n>14?'one complaint an hour.':n>7?'several concerns.':'no regrets yet.'):'It\'s got potential. It\'s got nothing else.',ease(t/.4))}},
 party:{d:19,song:16,tr:0,lv:4,drop:1,mood:'bell',draw(c,v,t,o){const F=10.5;if(t<F+.15||t>F+7.6){drawCamp(c,v,t,t*2.1,campNow({burn:3+t*.35,sky:2,n:Math.max(8,RUN.items.length)}));cap(c,beatOf(t,[[0,'Everybody you picked up. Everything you dragged home.'],[4.2,'It\'s loud. It\'s ugly. There\'s a goat.'],[7.6,'Everyone in for a photo! Squeeze up! Say "RADICAL INCLUSION"!']]),110,36)}
   else{const p=groupPhoto(),q=ease((t-F)/.5);c.fillStyle='#120824';c.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);c.save();c.translate(800,450+(1-q)*60);c.rotate(-.025);c.scale(.78,.78);rr(c,-808,-512,1632,1064,6,'#0006');c.drawImage(p,-800,-520);c.restore()}
   if(t>F&&!o.snap){o.snap=1;Sound.fx('ding')}if(t>F&&t<F+.7){c.fillStyle='#fff';c.globalAlpha=1-(t-F)/.7;c.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);c.globalAlpha=1}}},});
/* you, before any of this happened */
function newbieMe(c,x,y,s,t,walk,sad){me(c,x,y-(walk?Math.abs(Math.sin(t*7))*5:0),s,t,0,0);c.save();c.translate(x,y);c.scale(s,s);boxy(c,-62,-40,30,40,'#a0244a',4);line(c,[[-54,-40],[-54,-52],[-40,-52],[-40,-40]],INK,3);c.restore()}
const DISCO=LINEUP.findIndex(l=>/disco/i.test(l.name));
