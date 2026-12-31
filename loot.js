'use strict';
/* Your camp. You turn up alone with a tent from a petrol station. Every party you save sends something home with you, each
   thing makes perfect sense at the time, and by Saturday you are running the worst camp on the playa.
   id | layer (B back, M middle, F front, A hanging) | drawing[:detail] | what it is | why it was a good idea */
const LOOT={};`airport|F|trolley|A luggage trolley|It's got wheels. That's basically infrastructure.
mart|F|jugs|Forty gallons of water|You're the only camp with any. You'll never drink it.
gas|M|hotdog|A truck-stop hot dog roller|They've been turning since March. They're fine.
dust|M|couch:#b5476f|A couch that blew in|Nobody claimed it. It's warm. Don't ask.
greet|F|bell|The welcome bell|Every new person rings it. Every. Single. One.
queue|F|cones|Eleven traffic cones|People queue at cones. You don't have to have anything.
camp|B|shade|A shade structure, nearly|It'll stay up as long as nobody leans, sings or hopes.
pave|F|road|Your own private road|Four metres long. It has a speed limit.
moth|B|lamp|A very big lamp|To attract moths. It attracted Horny Steve.
brunch|M|fountain:#ffb347|A mimosa fountain|It's vitamin C. It's basically medicine.
yoga|M|gong|A gong|For mindfulness. At 6am. For the whole block.
street|F|street|A stolen street sign|You're an address now. People have addresses.
roller|F|floor|A light-up dance floor|It's only two metres. It's intimate.
breath|F|zen:HAAAAAH|Man Still Breathing Out|He started on Monday. He'll stop when he's ready.
pants|M|rack|A rack of emergency trousers|For guests. You've got a guest policy now.
pets|F|goat|A goat|She's your emotional support goat. She hates you.
limon|M|bar:LIMONCELLO|A small limoncello bar|It's just the one bar. It's a SMALL bar.
pool|M|flamingo|An inflatable flamingo|There's no pool. That's what makes it art.
cacao|M|cauldron|A cauldron of ceremonial cacao|It's hot chocolate with a waiver.
coach|B|wall|A flower wall|For photos. Of people being present.
book|M|shelf|A lending library|Three books. Two of them are about you.
tutu|M|tutus|Nineteen tutus|One for every day. You've lost count of the days.
slip|F|paddle|A paddling pool|For the community. The community is in it now.
foam|M|foam|A foam cannon|It's hygiene.
bikes|F|bikes|A pile of bikes|None of them are yours. All of them are yours.
sk8|M|pho|A bottomless pot of pho|It's been going since Tuesday. So has the cook.
bikepark|M|kicker|A jump, for bikes|It points at the neighbours. That's where the mattress is.
costume|B|runway|A rail of free clothes|You've given away nine coats. You're wearing the tenth.
trap|B|mandala|A spinning thing to look at|Three people are under it. You don't know them.
embers|F|ashes|A bucket of warm ashes|It's still going. You've put it in the tent. For the cosiness.
rvparty|B|rv|An RV|Just for the toilet. And the shower. And the list you're now on.
wings|B|wings|Nine-foot wings|You stand in front of them. That's the whole thing.
chute|B|chute|Most of a parachute|It fell out of the sky. That's called provision.
bounce|M|tramp|A trampoline|Your insurance is a man called Clive who believes in you.
swing|M|swing|A swing|It's a normal swing. Please stop asking.
selfie|F|ring|A ring light|You're documenting. It's a DOCUMENTARY.
bath|M|bath|A sound bath with a real bath|Derek comes with it. Derek is in it.
playground|B|hoop|A ring of fire|It's four metres wide. It's for ambience.
warehouse|B|stack|A sound system|It's just for the camp. The camp and Nevada.
silent|F|phones|Two hundred headphones|So nobody's disturbed. Everyone's on a different song.
bubbles|M|fountain:#ffe9a0|A champagne tower|It's not a VIP thing. It's a bubbles thing.
trinket|F|crate|900 gifted trinkets|Every one's meaningful. You can't shut the lid.
midway|B|wheel|A Ferris wheel|A small one. For the kids. There are no kids.
candy|F|lolly|A giant lollipop|Somebody's licked it. Everybody's licked it.
pony|F|horse|A sparkle horse|She does nothing and needs everything.
whomp|B|flame|A flame tower|It's how people find you. And the fire department.
ship|B|mast|A mast|You haven't got a ship. You've got a mast and a dream.
dome|B|dome|A geodesic dome|One pole left over. It'll be fine. It won't.
thunder|B|cage|A cage|For disputes. You've got disputes now.
lost|F|boxs:LOST PROPERTY|Lost property|Eleven phones, one leg, somebody's nan.
chomp|M|cherry|A cherry the size of a car|You won it. Nobody remembers the game.
duck|B|duck|A very large duck|Everyone said no duck. Everyone was wrong.
orgy|M|bed|A wipe-clean mattress|It's a CUDDLE space. There's a clipboard.
slut|M|podium|A winners' podium|Everyone got gold. You got two.
mud|F|socks|A sock-bag-sock shrine|It works. Nothing else works. You've become religious about it.
sheep|F|sheep|A sheep|She followed you home. She's got a wristband.
rope|A|macrame|A lot of rope|It's macramé. It's a hanging basket. Leave it.
talk|M|lectern|A lectern|You just want to say a few words. Every night.
center|M|coffee|A $14,000 espresso machine|You're not a coffee camp. You're a coffee COLLECTIVE.
hoa|M|rules|A list of camp rules|There are only 41. You're not THAT camp.
distrikt|B|decks:#ff3f9c|A DJ booth|He's playing 3pm until the police.
sushi|M|sushi|A sushi conveyor|In a desert. In August. It's fine.
karaoke|F|mic|A karaoke machine|It has one song. The mic can't be turned off.
medic|F|drip|A vitamin drip|You're a wellness camp now. It's vodka.
dark|B|flood|A stadium floodlight|For safety. Planes have started landing.
blinky|F|poles|Glowing poles|So nobody trips over the poles.
train|B|funnel|Half a steam train|The front half. The good half.
roof|B|tower|A rooftop bar|You didn't have a roof. Now you've got a rooftop.
white|M|couch:#fffaf0|A white velvet sofa|In a dust storm. You're having it cleaned hourly.
steam|M|clock|A brass clock|It's got nine hands. It's wrong with all of them.
pulpo|B|tentacle|One fire-breathing tentacle|He'd got eight. He won't miss it.
rheart|A|heart|A big metal heart|It's not THEIR heart. Theirs is legally distinct.
worrier|B|totem|A golden warrior head|It's got lasers. It judges people. It judged you.
arcade|M|cabinet|An arcade cabinet|It costs one dignity. You're out of credit.
chapel|B|chapel|A wedding chapel|You've married four people. One's the goat.
jumbo|B|airstairs|A staircase to a jumbo jet|There's no jet. People still queue.
milehigh|B|plane|A slice of a jumbo jet|First class. You have to turn left at the goat.
cloud|A|cloud|A private cloud|Do you have cloud storage? You do now.
ice|M|throne|An ice throne|You didn't ask for a throne. You didn't say no.
rich|M|aircon|Outdoor air conditioning|You're cooling the desert. You're HELPING.
bunker|F|hatch|A secret speakeasy|The password's on the sign. The sign's a secret.
moon|A|moon|The moon|It's a loan.
daft|B|robots|Two robot DJs|It's not them. You never said it was them.
spare|B|man|A second, smaller Man|In case the first one doesn't burn. You're a planner.
sunrise|M|griddle|A pancake griddle|You feed people. That's how it starts.
cheese|M|cheese|A wheel of moon cheese|It hums at night. So do you now.
mirror|M|mirror|A mirror from the maze|You've been talking to it. It's got notes.
words|B|words|Ten-foot steel letters|They said LOVE. You could only carry some of them.
better|B|billboard|A billboard|IT WAS BETTER NEXT YEAR. Somebody had to say it.
sea|F|anchor|An anchor|You were drifting. Everybody said so.
volcano|B|volcano|A small volcano|It's dormant. It's MOSTLY dormant.
diplo|B|cutout|A cardboard Diplo|He's not here. He's HERE, though.
void|M|void|A bit of the void|You keep your receipts in it.
hearts|M|dancer|A podium dancer|She came with the podium. Nobody's told her to stop.
trash|F|fence|A bit of trash fence|It was the end of the world. Now it's in your garden.`.split('\n').forEach(l=>{const[id,z,k,n,why]=l.split('|'),[d,v]=k.split(/:(.*)/);LOOT[id]={z,d,v,n,why}});

/* what a camp does to itself, one night at a time */
const RULES=[
 {n:'A sign',why:'So people can find you. Nobody is looking for you. Yet.'},
 {n:'A chore wheel',why:'It\'s only fair. It always lands on Deb.'},
 {n:'A mandatory camp meeting',why:'Nine a.m. Bring your feelings and a chair.'},
 {n:'Camp dues',why:'$1,400. It covers ice, vibes and your new hat.'},
 {n:'A velvet rope',why:'It\'s not a VIP area. It\'s a CONSENT-FORWARD PERIMETER.'},
 {n:'A VIP area',why:'It got crowded in the area that wasn\'t a VIP area.'},
 {n:'A statue of you',why:'The camp voted. You counted the votes.'}];
const NAMES=[[0,'ONE TENT'],[1,'CAMP ME'],[3,'CAMP ME AND THIS LOT'],[5,'CAMP NO PLAN'],[8,'CAMP NO PLAN, INC.'],[11,'THE NO PLAN COLLECTIVE'],[14,'NO PLAN: AN EXPERIENCE'],[17,'NOPLAN™ BY NO PLAN'],[20,'NOPLAN™ (LIST ONLY)']];
const campName=n=>NAMES.filter(q=>n>=q[0]).at(-1)[1];

const DRAW={
 trolley(c){for(const u of[-34,30])circ(c,u,-6,7,INK);line(c,[[-44,-14],[40,-14],[50,-78]],INK,8);line(c,[[-44,-14],[40,-14],[50,-78]],'#c3c8d6',4);boxy(c,-40,-50,44,34,'#ff5aa8');boxy(c,2,-46,34,30,'#ffd23e');boxy(c,-30,-78,50,28,'#2fb7a8');rr(c,-14,-84,16,7,3,INK)},
 jugs(c){for(const[u,v]of[[-46,0],[-10,0],[26,0],[-28,-50],[8,-50]]){rr(c,u-16,v-46,34,46,7,INK);rr(c,u-13,v-43,28,40,6,'#a6e2f7');rr(c,u-13,v-26,28,12,0,'#fff');rr(c,u-6,v-52,13,8,2,'#2f7fd0')}},
 hotdog(c,t){boxy(c,-62,-70,124,70,'#d4283c');rr(c,-54,-116,108,50,6,INK);rr(c,-50,-112,100,42,5,'#dff6ff');for(let i=0;i<4;i++){const y=-78-i*9;rr(c,-42,y,84,7,3,'#b5563a');line(c,[[-38+((t*20+i*9)%70),y+3],[-28+((t*20+i*9)%70),y+3]],'#ffd23e',2.5)}txt(c,'HOT(ISH) DOGS',0,-28,15,'#fff')},
 couch(c,t,b,k){for(const u of[-66,60])rr(c,u,-10,9,10,1,INK);boxy(c,-76,-78,152,54,k,14);boxy(c,-84,-50,168,40,k,12);line(c,[[0,-46],[0,-16]],INK,3);for(const u of[-90,64])boxy(c,u,-60,28,52,shade(k,-.12),11);rr(c,22,-60,30,20,4,'#ffd23e')},
 bell(c,t){for(const u of[-34,34])line(c,[[u,0],[u,-104]],'#7a4a2a',9);line(c,[[-42,-104],[42,-104]],'#7a4a2a',10);c.save();c.translate(0,-98);c.rotate(Math.sin(t*5)*.4);poly(c,[[-9,0],[9,0],[17,34],[27,46],[-27,46],[-17,34]],INK);poly(c,[[-6,3],[6,3],[14,34],[21,43],[-21,43],[-14,34]],GOLD);circ(c,0,50,6,INK);c.restore()},
 cones(c){for(const[u,v]of[[-52,0],[-18,4],[16,0],[50,4],[0,-34]]){poly(c,[[u-17,v],[u+17,v],[u+4,v-46],[u-4,v-46]],INK);poly(c,[[u-13,v-3],[u+13,v-3],[u+2,v-42],[u-2,v-42]],'#ff7a1f');rr(c,u-9,v-24,18,8,1,'#fff')}},
 shade(c,t){for(const[u,h]of[[-120,-170],[-20,-205],[110,-150]])line(c,[[u,0],[u+8,h]],'#8a5a3b',9);poly(c,[[-150,-168],[-16,-214],[140,-152],[120,-128+Math.sin(t*2)*5],[-10,-184],[-138,-140+Math.sin(t*3)*4]],INK);poly(c,[[-144,-166],[-16,-209],[132,-151],[116,-134+Math.sin(t*2)*5],[-10,-189],[-134,-146+Math.sin(t*3)*4]],'#e8dcc0');for(let i=0;i<9;i++)line(c,[[-120+i*26,-160+i*1],[-116+i*26,-150]],'#c3c8d6',4)},
 road(c){poly(c,[[-86,0],[86,0],[66,-22],[-66,-22]],INK);poly(c,[[-80,-2],[80,-2],[62,-20],[-62,-20]],'#4a4a58');for(let i=-2;i<3;i++)rr(c,i*30-9,-12,18,3,1,'#ffd23e');line(c,[[72,-8],[72,-78]],'#c3c8d6',4);circ(c,72,-86,19,INK);circ(c,72,-86,16,'#fff');txt(c,'5',72,-79,20,INK)},
 lamp(c,t){line(c,[[0,0],[0,-190]],INK,14);line(c,[[0,0],[0,-190]],'#8a90a6',8);glow(c,0,-190,180,'#ffe9a0',.8);poly(c,[[-60,-180],[60,-180],[32,-250],[-32,-250]],INK);poly(c,[[-54,-184],[54,-184],[29,-246],[-29,-246]],'#ffd98a');for(let i=0;i<5;i++){const a=t*(1+i*.2)+i*1.3,x=Math.cos(a)*80,y=-200+Math.sin(a*1.4)*46;for(const d of[-1,1])petal(c,x,y,d>0?-.6:Math.PI+.6,14,7,'#fff4d0')}},
 fountain(c,t,b,k){rr(c,-60,-20,120,20,4,INK);rr(c,-57,-17,114,14,3,'#fffaf0');for(let r=0;r<4;r++)for(let i=0;i<4-r;i++){const x=(i-(3-r)/2)*30,y=-22-r*30;poly(c,[[x-13,y-26],[x+13,y-26],[x+3,y-12],[x-3,y-12]],'#ffffffcc');poly(c,[[x-11,y-24],[x+11,y-24],[x+3,y-13],[x-3,y-13]],k);line(c,[[x,y-12],[x,y]],'#fff',2.5);line(c,[[x-7,y],[x+7,y]],'#fff',2.5)}for(let i=0;i<6;i++){const q=(t*.8+i/6)%1;circ(c,(i-2.5)*18*q,-150+q*130,3,k)}},
 gong(c,t){for(const u of[-58,58])line(c,[[u,0],[u,-140]],'#7a2a2a',9);line(c,[[-68,-140],[68,-140]],'#7a2a2a',11);circ(c,Math.sin(t*3)*3,-76,47,INK);circ(c,Math.sin(t*3)*3,-76,43,GOLD);circ(c,Math.sin(t*3)*3,-76,28,'#d9a23a');circ(c,Math.sin(t*3)*3,-76,13,'#ffe9a0')},
 street(c){line(c,[[0,0],[0,-124]],'#8a90a6',7);sign(c,0,-128,118,28,'MY STREET','#14665f');c.save();c.translate(0,-88);c.rotate(-.08);sign(c,0,0,104,26,'& REGRET','#a0244a');c.restore()},
 floor(c,t,b){for(let r=0;r<2;r++)for(let i=0;i<6;i++){const k=LED[(i+r+Math.floor(b))%5],w=28,x=-84+i*w+r*0,y=-r*13;poly(c,[[x-r*0,y],[x+w-2,y],[x+w-2+(3-i)*-1,y-12],[x+(3-i)*1,y-12]],k)}glow(c,0,-14,110,LED[Math.floor(b)%5],.5)},
 zen(c,t,b,s){adultAt(c,0,0,.95,{skin:SK[2],hair:HR[2],robe:'#ffe1c4',top:'#ffe1c4',legs:'#ffe1c4',zen:1,arms:[[[-13,-82],[-28,-60],[-20,-40]],[[13,-82],[28,-60],[20,-40]]]});bub(c,s+'A'.repeat(2+Math.floor(t*2)%5)+'H',0,-140,15)},
 rack(c,t){for(const u of[-62,62])line(c,[[u,0],[u,-108]],'#c3c8d6',6);line(c,[[-68,-108],[68,-108]],'#c3c8d6',7);['#4e5f8a','#d8ff3e','#a0244a','#8a7a5a','#ff5aa8'].forEach((k,i)=>{const x=-46+i*23,w=Math.sin(t*2+i)*2;poly(c,[[x-10,-104],[x+10,-104],[x+12+w,-34],[x+2+w,-34],[x,-80],[x-2+w,-34],[x-12+w,-34]],INK);poly(c,[[x-8,-102],[x+8,-102],[x+9+w,-37],[x+3+w,-37],[x,-86],[x-3+w,-37],[x-9+w,-37]],k)})},
 goat(c,t){critter(c,'goat',0,0,1.9,t)},horse(c,t){critter(c,'horse',0,0,1.5,t);for(let i=0;i<5;i++)glow(c,-30+i*17,-60-Math.sin(t*3+i)*24,14,LED[i],.9)},
 bar(c,t,b,s){boxy(c,-78,-66,156,66,'#c98a52',6);rr(c,-88,-76,176,14,4,INK);rr(c,-85,-73,170,8,3,'#ffe27a');for(const u of[-80,80])line(c,[[u,-70],[u,-150]],'#8a5a3b',6);for(let i=0;i<8;i++)poly(c,[[-92+i*23,-150],[-69+i*23,-150],[-69+i*23,-126],[-80.5+i*23,-118],[-92+i*23,-126]],i%2?'#fff':'#ffd23e');txt(c,s,0,-26,19,'#fff');for(let i=0;i<4;i++){rr(c,-50+i*30,-104,11,28,3,INK);rr(c,-48+i*30,-102,7,24,2,['#ffe27a','#5b9a3a','#ff5aa8','#7dffea'][i])}},
 flamingo(c,t){const w=Math.sin(t*2)*4;ell(c,0,-34,84,33,INK);ell(c,0,-34,79,28,'#ff8fc8');ell(c,0,-44,42,11,'#c4427e');const N=[[52,-44],[80,-84],[66,-122+w],[44,-134+w]];line(c,N,INK,24);line(c,N,'#ff8fc8',17);circ(c,42,-136+w,16,'#ff8fc8');poly(c,[[32,-140+w],[8,-126+w],[32,-124+w]],INK);circ(c,42,-140+w,3,INK)},
 cauldron(c,t){for(let i=0;i<5;i++){const h=22+Math.sin(t*8+i*2)*8;poly(c,[[-34+i*17-8,0],[-34+i*17,-h],[-34+i*17+8,0]],i%2?'#ff7a1f':'#ffd23e')}ell(c,0,-48,56,42,INK);ell(c,0,-48,51,37,'#3a3550');ell(c,0,-80,46,11,INK);ell(c,0,-80,41,8,'#6b3a1c');for(let i=0;i<3;i++){const q=(t*.6+i/3)%1;c.globalAlpha=1-q;circ(c,(i-1)*18+Math.sin(t+i)*6,-90-q*60,7+q*11,'#f0dcc8')}c.globalAlpha=1},
 wall(c){boxy(c,-104,-190,208,190,'#3f8f45',4);const r=rng(9);for(let i=0;i<46;i++)flower(c,-92+r()*184,-180+r()*168,9+r()*8,['#ff8fc8','#fff','#ffd23e','#ff5f8a'][i%4]);txt(c,'SO BLESSED',0,-90,32,INK);txt(c,'SO BLESSED',-2,-92,32,'#fff')},
 shelf(c){boxy(c,-56,-136,112,136,'#8a5a3b',4);for(let r=0;r<3;r++){rr(c,-49,-129+r*43,98,37,1,'#3a2418');for(let i=0;i<(r===1?3:7-r*2);i++)rr(c,-46+i*13,-124+r*43+(i%3)*3,11,32-(i%3)*3,1,LED[(i+r)%5])}txt(c,'BORROW A WORD',0,-140,13,INK)},
 tutus(c,t){for(const u of[-62,62])line(c,[[u,0],[u,-112]],'#c3c8d6',6);line(c,[[-68,-112],[68,-112]],'#c3c8d6',7);for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=-46+i*31,y=-92+r*44,k=LED[(i+r*2)%5];poly(c,[[x-7,y],[x+7,y],[x+23,y+24],[x+12,y+30],[x,y+25],[x-12,y+30],[x-23,y+24]],INK);poly(c,[[x-5,y+2],[x+5,y+2],[x+19,y+23],[x+11,y+27],[x,y+22],[x-11,y+27],[x-19,y+23]],k)}},
 paddle(c,t){ell(c,0,-12,88,22,INK);ell(c,0,-14,84,18,'#ff8fc8');ell(c,0,-18,70,12,'#5fd0f0');for(const[u,k]of[[-34,2],[10,3],[42,1]]){circ(c,u,-42+Math.sin(t*2+u)*2,13,INK);circ(c,u,-42+Math.sin(t*2+u)*2,11,SK[k]);rr(c,u-12,-50+Math.sin(t*2+u)*2,24,6,3,INK)}c.save();c.translate(-6,-26);bit(c,'duck',11);c.restore()},
 foam(c,t){boxy(c,-50,-40,70,40,'#7a4bd0',6);for(const u of[-36,6])circ(c,u,-4,9,INK);c.save();c.translate(-10,-44);c.rotate(-.5);rr(c,-20,-17,84,34,8,INK);rr(c,-17,-14,78,28,7,'#ff5aa8');c.restore();for(let i=0;i<14;i++){const q=(t*.5+i/14)%1;circ(c,48+q*90,-78-Math.sin(q*3.1)*50+q*80,8+q*14,'#fff')}for(let i=0;i<6;i++)circ(c,90+i*12,-8,16,'#f4faff')},
 bikes(c){for(const[u,v,a,k]of[[-40,-18,.2,'#ff5aa8'],[26,-20,-.3,'#7dffea'],[-8,-46,.7,'#ffd23e'],[34,-54,-.9,'#d8ff3e']]){c.save();c.translate(u,v);c.rotate(a);for(const d of[-26,26]){c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(d,0,17,0,TAU);c.stroke()}line(c,[[-26,0],[-6,-24],[18,-22],[2,0],[-26,0]],INK,8);line(c,[[-26,0],[-6,-24],[18,-22],[2,0],[-26,0]],k,4.5);line(c,[[26,0],[16,-32],[26,-36]],k,4.5);c.restore()}},
 rv(c){camper(c,-150,0,3.1,'#fff4e0');rr(c,20,-116,46,72,3,INK);rr(c,24,-112,38,64,2,'#c9ab84');txt(c,'POO',43,-76,14,INK);rr(c,-120,-158,90,22,5,'#c3c8d6');line(c,[[90,-136],[90,-190]],INK,4);ell(c,90,-192,24,9,'#fff')},
 wings(c,t){for(const d of[-1,1])for(let i=0;i<6;i++)petal(c,d*8,-90,d>0?-1.25+i*.4:Math.PI+1.25-i*.4,150-i*13+Math.sin(t*2+i)*4,24,LED[i%5]);rr(c,-7,-150,14,150,4,INK);txt(c,'STAND HERE',0,-6,15,'#fff')},
 chute(c,t){line(c,[[0,0],[0,-180]],'#8a5a3b',9);for(let i=0;i<8;i++){const a=-150+i*37.5,w=Math.sin(t*1.6+i)*5;poly(c,[[0,-236],[a,-70+w],[a+37.5,-70+Math.sin(t*1.6+i+1)*5]],INK);poly(c,[[0,-230],[a+2,-74+w],[a+36,-74+Math.sin(t*1.6+i+1)*5]],i%2?'#fff':'#ff7a1f')}for(const d of[-1,1])line(c,[[d*150,-70],[d*166,0]],'#fff',2.5)},
 tramp(c,t){for(const u of[-70,0,70])line(c,[[u,0],[u,-34]],INK,7);const j=Math.abs(Math.sin(t*3));ell(c,0,-40,92,15,INK);ell(c,0,-42,84,10,'#2f7fd0');ell(c,0,-42+(1-j)*5,66,7,'#17142a');burner(c,0,-44-j*78,.8,2,t,t*2)},
 swing(c,t){for(const d of[-1,1])line(c,[[d*70,0],[d*40,-172]],INK,10),line(c,[[d*70,0],[d*40,-172]],'#ff8fc8',5);line(c,[[-56,-172],[56,-172]],INK,11);line(c,[[-56,-172],[56,-172]],'#ff8fc8',6);const a=Math.sin(t*2)*22;for(const d of[-1,1])line(c,[[d*20,-168],[d*20+a,-52]],'#fff',3);rr(c,a-28,-54,56,9,3,INK);txt(c,'NORMAL SWING',0,-182,13,'#fff')},
 ring(c,t){for(const d of[-26,0,26])line(c,[[0,-70],[d,0]],INK,5);glow(c,0,-100,110,'#fff',.8);c.strokeStyle=INK;c.lineWidth=18;c.beginPath();c.arc(0,-102,34,0,TAU);c.stroke();c.strokeStyle='#fffdf0';c.lineWidth=12;c.stroke();rr(c,-9,-118,18,32,3,INK);rr(c,-7,-115,14,26,1,'#ff8fc8')},
 bath(c,t){rr(c,-80,-58,160,46,20,INK);rr(c,-76,-54,152,38,17,'#fff');for(const u of[-56,56])poly(c,[[u-7,-12],[u+7,-12],[u,2]],GOLD);circ(c,-40,-78,15,INK);circ(c,-40,-78,13,SK[2]);ell(c,-40,-68,9,7,'#8f8a94');line(c,[[-46,-80],[-42,-79]],INK,2);line(c,[[-38,-79],[-34,-80]],INK,2);for(let i=0;i<9;i++)circ(c,-60+i*15,-58,9+i%3*2,'#eafaff');for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;c.globalAlpha=1-q;c.strokeStyle='#ffd23e';c.lineWidth=3;c.beginPath();c.arc(50,-78,10+q*46,-2.4,-.7);c.stroke()}c.globalAlpha=1},
 hoop(c,t){line(c,[[0,0],[0,-70]],INK,15);line(c,[[0,0],[0,-70]],'#7a5a4a',9);for(let i=0;i<20;i++){const a=i/20*TAU,h=22+Math.sin(t*9+i*2)*8,x=Math.cos(a)*88,y=-160+Math.sin(a)*88;poly(c,[[x-8,y],[x+Math.cos(a)*6,y-h],[x+8,y]],i%2?'#ff7a1f':'#ffd23e')}c.strokeStyle=INK;c.lineWidth=11;c.beginPath();c.arc(0,-160,88,0,TAU);c.stroke();c.strokeStyle='#8a5a44';c.lineWidth=6;c.stroke();glow(c,0,-160,170,'#ff8a2a',.45)},
 stack(c,t,b){for(const d of[-1,1])for(let r=0;r<3;r++){const x=d*52-46,y=-84*(r+1);boxy(c,x,y,92,82,'#2b2348',5);const p=(1-b%1)*4;circ(c,x+46,y+48,27+p,INK);circ(c,x+46,y+48,22+p,'#5c4f96');circ(c,x+46,y+48,8,LED[(r+Math.floor(b))%5]);for(const q of[-24,24])circ(c,x+46+q,y+13,6,'#8f7bff')}},
 phones(c){boxy(c,-60,-96,120,96,'#3a3550',4);for(let r=0;r<3;r++)for(let i=0;i<4;i++){const x=-42+i*28,y=-72+r*28;c.strokeStyle=LED[(i+r)%5];c.lineWidth=4;c.beginPath();c.arc(x,y,8,Math.PI,TAU);c.stroke();for(const d of[-1,1])rr(c,x+d*8-3,y-1,6,10,2,LED[(i+r)%5])}},
 crate(c,t){boxy(c,-52,-50,104,50,'#c98a52',3);for(const y of[-34,-18])line(c,[[-48,y],[48,y]],'#8a5a3b',3);const r=rng(3);for(let i=0;i<22;i++){const x=-46+r()*92,y=-54-r()*34;i%3?circ(c,x,y,5+r()*4,LED[i%5]):heart(c,x,y,7,LED[i%5])}txt(c,'MEANINGFUL',0,-6,14,'#fff')},
 wheel(c,t){line(c,[[-54,0],[0,-130],[54,0]],INK,13);line(c,[[-54,0],[0,-130],[54,0]],'#8f63d6',7);c.strokeStyle='#ffd98a';c.lineWidth=5;c.beginPath();c.arc(0,-130,100,0,TAU);c.stroke();for(let i=0;i<8;i++){const a=i/8*TAU+t*.5,x=Math.cos(a)*100,y=-130+Math.sin(a)*100;line(c,[[0,-130],[x,y]],LED[i%5],3);boxy(c,x-14,y,28,20,LED[i%5],5);circ(c,x,y-1,7,SK[i%5])}circ(c,0,-130,13,INK)},
 lolly(c,t){line(c,[[0,0],[0,-80]],INK,12);line(c,[[0,0],[0,-80]],'#fff',7);c.save();c.translate(0,-98);c.rotate(t*.4);circ(c,0,0,44,INK);circ(c,0,0,40,'#ff4f7a');for(let i=0;i<8;i+=2){c.fillStyle='#fff';c.beginPath();c.moveTo(0,0);c.arc(0,0,40,i*TAU/8,(i+1)*TAU/8);c.fill()}c.restore()},
 flame(c,t){line(c,[[-46,0],[-18,-160]],INK,9);line(c,[[46,0],[18,-160]],INK,9);for(let i=1;i<4;i++)line(c,[[-46+i*7,-i*40],[46-i*7,-i*40]],'#8a90a6',5);poly(c,[[-32,-158],[32,-158],[22,-138],[-22,-138]],INK);const h=1+Math.max(0,Math.sin(t*2))*.5;blaze(c,0,-156,110*h,54,t,3);glow(c,0,-210,170,'#ff7a1f',.6)},
 mast(c,t){line(c,[[0,0],[0,-290]],'#7a4a2a',12);boxy(c,-24,-236,48,30,'#a5683a',5);poly(c,[[8,-280],[96,-120+Math.sin(t)*6],[8,-90]],INK);poly(c,[[11,-272],[88,-123+Math.sin(t)*6],[11,-96]],'#fff6e0');poly(c,[[0,-292],[-44,-280+Math.sin(t*4)*4],[0,-266]],INK);txt(c,'☠',-18,-272,14,'#fff');circ(c,0,-248,11,SK[0]);rr(c,-13,-262,26,8,3,INK)},
 dome(c,t){const R=126,P=[];for(let r=0;r<4;r++){const a=r*.5,q=[];for(let i=0;i<=6-r;i++){const u=-Math.cos(a)*R+i*2*Math.cos(a)*R/(6-r);q.push([u,-Math.sin(a)*R*1.25-Math.cos(u/R*1.4)*10])}P.push(q)}for(let r=0;r<3;r++){line(c,P[r],'#e6e9f4',5);P[r+1].forEach((p,i)=>{for(const z of[P[r][i],P[r][i+1]])if(z)line(c,[p,z],'#e6e9f4',5)})}line(c,P[3],'#e6e9f4',5);for(const q of P)for(const p of q)circ(c,...p,5,INK);line(c,[[96,-2],[170,-10]],'#ff3f9c',6);glow(c,0,-60,150,'#a06bff',.4)},
 cage(c,t){for(let i=-4;i<5;i++)line(c,[[i*28,0],[i*20,-140],[0,-196]],INK,6);for(let r=1;r<4;r++)line(c,[[-116+r*8,-r*44],[116-r*8,-r*44]],INK,5);burner(c,-34,-2,.95,1,t,t*2);burner(c,34,-2,.95,4,t,t*2+.5);txt(c,'DISPUTES 3-5PM',0,-206,16,'#fff')},
 boxs(c,t,b,s){boxy(c,-54,-52,108,52,'#c79a6b',3);txt(c,s,0,-20,13,INK);poly(c,[[-54,-52],[-78,-66],[-30,-60]],'#e0bd90');poly(c,[[54,-52],[78,-66],[30,-60]],'#e0bd90');for(const[k,u,v,a]of[['boot',-26,-66,.3],['duck',4,-68,-.2],['sock',30,-70,.5]]){c.save();c.translate(u,v);c.rotate(a);bit(c,k,14);c.restore()}},
 cherry(c){line(c,[[-24,-70],[10,-150],[40,-60]],INK,9);line(c,[[-24,-70],[10,-150],[40,-60]],'#3f8f45',5);for(const[u,v,r]of[[-34,-44,42],[40,-38,37]]){circ(c,u,v,r,INK);circ(c,u,v,r-4,'#e2202f');ell(c,u-r*.35,v-r*.4,r*.2,r*.13,'#fff')}},
 duck(c,t){c.save();c.translate(-14,-88+Math.sin(t*1.5)*3);c.scale(1.02,1.02);ell(c,0,30,106,60,INK);circ(c,44,-52,55,INK);bit(c,'duck',101);c.restore()},
 bed(c){rr(c,-86,-30,172,24,6,INK);rr(c,-83,-27,166,18,5,'#a0244a');rr(c,-88,-86,12,84,3,GOLD);for(const u of[-72,-40])boxy(c,u,-46,34,20,'#fff',7);c.fillStyle='#ff8fc8';c.beginPath();c.moveTo(0,-28);c.quadraticCurveTo(20,-68,42,-40);c.quadraticCurveTo(64,-62,82,-28);c.fill();for(const[u,k]of[[62,0],[74,1]])rr(c,u,-36,9,14,4,SK[k]);sign(c,0,-96,120,24,'ASK FIRST','#14665f')},
 podium(c){for(const[u,h,s]of[[-54,44,'1'],[0,76,'1'],[54,34,'1']]){boxy(c,u-27,-h,54,h,'#fff4dc',3);txt(c,s,u,-h+30,26,INK)}adultAt(c,0,-76,.8,{skin:SK[3],hair:HR[1],top:'#ffd23e',legs:'#ff3f9c',arms:[[[-13,-82],[-26,-100],[-20,-124]],[[13,-82],[26,-100],[20,-124]]]});circ(c,0,-128,6,GOLD)},
 sheep(c,t){for(const u of[-22,-10,12,24])line(c,[[u,-22],[u+Math.sin(t*4+u)*2,0]],INK,6);for(const[u,v,r]of[[-26,-40,20],[0,-46,24],[24,-40,20],[-10,-28,20],[14,-28,20]])circ(c,u,v,r+3,INK);for(const[u,v,r]of[[-26,-40,20],[0,-46,24],[24,-40,20],[-10,-28,20],[14,-28,20]])circ(c,u,v,r,'#fff');ell(c,48,-46,13,16,INK);circ(c,46,-50,3,'#fff');rr(c,30,-68,30,7,3,'#ff3f9c')},
 macrame(c,t){line(c,[[-60,0],[60,0]],'#8a5a3b',9);for(let i=0;i<9;i++){const x=-48+i*12,h=80+Math.abs(4-i)*-8+30;line(c,[[x,0],[x+Math.sin(i*2)*6,h*.5],[x+Math.sin(t+i)*4,h]],'#e6c27a',4)}for(const[x,y]of[[-30,34],[0,48],[30,34]])circ(c,x,y,7,'#c99a4a');ell(c,0,96,26,16,INK);ell(c,0,96,23,13,'#c0603a');for(let i=0;i<5;i++)petal(c,0,86,-2.6+i*.5,34,8,'#5bbf6a')},
 lectern(c,t){boxy(c,-34,-86,68,86,'#8a4f2e',4);rr(c,-42,-96,84,14,3,INK);rr(c,-39,-93,78,8,2,'#a5683a');line(c,[[0,-96],[14,-122]],INK,4);circ(c,15,-124,6,INK);for(let i=0;i<12;i++)rr(c,-26+i%2*2,-100-i*3,42,3,0,i%2?'#fff':'#ddd');txt(c,'A FEW',0,-52,18,'#ffe9a0');txt(c,'WORDS',0,-30,18,'#ffe9a0')},
 coffee(c,t){boxy(c,-72,-40,144,40,'#6b4630',4);boxy(c,-60,-108,120,68,'#c3c8d6',9);rr(c,-52,-100,104,16,4,'#d4283c');poly(c,[[-14,-108],[14,-108],[24,-128],[-24,-128]],GOLD);poly(c,[[-20,-132],[0,-150],[20,-132],[8,-128],[-8,-128]],GOLD);for(const u of[-28,28]){rr(c,u-9,-78,18,8,1,INK);rr(c,u-7,-52,14,12,2,'#fff')}for(let i=0;i<4;i++){const q=(t*.7+i/4)%1;c.globalAlpha=(1-q)*.8;circ(c,-60+q*-24,-90-q*50,5+q*10,'#fff')}c.globalAlpha=1},
 rules(c){for(const u of[-44,44])line(c,[[u,0],[u,-120]],'#6b4630',8);boxy(c,-62,-164,124,130,'#fffdf0',3);txt(c,'41 RULES',0,-142,20,'#a0244a');['1. NO RULES','2. SEE RULE 9','3. NOT YOU, DAVE','4. FUN IS 4-5PM'].forEach((s,i)=>txt(c,s,0,-118+i*19,11.5,INK));txt(c,'(OVER)',0,-42,11,INK)},
 decks(c,t,b,k){boxy(c,-96,-86,192,86,k,6);for(let i=0;i<8;i++){const h=8+Math.abs(Math.sin(b*2+i))*36;rr(c,-84+i*22,-14-h,15,h,2,'#fff')}burner(c,0,-62,1.05,4,t,b);rr(c,-70,-98,140,20,4,INK);for(const d of[-1,1]){ell(c,d*42,-98,22,6,'#3a3550');ell(c,d*42,-98,6,2,LED[2])}line(c,[[-104,0],[-104,-230]],'#c3c8d6',7);line(c,[[104,0],[104,-230]],'#c3c8d6',7);line(c,[[-108,-230],[108,-230]],'#c3c8d6',9);for(let i=0;i<5;i++){circ(c,-80+i*40,-220,8,LED[i]);glow(c,-80+i*40,-214,40,LED[i],.8)}},
 sushi(c,t){boxy(c,-88,-46,176,46,'#a0244a',5);rr(c,-94,-56,188,12,5,INK);for(let i=0;i<4;i++){const x=-84+((t*22+i*46)%180);ell(c,x,-58,16,4,'#fff');rr(c,x-9,-70,18,10,4,'#fffaf0');rr(c,x-10,-74,20,7,3,'#ff7a5a')}txt(c,'99°F SASHIMI',0,-16,17,'#fff')},
 mic(c,t){boxy(c,-36,-78,72,78,'#17142a',5);rr(c,-28,-70,56,34,2,'#ff5aa8');txt(c,'♪ AAAA',0,-48,13,'#fff');circ(c,0,-18,12,'#5c4f96');line(c,[[58,0],[58,-92]],'#c3c8d6',4);circ(c,58,-98,10,INK);circ(c,58,-98,7,'#c3c8d6')},
 drip(c,t){line(c,[[30,0],[30,-136],[10,-136]],'#c3c8d6',5);rr(c,-4,-130,28,40,6,INK);rr(c,-1,-127,22,34,5,'#d8ff3e');line(c,[[10,-90],[-4,-50],[-24,-44]],'#fff',2.5);poly(c,[[-74,-18],[-20,-18],[-6,-62],[-16,-64],[-32,-30],[-74,-30]],'#5b8def');circ(c,-30,-72,13,INK);circ(c,-30,-72,11,SK[2]);line(c,[[-34,-54],[-46,-30],[-76,-26]],SK[2],13);shades(c,-30,-74,22)},
 flood(c,t){line(c,[[0,0],[0,-240]],INK,14);line(c,[[0,0],[0,-240]],'#8a90a6',8);boxy(c,-58,-290,116,60,'#3a3d50',5);for(let r=0;r<2;r++)for(let i=0;i<4;i++){circ(c,-40+i*27,-275+r*28,10,'#fffbe0');glow(c,-40+i*27,-275+r*28,70,'#fff6d0',.7)}},
 poles(c,t,b){for(let i=0;i<9;i++){const x=-72+i*18,h=70+(i*37%46),k=LED[(i+Math.floor(b))%5];line(c,[[x,0],[x+Math.sin(t+i)*3,-h]],k,6);glow(c,x,-h,34,k,.7)}},
 funnel(c,t){for(const[u,r]of[[-70,28],[0,28],[62,20]]){circ(c,u,-r,r,INK);circ(c,u,-r,r-7,'#c4202f');circ(c,u,-r,6,GOLD)}boxy(c,-110,-150,70,104,'#2a2434',5);rr(c,-98,-138,44,36,3,'#ffe9a0');boxy(c,-44,-118,130,66,'#4a4a68',22);boxy(c,44,-178,28,64,'#2a2434',3);poly(c,[[36,-186],[80,-186],[74,-172],[42,-172]],GOLD);circ(c,88,-86,12,'#fff3c4');for(let i=0;i<5;i++){const q=(t*.4+i/5)%1;c.globalAlpha=1-q;circ(c,58-q*70,-190-q*80,12+q*24,'#f0e9f4')}c.globalAlpha=1},
 tower(c,t){for(const u of[-70,70]){line(c,[[u,0],[u*.9,-150]],'#8a5a3b',10)}line(c,[[-68,-20],[64,-130]],'#8a5a3b',6);line(c,[[68,-20],[-64,-130]],'#8a5a3b',6);boxy(c,-92,-172,184,24,'#c98a52',4);boxy(c,-44,-210,88,40,'#7a4bd0',4);txt(c,'ROOFTOP',0,-184,16,'#fff');for(const[u,n]of[[-68,1],[66,3]])burner(c,u,-172,.8,n,t,t*1.6);line(c,[[0,-210],[0,-282]],'#fff',4);poly(c,[[-60,-262],[60,-262],[0,-300]],'#ff5aa8')},
 clock(c,t){boxy(c,-40,-150,80,150,'#8a5a2a',9);circ(c,0,-108,36,INK);circ(c,0,-108,32,'#ffeec4');for(let i=0;i<9;i++){const a=t*(.3+i*.23)+i;line(c,[[0,-108],[Math.cos(a)*(14+i*2),-108+Math.sin(a)*(14+i*2)]],INK,2.4)}cog(c,0,-38,22,t*.6,'#d9a04e')},
 tentacle(c,t){const P=[];for(let i=0;i<=9;i++)P.push([Math.sin(i*.5+t*.8)*i*7,-i*25]);line(c,P,INK,40);line(c,P,'#b5522a',32);for(let i=1;i<9;i++)circ(c,P[i][0]+9,P[i][1],6,i%2?'#d9a04e':'#6b7487');const e=P[9];blaze(c,e[0],e[1]-8,64,32,t,2);glow(c,e[0],e[1]-30,120,'#ff7a1f',.7)},
 heart(c,t,b){line(c,[[0,0],[0,34]],'#c3c8d6',4);const z=1+(1-b%1)*.07;c.save();c.translate(0,86);c.scale(z,z);heart(c,0,0,52,INK);heart(c,0,0,46,'#ff2e5e');heart(c,0,0,28,'#ffffff44');c.restore();glow(c,0,86,120,'#ff2e5e',.7)},
 totem(c,t){boxy(c,-74,-56,148,56,'#17142a',4);poly(c,[[-62,-56],[62,-56],[74,-170],[44,-226],[-44,-226],[-74,-170]],INK);poly(c,[[-57,-60],[57,-60],[68,-168],[41,-220],[-41,-220],[-68,-168]],GOLD);for(let i=-2;i<3;i++)poly(c,[[i*24-9,-220],[i*24+9,-220],[i*30,-272+Math.abs(i)*9]],i%2?'#2fb7a8':'#d4283c');for(const d of[-1,1]){poly(c,[[d*14,-158],[d*50,-166],[d*44,-142],[d*18,-142]],INK);circ(c,d*32,-153,7,'#7dffea');line(c,[[d*32,-153],[d*300,-240+Math.sin(t*2)*40]],'#7dffea88',4)}rr(c,-26,-104,52,18,2,INK);for(let i=0;i<5;i++)rr(c,-23+i*10,-102,7,8,0,'#fff');poly(c,[[-10,-140],[10,-140],[16,-114],[-16,-114]],'#c9942a')},
 cabinet(c,t){poly(c,[[-40,0],[40,0],[40,-150],[-34,-150],[-40,-100],[-30,-70]],INK);poly(c,[[-35,-5],[35,-5],[35,-145],[-30,-145],[-35,-100],[-25,-70]],'#7a4bd0');rr(c,-24,-122,50,42,3,INK);rr(c,-20,-118,42,34,1,'#0f5a4a');txt(c,'GAME',1,-104,11,'#d8ff3e');if(t%1>.4)txt(c,'OVER',1,-90,11,'#d8ff3e');rr(c,-30,-142,62,15,2,'#ff5aa8');txt(c,'DIGNITY',1,-130,11,'#fff');circ(c,-10,-66,5,'#ff3a3a');circ(c,8,-66,5,'#ffd23e')},
 chapel(c,t){boxy(c,-74,-126,148,126,'#fff4fa',3);poly(c,[[-88,-122],[0,-196],[88,-122]],INK);poly(c,[[-78,-125],[0,-190],[78,-125]],'#ff8fc8');rr(c,-22,-72,44,72,20,'#a0244a');heart(c,0,-146,17,'#ff2e5e');glow(c,0,-146,70,'#ff2e5e',.7);line(c,[[0,-196],[0,-226]],GOLD,5);heart(c,0,-232,10,GOLD);txt(c,'I DO?',0,-88,19,'#a0244a')},
 plane(c,t){rr(c,-130,-150,260,104,50,INK);rr(c,-126,-146,252,96,47,'#fff');rr(c,-126,-92,252,10,0,'#2f7fd0');for(let i=0;i<7;i++)rr(c,-96+i*30,-126,17,23,7,'#4e7f96');for(const u of[-70,70])line(c,[[u,-50],[u,0]],INK,9),circ(c,u,-9,10,INK);poly(c,[[96,-140],[150,-228],[178,-228],[140,-110]],INK);poly(c,[[102,-138],[153,-222],[171,-222],[136,-114]],'#ff5aa8');txt(c,'BAD DECISION AIR',0,-62,14,'#2f7fd0')},
 cloud(c,t){for(const d of[-40,40])line(c,[[d,0],[d,44]],'#ffffff88',2);for(const[u,v,r]of[[-52,74,26],[-20,58,34],[22,56,36],[56,76,26],[0,82,34]])circ(c,u,v,r,'#fff');for(const[u,v,r]of[[-40,84,16],[20,88,18]])circ(c,u,v,r,'#d6e6ff');txt(c,'PRIVATE',0,78,18,'#7a9cc9');for(let i=0;i<4;i++){const q=(t+i/4)%1;line(c,[[-36+i*24,108+q*30],[-38+i*24,116+q*30]],'#8fd0ff',3)}},
 throne(c){poly(c,[[-50,0],[50,0],[46,-60],[52,-176],[26,-146],[0,-186],[-26,-146],[-52,-176],[-46,-60]],'#5fb4dc');poly(c,[[-44,-4],[44,-4],[40,-60],[46,-160],[24,-136],[0,-172],[-24,-136],[-46,-160],[-40,-60]],'#d8f7ff');rr(c,-34,-62,68,18,4,'#fff');line(c,[[-24,-110],[-8,-80]],'#fff',4);txt(c,'NOT A THRONE',0,-22,11,'#2f6f8f')},
 aircon(c,t){for(const u of[-44,44]){boxy(c,u-42,-84,84,84,'#eef2f6',5);circ(c,u,-42,31,INK);for(let i=0;i<4;i++)petal(c,u,-42,t*9+i*TAU/4,28,9,'#8a90a6');}for(let i=0;i<6;i++){const q=(t*.8+i/6)%1;c.globalAlpha=1-q;line(c,[[-90-q*50,-70+i*12],[-108-q*50,-70+i*12]],'#bfefff',4)}c.globalAlpha=1;txt(c,'61°F',0,-92,20,'#7dffea')},
 hatch(c,t){ell(c,0,-6,58,13,INK);ell(c,0,-7,51,9,'#ffcf6b');c.save();c.translate(-46,-10);c.rotate(-1);rr(c,0,-7,96,12,4,INK);rr(c,3,-5,90,8,3,'#6b7487');c.restore();circ(c,8,-24,14,INK);circ(c,8,-24,12,SK[4]);rr(c,-6,-38,28,8,3,INK);bub(c,'Password?',30,-70,15)},
 moon(c,t){for(const d of[-24,24])line(c,[[d,0],[d*.6,30]],'#ffffff88',2);glow(c,0,82,150,'#fff6d0',.8);circ(c,0,84,58,'#fff3cf');for(const[u,v,r]of[[-20,66,13],[22,96,17],[-14,112,9],[20,56,7]])circ(c,u,v,r,'#e3d3a2');txt(c,'ON LOAN',0,90,17,'#8a7a4a')},
 robots(c,t,b){boxy(c,-92,-70,184,70,'#17142a',4);poly(c,[[-92,-70],[0,-250],[92,-70]],'#ff3f9c33');line(c,[[-92,-70],[0,-250],[92,-70]],LED[Math.floor(b)%5],5);for(const[d,k,g]of[[-38,'#d8dce8','#0b0a14'],[38,GOLD,'#0b0a14']]){const y=-116-Math.abs(Math.sin(b*Math.PI))*5;rr(c,d-20,y+18,40,34,6,INK);rr(c,d-19,y-24,38,44,17,INK);rr(c,d-16,y-21,32,38,14,k);rr(c,d-15,y-9,30,15,6,g);for(let i=0;i<5;i++)rr(c,d-12+i*5,y-4,3,4+Math.abs(Math.sin(b*3+i))*-3+3,0,LED[i])}txt(c,'NOT THEM',0,-26,28,'#fff')},
 man(c){manBuild(c,0,0,.52,1,0);txt(c,'SPARE',0,-10,20,'#fff')},
 griddle(c,t){boxy(c,-70,-52,140,52,'#3a3d50',5);rr(c,-78,-62,156,13,4,INK);for(let i=0;i<3;i++)ell(c,-46+i*46,-66,18,5,'#d9964a');for(let i=0;i<9;i++)ell(c,46,-72-i*7,22,5,i%2?'#d9964a':'#f0b86a');rr(c,39,-140,14,9,2,'#ffe27a');const q=t%1.6;ell(c,-46,-66-Math.sin(Math.min(1,q)*Math.PI)*70,18,5,'#d9964a')},
 cheese(c,t){poly(c,[[-76,0],[76,0],[76,-52],[40,-104],[-76,-44]],INK);poly(c,[[-71,-5],[71,-5],[71,-47],[-71,-41]],'#ffb52e');poly(c,[[-71,-45],[40,-98],[70,-52]],'#ffd97a');for(const[u,v,r]of[[-40,-24,9],[4,-18,12],[46,-30,8]])circ(c,u,v,r,'#d9891a');glow(c,0,-50,110,'#ffe27a',.4+Math.sin(t*2)*.2)},
 mirror(c,t){rr(c,-44,-166,88,166,9,INK);rr(c,-40,-162,80,158,7,GOLD);rr(c,-31,-153,62,140,4,'#bfd6f4');line(c,[[-20,-30],[16,-140]],'#ffffffaa',9);txt(c,'YOU\'RE',0,-96,15,'#3a4a78');txt(c,'THE PROBLEM',0,-78,9.5,'#3a4a78')},
 words(c){['H','A','V','E'].forEach((s,i)=>{const x=-105+i*70;txt(c,s,x+4,-24,118,INK);txt(c,s,x,-28,118,['#c3c8d6','#9aa3b8'][i%2])});line(c,[[-140,-6],[140,-6]],INK,12);txt(c,'(SOME LETTERS MISSING)',0,-140,17,'#fff')},
 billboard(c,t){for(const u of[-72,72])line(c,[[u,0],[u,-150]],INK,11);boxy(c,-122,-240,244,104,'#fffdf0',4);txt(c,'IT WAS BETTER',0,-196,27,'#a0244a');txt(c,'NEXT YEAR',0,-160,31,INK);for(const u of[-90,0,90])glow(c,u,-246,60,'#fff3c4',.8)},
 anchor(c){c.save();c.rotate(.14);for(const[k,w]of[[INK,18],['#6b7487',11]]){line(c,[[0,-16],[0,-104]],k,w);line(c,[[-30,-82],[30,-82]],k,w);c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(0,-52,42,.15,Math.PI-.15);c.stroke();c.lineWidth=w*.7;c.beginPath();c.arc(0,-116,11,0,TAU);c.stroke()}c.restore()},
 volcano(c,t){poly(c,[[-130,0],[-36,-150],[36,-150],[130,0]],INK);poly(c,[[-122,-4],[-33,-145],[33,-145],[122,-4]],'#5a3a3a');poly(c,[[-33,-145],[33,-145],[22,-90],[8,-112],[-4,-60],[-16,-106]],'#ff6a1f');for(let i=0;i<9;i++){const q=(t*.7+i/9)%1;circ(c,(i-4)*13*q,-148-Math.sin(q*3.1)*90,7*(1-q)+2,i%2?'#ff7a1f':'#ffd23e')}glow(c,0,-160,130,'#ff6a1f',.6);txt(c,'MOSTLY DORMANT',0,-18,16,'#ffd98a')},
 cutout(c,t,b){rr(c,-84,-216,168,216,8,INK);rr(c,-79,-211,158,206,6,LED[Math.floor(b)%5]);djGuy(c,0,-22,1.55,0,0);txt(c,'LIFE SIZE*',0,-6,14,INK)},
 void(c,t){circ(c,0,-70,64,'#2a1450');circ(c,0,-70,57,'#050308');for(let i=0;i<14;i++){const q=(t*.3+i/14)%1,a=i*2.4+q*5;circ(c,Math.cos(a)*(1-q)*92,-70+Math.sin(a)*(1-q)*92,2.5+(1-q)*2,LED[i%5])}txt(c,'?',0,-60,26,'#4a3a78')},
 dancer(c,t,b){boxy(c,-42,-58,84,58,'#ff3f9c',5);for(let i=0;i<4;i++)circ(c,-28+i*19,-12,4,(i+Math.floor(b*2))%2?'#fff':'#ffd23e');heartDancer(c,0,-58,1,t,1,b)},
 fence(c,t){for(const u of[-78,0,78])line(c,[[u,0],[u,-74]],'#8a5a3b',8);for(let i=0;i<5;i++)line(c,[[-78,-12-i*13],[78,-12-i*13]],'#ff8a3e',3);for(let i=0;i<13;i++)line(c,[[-78+i*13,-8],[-78+i*13,-68]],'#ff8a3e',3);for(const[k,u,v]of[['tp',-44,-50],['sock',20,-40],['can',56,-54],['briefs',-10,-28]]){c.save();c.translate(u,v+Math.sin(t*3+u)*2);bit(c,k,12);c.restore()}}
};
const sizeOf={B:300,M:190,F:150,A:150};
function loot(c,id,x,y,s,t,b){const L=LOOT[id];c.save();c.translate(x,y);c.scale(s,s);DRAW[L.d](c,t,b,L.v);c.restore()}
/* small, for a card */
function lootPic(id){const q=document.createElement('canvas');q.width=q.height=180;const c=q.getContext('2d'),L=LOOT[id],s=164/sizeOf[L.z];c.translate(90,L.z==='A'?18:170);c.scale(s,s);DRAW[L.d](c,1.3,.4,L.v);return q}

/* You, whoever you picked (who.js). A clean shirt and a lanyard on Sunday. After that it gets away from you. */
function me(c,x,y,s,t,b,n,W=whoami(),G=wornNow()){const w=Math.sin(b*Math.PI)*5,up=n>7,S=n>2&&n<8&&W.burn||W.skin,B=WEAR[G.body],hat=n>6||!!G.hat,H=[27,-92],A=[up?[[-13,-82],[-27,-88+w],[-24,-116+w]]:[[-13,-82],[-22,-62],[-18,-42]],G.hand?[[13,-82],[25,-70],H]:up?[[13,-82],[27,-68],[30,-48]]:[[13,-82],[22,-62],[18,-42]]],on=k=>wearOn(c,k,G,t,b,A,H,W);c.save();c.translate(x,y);c.scale(s,s);
  on('back');if(n>13&&!G.back)for(const d of[-1,1])for(let i=0;i<5;i++)petal(c,d*5,-80,d>0?-1.1+i*.32:Math.PI+1.1-i*.32,54-i*3,11,['#ff3f9c','#ffd23e','#7dffea'][i%3]);
  if(n>9&&!B){poly(c,[[-17,-90],[17,-90],[38,-8],[-38,-8]],INK);poly(c,[[-14,-88],[14,-88],[33,-11],[-33,-11]],'#ff9bd0');for(let i=0;i<14;i++)circ(c,-30+i*4.6,-12-(i%2)*3,5,'#ffd1ea')}
  hairBack(c,W);
  adultAt(c,0,0,1,{skin:S,fem:W.f,hair:W.style==='bald'?S:W.hair,top:n>9?W.look==='n'?'#7a4bd0':S:n>5?'#d8ff3e':W.top,legs:n>11?'#e8b93e':n>7?'#ff3f9c':W.legs,beard:W.look==='m'&&n>15?9:0,arms:A});on('feet');
  if(n>9&&W.f&&!B){poly(c,[[-13.6,-81],[-6.5,-83],[0,-77],[6.5,-83],[13.6,-81],[12.6,-68],[-12.6,-68]],INK);poly(c,[[-12.4,-79.6],[-6.5,-81.2],[0,-75],[6.5,-81.2],[12.4,-79.6],[11.6,-69.4],[-11.6,-69.4]],n>14?GOLD:'#c4205e')}face(c,W,hat);on('body');
  if(G.neck)on('neck');else if(n<=9){line(c,[[-7,-88],[0,-62],[7,-88]],'#2f7fd0',2);rr(c,-6,-64,12,15,2,'#fff')}else for(let i=0;i<7;i++)circ(c,-9+i*3,-78+Math.abs(3-i)*-2.6+8,2.8,LED[i%5]);
  if(!B?.long&&(n>4&&n<=9||n>12))poly(c,[[-18,-46],[18,-46],[32,-30],[14,-27],[0,-31],[-14,-27],[-32,-30]],'#ff8fd0');
  if(G.eyes)on('eyes');else if(n>3)shades(c,0,-109,26,n>14?'#a0244a':'#160b2b');if(G.hat)on('hat');else if(B?.hood);else if(W.hat)hatOn(c,W.hat,t,b);else if(n>6&&n<=16){ell(c,0,-121,25,5,INK);rr(c,-14,-138,28,18,6,n>11?'#fff':'#ff7a1f');if(n>11)rr(c,-14,-126,28,5,0,GOLD)}if(n>16&&!W.hat&&!G.hat&&!B?.hood){poly(c,[[-17,-118],[-22,-146],[-9,-132],[0,-152],[9,-132],[22,-146],[17,-118]],INK);poly(c,[[-14,-121],[-18,-138],[-8,-128],[0,-145],[8,-128],[18,-138],[14,-121]],GOLD)}
  if(G.hand)on('hand');else if(n>11){line(c,[[-24,4],[-24,-150]],INK,7);line(c,[[-24,4],[-24,-150]],'#fff',3);glow(c,-24,-154,44,LED[Math.floor(b)%5],1);mirror(at0(c,-24,-156),12,t);c.restore()}c.restore()}
const at0=(c,x,y)=>{c.save();c.translate(x,y);return c};
/* petrol station's finest */
function sadTent(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);const f=Math.sin(t*2.3)*4;poly(c,[[-92,0],[-20,-74],[8,-40],[40,-62+f],[88,0]],INK);poly(c,[[-85,-3],[-20,-67],[8,-34],[40,-55+f],[80,-3]],'#ffd23e');poly(c,[[-20,-67],[8,-34],[4,-3],[-34,-3]],'#e0a82a');line(c,[[40,-55+f],[70,-96]],'#c3c8d6',4);rr(c,-66,-20,26,14,1,'#c3c8d6');c.restore()}
function fireAt(c,x,y,h,t){for(const d of[-1,1])line(c,[[x-d*24,y],[x+d*20,y-9]],'#6b4630',9);blaze(c,x,y-4,h,h*.62,t,5);glow(c,x,y-h*.4,h*4.2,'#ff8a2a',dayLit?.12:.5)}
let dayLit=false;
const dusty=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#c9ab7c');g.addColorStop(1,'#c9ab7c00');c.save();c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}

const SPOT={B:[240,1330,470,1110,80,1510,680,920,330,1210],M:[380,1200,170,1420,560,1035,60,1530,290,1300],F:[300,1270,460,1130,130,1450,220,1360,570,1040],A:[420,1180,220,1400,600,1010,90,1530]};
/* When the front of the camp is full, the older things move up the hill behind. Then up the next hill. */
function terraces(n){const R=[];for(const[y,s,k]of[[78,.5,13],[140,.38,18],[192,.3,24],[236,.24,34]]){if(n<=0)break;R.push({y,s,k:Math.min(k,n),cap:k});n-=k}return R}
let town=null;
function hillTown(c,v,back,rows,day,n,t,big){if(!rows.length)return;const key=back.join()+day+JSON.stringify(big||0);if(town?.key!==key){const q=document.createElement('canvas'),k=1.5;q.width=2000*k;q.height=560*k;const g=q.getContext('2d');g.scale(k,k);g.translate(200,560-GROUND);let at=0;const L=rows.map(r=>{const A=back.slice(at,at+r.k);at+=r.k;return A});
    for(let i=rows.length-1;i>=0;i--){const r=rows[i],y=GROUND-r.y,K=['#d9c39f','#a06a74','#3d3060'][day];g.fillStyle=shade(K,-.07*i);g.beginPath();g.moveTo(-200,GROUND+40);for(let x=-200;x<=1800;x+=40)g.lineTo(x,y+Math.sin(x*.006+i*2)*5);g.lineTo(1800,GROUND+40);g.fill();L[i].forEach((id,j)=>{const x=(j+.5)*1600/Math.max(8,r.k)+(i%2?14:-14),A=LOOT[id].z==='A',s=r.s*(1+.17*(big?.[id]||0));if(A){line(g,[[x-60*s,y+4],[x-60*s,y-170*s],[x+60*s,y-170*s],[x+60*s,y+4]],INK,3)}loot(g,id,x,A?y-168*s:y+5,s,1.3+j,.4)});for(let j=0;j<r.k+6;j++)burner(g,40+(j*251+i*90)%1520,y+9,r.s*.62,j+i,j,j*.4)}
    town={key,q}}
  c.drawImage(town.q,-200,GROUND-560,2000,560);for(const r of rows)for(let i=0;i<30;i++)if((i+Math.floor(t*2))%3)circ(c,v.x0+(i+.5)*(v.x1-v.x0)/30,GROUND-r.y+12+Math.sin(i)*3,2.6*r.s+1,i%2?'#ffe9a0':LED[i%5])}
/* o: items, strays, rules, n (how far gone you are), fly {key: 0..1 on the way down}, hide Set, party 0..1 */
function drawCamp(c,v,t,b,o){const{items,strays:who,rules}=o,n=o.n??items.length,fly=o.fly||{},hide=o.hide||new Set(),lay={B:[],M:[],F:[],A:[]};const back=[],CAP={B:9,M:9,F:10,A:7};for(const id of items){if(hide.has(id))continue;const z=LOOT[id].z,A=lay[z];A.n??=0;const s=A.n++%CAP[z];if(A[s])back.push(A[s]);A[s]=id}const rows=terraces(back.length),top=rows.length?rows.at(-1).y:0;
  const day=o.sky??2,Z=dayLit=n<1||day===0,late=Math.min(1,n/18);if(n<1){sky(c,v,[[0,'#b9a78c'],[.6,'#dcc7a2'],[1,'#ead9b4']]);hills(c,v,752,40,'#c2a985',611,250);playa(c,v,'#dcc79f','#b8976a')}else{desert(c,v,[DAY,DUSK,NIGHT][day],['#a88a78','#6a3a6a','#2a2050'][day],['#c29a7a','#4a2450','#1c1540'][day],day*90);playa(c,v,['#efe0c4','#e0b090','#6a5878'][day],['#c9ab84','#7a5068','#2e2444'][day])}
  if(n>7){c.save();c.globalAlpha=.35+late*.4;for(let i=0;i<4+late*8;i++){const x=v.x0+(i+.5)*(v.x1-v.x0)/(4+late*8),a=Math.sin(t*.9+i*1.7)*.4;poly(c,[[x-3,GROUND],[x+3,GROUND],[x+Math.sin(a)*900+36,GROUND-900],[x+Math.sin(a)*900-36,GROUND-900]],LED[i%5]+'33')}c.restore()}
  hillTown(c,v,back,rows,day,n,t,o.big);
  if(o.burn){c.save();c.translate(800,GROUND-4-top);c.scale(.62,.62);c.translate(0,-GROUND);bigMan(c,0,t,Math.min(7.6,o.burn));c.restore();glow(c,800,GROUND-190-top,420,'#ff7a1f',.22)}else manBuild(c,800,GROUND-4-top,.46,o.man??.2,1);
  const drop=(key,x,y,f)=>{if(hide.has(key))return;const q=fly[key];if(q==null)return f(x,y);const e=q<.62?(q/.62)**2:1,sq=q>.62?Math.sin((q-.62)/.38*Math.PI)*.12:0;c.save();c.translate(x,y-(1-e)*760);c.scale(1+sq,1-sq);c.translate(-x,-y);f(x,y);c.restore();if(q>.62)for(let i=0;i<8;i++){c.globalAlpha=(1-q)*1.6;circ(c,x+(i-3.5)*(18+(q-.6)*110),y-6-Math.sin(i)*9,16+(q-.6)*50,'#ead9b4')}c.globalAlpha=1};
  const zone=(z,y,s)=>lay[z].forEach((id,i)=>{const x=SPOT[z][i%SPOT[z].length]+(i>=SPOT[z].length?44:0);drop(id,x,y,(X,Y)=>loot(c,id,X,Y,s*(i>=6?.86:1)*(1+.17*(o.big?.[id]||0)),t+i,b))});
  // the crowd nobody invited
  const mob=clamp(Math.round((n-4)*1.5),0,54);for(let i=0;i<mob;i++){const x=40+(i*389)%1520;burner(c,x,GROUND-14+(i%3)*5,.62,i,t,b+i*.3)}
  zone('B',GROUND+2,.98);
  if(n>1)for(let i=0;i<Math.min(6,Math.ceil(n/3));i++)bulbs(c,20+i*30,300+i*26,1580-i*30,300+i*26,t*2+i,22+i*4);
  zone('A',318,1);
  if(rules>0)drop('r0',800,440,(x,y)=>{const s=campName(n),w=Math.min(760,120+s.length*24);for(const d of[-1,1])line(c,[[x+d*w/2,y+26],[x+d*w/2,GROUND]],INK,10);if(n>10)glow(c,x,y,w*.6,LED[Math.floor(b)%5],.7);sign(c,x,y-34,w,68,s,n<3?'#c79a6b':n<9?'#ff3f9c':'#17142a',n<3?INK:n<9?'#fff':GOLD,Math.min(46,w/s.length*1.45));if(n>8)for(let i=0;i<=w/28;i++)for(const d of[-1,1])circ(c,x-w/2+i*28,y+d*36,5,(i+Math.floor(b*2))%2?'#fff':'#ffd23e')});
  zone('M',GROUND+14,.98);
  if(rules>5)drop('r5',985,GROUND+10,(x,y)=>{boxy(c,x-94,y-190,188,20,'#7a4bd0',3);for(const d of[-84,84])line(c,[[x+d,y],[x+d,y-172]],GOLD,8);for(const d of[-1,1])burner(c,x+d*52,y-190,.85,d+6,t,b);sign(c,x,y-166,120,30,'VIP','#17142a',GOLD)});
  if(rules>6)drop('r6',548,GROUND+2,(x,y)=>{boxy(c,x-44,y-64,88,64,'#b7b3c4',2);txt(c,'FOUNDER',x,y-26,17,INK);c.save();c.translate(x,y-64);c.scale(1.2,1.2);const G='#d9b44a';adult0(c,G);c.restore()});
  if(rules>1)drop('r1',628,GROUND+4,(x,y)=>{line(c,[[x,y],[x,y-96]],INK,8);c.save();c.translate(x,y-104);c.rotate(t*.7);circ(c,0,0,42,INK);['#ff5aa8','#ffd23e','#7dffea','#d8ff3e','#a06bff','#ff7a1f'].forEach((k,i)=>{c.fillStyle=k;c.beginPath();c.moveTo(0,0);c.arc(0,0,38,i*TAU/6,(i+1)*TAU/6);c.fill();c.save();c.rotate((i+.5)*TAU/6);txt(c,'DEB',23,4,10,INK);c.restore()});c.restore();poly(c,[[x-8,y-154],[x+8,y-154],[x,y-134]],INK)});
  // you, your tent and your fire
  sadTent(c,850,GROUND+16,n>14?.7:1,t);fireAt(c,762,GROUND+44,n<1?16:40+late*64,t);drop('me',o.meX??706,GROUND+42,(x,y)=>me(c,x,y,1.3,t,b,n));
  if(rules>2)drop('r2',930,GROUND+40,(x,y)=>{line(c,[[x-34,y],[x,y-96],[x+34,y]],'#8a5a3b',7);boxy(c,x-54,y-122,108,76,'#fffdf0',3);txt(c,'9AM MEETING',x,y-98,14,'#a0244a');txt(c,'(MANDATORY',x,y-78,13,INK);txt(c,'FUN)',x,y-60,13,INK)});
  zone('F',GROUND+56,.92);
  who.forEach((k,i)=>{const x=[520,1110,350,1240,190,1390,60,1530,430,1175,265,1320,600,1000,150,1460][i%16];drop('s:'+k,x,GROUND+66+(i%2)*12,(X,Y)=>stray(c,k,X,Y,1.08,t,b+i*.4))});
  if(rules>3)drop('r3',90,GROUND+74,(x,y)=>{boxy(c,x-46,y-92,92,92,'#14665f',4);rr(c,x-36,y-84,72,34,2,'#0b2a26');circ(c,x,y-64,13,SK[1]);txt(c,'DUES $1,400',x,y-34,13,'#fff');txt(c,'+ VIBES',x,y-17,13,'#ffd23e')});
  if(rules>4)drop('r4',1510,GROUND+74,(x,y)=>{c.save();c.translate(x+36,y);c.scale(1.35,1.35);c.translate(0,-33);target(c,2,t,b);c.restore();for(const d of[-86,-6]){line(c,[[x+d,y],[x+d,y-62]],GOLD,7);circ(c,x+d,y-66,8,GOLD)}c.strokeStyle='#c4202f';c.lineWidth=9;c.beginPath();c.moveTo(x-86,y-58);c.quadraticCurveTo(x-46,y-20,x-6,y-58);c.stroke()});
  if(n<4)for(let i=0;i<9;i++){const w=v.x1-v.x0,x=v.x0+((i*233+t*(60+i*9))%(w+300))-150;dusty(c,x,520+(i*71)%330,190+i%3*70,.42*(1-n/4))}}
const adult0=(c,G)=>adultAt(c,0,0,1,{skin:G,hair:G,top:G,legs:G,beard:9,arms:[[[-13,-82],[-28,-90],[-26,-118]],[[13,-82],[24,-66],[12,-52]]]});
