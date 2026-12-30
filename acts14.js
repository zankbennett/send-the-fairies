'use strict';
/* The jumbo jet. For a few years there really was one parked on the playa: no tail, no engines, the wings sawn down to stubs so it
   would fit on the road, the roof off upstairs for dancing, and a long staircase full of people waiting to be asked about their baggage. */
{
const G=GROUND,DECK=286,WX=1205,WY=122;
const LIVERY=['#ff3f9c','#ff9a2e','#ffd23e'],HULL='#f3eefa';
const hull=c=>{c.beginPath();c.moveTo(606,G-168);c.bezierCurveTo(612,G-236,668,G-300,716,G-342);c.bezierCurveTo(740,G-362,790,G-362,842,G-360);c.lineTo(852,G-DECK);c.lineTo(1566,G-DECK);c.lineTo(1578,G-240);c.lineTo(1562,G-200);c.lineTo(1580,G-150);c.lineTo(1560,G-92);c.lineTo(760,G-78);c.bezierCurveTo(690,G-80,612,G-112,606,G-168);c.closePath()};
const wing=(c,f)=>{c.save();c.translate(WX,G-WY-8);c.rotate(f);poly(c,[[-104,-12],[96,-12],[112,2],[94,10],[104,20],[78,26],[-84,26],[-112,10]],INK);poly(c,[[-98,-7],[92,-7],[104,2],[86,9],[95,17],[76,21],[-82,21],[-104,8]],'#d9d3e6');rr(c,-92,-7,178,6,2,'#fff');for(let i=0;i<9;i++)circ(c,-84+i*20,12,2,'#8a83a0');rr(c,-22,2,84,15,2,'#ffd23e');txt(c,'NO STEP. OK, STEP',20,13,8.4,INK);c.restore()};
/* cabin crew, in what's left of the uniform */
const crew=(c,x,y,s,n,t,arms)=>{adultAt(c,x,y,s,{skin:SK[n%5],hair:HR[(n*2)%5],bun:n%2===0,beard:n%2?9:0,top:'#23407a',legs:'#23407a',lx:Math.sin(t+n)*1.5,arms});c.save();c.translate(x,y);c.scale(s,s);poly(c,[[-15,-115],[15,-115],[11,-127],[-11,-127]],INK);poly(c,[[-12,-117],[12,-117],[9,-125],[-9,-125]],'#ff3f9c');poly(c,[[-6,-86],[6,-86],[0,-74]],'#ffd23e');c.restore()};
VENUE_ART.jumbo={still(c,v){desert(c,v,[[0,'#160d3c'],[.42,'#6a2d78'],[.75,'#e8708a'],[1,'#ffc27a']],'#5b3062','#472450',60);playa(c,v,'#d9ad94','#93647a');
  ell(c,1080,G+6,520,20,'#2a123a66');
  // a very long trailer
  rr(c,690,G-82,850,22,5,INK);rr(c,693,G-79,844,16,4,'#ffb52e');for(let i=0;i<34;i++)poly(c,[[700+i*25,G-79],[711+i*25,G-79],[703+i*25,G-63],[692+i*25,G-63]],'#2a1a3a');
  for(const x of[742,794,846,1320,1372,1424,1476]){circ(c,x,G-26,28,INK);circ(c,x,G-26,24,'#3a3348');circ(c,x,G-26,11,'#c3c8d6');circ(c,x,G-26,4,INK)}
  c.fillStyle=INK;c.strokeStyle=INK;c.lineWidth=11;c.lineJoin='round';hull(c);c.stroke();c.fillStyle=HULL;c.fill();
  c.save();hull(c);c.clip();const g=c.createLinearGradient(0,G-360,0,G-78);g.addColorStop(0,'#ffffff00');g.addColorStop(.5,'#c9a8dc22');g.addColorStop(1,'#5a2a7a99');c.fillStyle=g;c.fillRect(600,G-370,1000,300);
  LIVERY.forEach((k,i)=>{c.strokeStyle=k;c.lineWidth=11;c.beginPath();c.moveTo(590,G-120+i*11);c.bezierCurveTo(760,G-150+i*11,1000,G-124+i*11,1600,G-150+i*11);c.stroke()});
  for(let x=690;x<1570;x+=74)line(c,[[x,G-350],[x,G-80]],'#8a7aa22e',2);
  for(let i=0;i<5;i++)rr(c,1060+i*96,G-276,60,5,2,'#8a7aa244');c.restore();
  // the cut end: insulation, wiring and plywood
  poly(c,[[1548,G-DECK+5],[1563,G-DECK+5],[1573,G-240],[1557,G-200],[1575,G-150],[1556,G-97],[1540,G-97]],'#c98a52');for(let i=0;i<6;i++)line(c,[[1562,G-262+i*28],[1586+i%2*12,G-256+i*28],[1594,G-240+i*28]],LED[i%5],3);
  // windscreen, a nose cone and a smile
  poly(c,[[672,G-306],[712,G-337],[752,G-337],[752,G-309]],INK);poly(c,[[682,G-309],[713,G-332],[728,G-332],[728,G-312]],'#8fe0ff');rr(c,733,G-332,15,20,2,'#8fe0ff');
  for(const u of[772,796,820])rr(c,u-8,G-335,17,22,7,INK),rr(c,u-6,G-333,13,18,5,'#ffcf6b');
  c.strokeStyle='#d4285f';c.lineWidth=6;c.beginPath();c.moveTo(622,G-150);c.quadraticCurveTo(650,G-116,696,G-124);c.stroke();
  // the way in
  rr(c,701,G-226,54,92,8,INK);rr(c,705,G-222,46,86,6,'#ff7ab8');rr(c,711,G-216,34,80,4,'#ffe0a0');
  for(let i=0;i<11;i++)rr(c,790+i*66,G-222,31,38,12,INK),rr(c,793+i*66,G-219,25,32,10,'#4a2468');
  // roof deck, rails
  rr(c,852,G-DECK-5,226,10,2,'#b9763f');for(let x=862;x<1078;x+=30)line(c,[[x,G-DECK-4],[x,G-DECK-48]],'#6a5a86',4);line(c,[[858,G-DECK-48],[1072,G-DECK-48]],'#d9d3e6',5);
  // the stairs up to it
  for(const d of[0,1])line(c,[[424+d*10,G-6],[702,G-222+d*20]],INK,10);poly(c,[[424,G],[704,G-134],[704,G-116],[474,G]],INK);poly(c,[[440,G-5],[700,G-128],[700,G-122],[472,G-5]],'#8b93a8');
  for(let i=0;i<11;i++){const x=432+i*24.5,y=G-6-i*12.8;rr(c,x,y-6,29,8,2,INK);rr(c,x+1.5,y-4.5,26,4,1,i%2?'#ffd23e':'#fff')}
  for(const x of[520,640]){line(c,[[x,G-14],[x,G-48-(x-520)*.42]],INK,8);circ(c,x,G-11,12,INK);circ(c,x,G-11,5,'#c3c8d6')}},
 live(c,v,t,b,hot,party){const p=party?partyT:0,on=i=>(i+Math.floor(b*2))%2,q=1-b%1;
  // it's busy in there
  for(let i=0;i<11;i++){const x=805+i*66;c.save();c.beginPath();c.roundRect(x-12,G-219,25,32,10);c.clip();rr(c,x-12,G-219,25,32,0,LED[(i+Math.floor(b))%5]);const j=Math.abs(Math.sin(b*Math.PI+i))*5;if(i%3===1){ell(c,x+1,G-200,9,11,SK[i%5]);line(c,[[x-7,G-212],[x+9,G-212]],HR[i%5],8);circ(c,x-3,G-203,1.6,INK);circ(c,x+5,G-203,1.6,INK);ell(c,x+1,G-196,3.5,2.6,'#a0244a')}else{circ(c,x,G-204-j,7,'#1c0c2c');rr(c,x-8,G-197-j,17,22,6,'#1c0c2c');line(c,[[x-6,G-194-j],[x-10,G-212-j]],'#1c0c2c',4);line(c,[[x+7,G-194-j],[x+11,G-212-j]],'#1c0c2c',4)}c.restore()}
  // fairy lights along the hull and under the trailer
  for(let i=0;i<27;i++){const x=866+i*26,y=G-DECK+11+Math.sin(i*1.05)*4,k=LED[i%5];circ(c,x,y,3.4,on(i)?'#fff':k);if(on(i))glow(c,x,y,15,k,.8)}
  for(let i=0;i<7;i++)glow(c,760+i*122,G-20,88,LED[(i+Math.floor(b/2))%5],.35+q*.2);
  // the wing flaps. It isn't helping
  wing(c,party?Math.sin(t*15)*.13:0);if(party)for(let i=0;i<5;i++){const u=(t*1.4+i/5)%1;c.save();c.globalAlpha=(1-u)*.4;circ(c,WX-70+i*40,G-WY+34+u*44,11+u*22,'#e8c8b4');c.restore()}
  // upstairs: a DJ in the cockpit, and nobody flying it
  c.save();c.translate(792,G-358-Math.abs(Math.sin(b*Math.PI))*3);djGuy(c,0,0,.62,t,0);c.restore();rr(c,756,G-376,74,20,4,INK);rr(c,759,G-373,68,15,3,'#7a4bd0');txt(c,'CAPTAIN-ISH',793,G-362,9.5,'#fff');
  // the queue on the stairs
  const st=i=>[444+i*24.5,G-12-i*12.8];for(const[i,n]of[[9.2,4],[7,1],[4.8,3],[2.6,2]]){const[x,y]=st(i);burner(c,x,y,.74,n,t+n,b*.5+n,{lx:1.6})}
  crew(c,728,G-138,.72,2,t,[[[-13,-82],[-27,-94],[-24,-118+Math.sin(t*5)*6]],[[13,-82],[23,-66],[16,-54]]]);
  // insecurity
  const beep=Math.sin(t*1.9)>.55;for(const x of[352,420]){rr(c,x-7,G-158,14,158,3,INK);rr(c,x-4,G-155,8,152,2,beep?'#ff3a3a':'#7dffea')}rr(c,335,G-184,102,28,4,INK);rr(c,338,G-181,96,22,3,'#23407a');txt(c,'INSECURITY',386,G-165,14,'#fff');if(beep)glow(c,386,G-110,80,'#ff3a3a',.6);
  for(const[y,h,w,k,s]of[[0,34,60,'#8a5a3b','MY EX'],[34,26,48,'#5b8def','MUM'],[60,21,38,'#c4527e','2009']]){boxy(c,604-w/2,G-y-h,w,h,k,4);txt(c,s,604,G-y-h/2+4,11,'#fff')}
  sign(c,560,196,430,56,'THE 747','#23407a','#ffd23e',42);sign(c,560,264,382,28,'WINGS REMOVED FOR YOUR COMFORT','#ff3f9c','#fff',16);
  if(party){const w=ease(clamp(p/.6,0,1));c.save();c.globalAlpha=w;sign(c,1240,G-DECK-96+Math.sin(t*3)*4,300,40,'NOW LEAVING (NO)','#7dffea',INK,24);c.restore();for(let i=0;i<26;i++){const u=(t*.7+i/26)%1;c.save();c.globalAlpha=1-u;c.translate(1580+u*260,G-190+Math.sin(i*2.7)*u*130);c.rotate(u*9+i);rr(c,-7,-4,14,8,1,LED[i%5]);c.restore()}}
  else bub(c,cyc(t,4.4,['Anything to declare? Feelings?','This one\'s too heavy. It\'s your MOTHER.','Is this the queue for the queue?','Window or aisle? There\'s no floor.','It beeped. That\'s your heart, love.','We have landed. We never left.','Where are the rest of the wings?','I\'m platinum. Emotionally.','Doors to manual. Trousers to optional.']),505,G-272,15)}};
TOUCH.jumbo=(c,v,t)=>{critter(c,'raccoon',536,G+4,.95,t);rr(c,552,G-17,20,14,3,INK);rr(c,554,G-15,16,10,2,'#ffd23e')};
/* both of these are already in the picture, so all they add is an edge to land on */
Object.assign(PIECES,{jetdeck(c,b,w,h,x,y){rr(c,x,y,w,h,3,INK);rr(c,x+2,y+2,w-4,h-4,2,'#c98a52');for(let i=1;i<w/28;i++)line(c,[[x+i*28,y+3],[x+i*28,-y-3]],'#8a5a30',2)},jetwing(){}});
DRAW.airstairs=(c,t)=>{poly(c,[[-62,0],[50,-124],[62,-124],[62,0]],INK);poly(c,[[-46,-6],[52,-114],[56,-114],[56,-6]],'#8b93a8');for(let i=0;i<7;i++){rr(c,-60+i*16,-14-i*18,25,8,2,INK);rr(c,-58+i*16,-12-i*18,21,4,1,i%2?'#ffd23e':'#fff')}line(c,[[-62,-46],[48,-170],[62,-170],[62,-120]],INK,8);line(c,[[-62,-46],[48,-170],[62,-170],[62,-120]],'#ff3f9c',4);for(const u of[-30,40]){circ(c,u,-3,11,INK);circ(c,u,-3,5,'#c3c8d6')}};
STAGES.push({name:'The 747 (Most of It)',art:'jumbo',id:'jumbo',song:0,tr:0,g:1,nocar:1,sky:9,noflip:1,dim:'#1a082810',crowd:'#3a1a40',hat:'phone',line:[0,13,3,16,1,4],
 build(a){a.mov('jetdeck',965,DECK-12,226,14);a.k(9,905,DECK+2);a.b('cooler',958,DECK+2,50,38);a.k(1,1026,DECK+2);
  let y=fr(a,'truss',[900,1010],0,96);a.k(0,955,0);a.b('suitcase',925,y,60,38);a.b('suitcase',925,y+38,50,32);
  a.mov('jetwing',WX,WY,200,16);a.b('suitcase',1150,WY+16,54,38);a.k(4,1206,WY+16);a.b('crate',1262,WY+16,44,40);
  a.b('suitcase',1130,0,80,50);
  y=fr(a,'wood',[1350,1470],0,100);a.k(14,1410,0);a.b('suitcase',1380,y,76,44);a.b('suitcase',1380,y+44,60,36);a.b('keg',1446,y,46,46);a.k(3,1380,y+80)}});
LINES.signs.push('GATE CLOSED. GATE LOST','CARRY ON. PLEASE, CARRY ON');LINES.party.push('Cabin crew, arms and legs to manual!');LINES.sky.push('WHOEVER PARKED THE 747: YOUR LIGHTS ARE ON');
jokes('jumbo',`
launch|Doors to manual, legs to wherever!
launch|This is your fairy speaking!
launch|Brace! BRACE! Oh, I love this bit!
launch|I've only got hand luggage!
grump|The wings are missing. Who signed for that?
grump|Your bag's fine. It's you that's over the limit.
grump|Those stairs have no handrail inspection sticker.
grump|I paid extra for legroom. There's no plane.
grump|Seat backs upright. Backs of anything upright.
grump|There is a DJ in the cockpit and he's asleep.
grump|This aircraft has no tail and a very bad attitude.
won|I checked my baggage and I don't want it back!
won|Upgrade me! I'm horizontal already!
won|I left my ex on the carousel!
party|We've been cruising at zero feet all night!
party|I've joined the club. The snack club.
party|The oxygen mask fell down. It's glitter!
party|Dave's in the hold. Dave's always in the hold.
party|Turn left for first class. Turn right for Kevin.
signs|EMOTIONAL BAGGAGE: TWO PIECES MAX
signs|MIND THE GAP WHERE THE WING WAS
signs|INSECURITY: REMOVE SHOES AND EXES
signs|NEAREST EXIT IS THE WHOLE BACK END
sky|FLIGHT 747 TO GERLACH: DELAYED FOREVER
sky|LOST: TWO WINGS, LARGE, SENTIMENTAL
arrive|It took weeks to drag it here. It's got one flight of stairs.
arrive|They sawed the wings off so it'd fit through Gerlach.
arrive|It's a real jumbo jet. Nobody's flown it. Everybody's danced on it.
win|YOU HAVE REACHED CRUISING ATTITUDE
win|BAGGAGE: LOST. GOOD.
lose|YOUR FLIGHT HAS BEEN CANCELLED BY A MAN CALLED GREG
lose|PLEASE RETURN TO YOUR FEELINGS
`);
}
