'use strict';
/* Running order for every venue, how many things you get in each, and which day it is. */
const DAYS={};
{const plan=[
 ['SUNDAY: ONLY NINE HOURS IN LINE','airport:6 mart:4 gas:5 dust:7 greet:4 queue:5 camp:3 pave:7'],
 ['MONDAY: STILL HYDRATED','moth:7 brunch:5 yoga:4 street:4 roller:5 breath:3 pants:5 pets:4 limon:4 pool:4 cacao:5 coach:7 book:8'],
 ['TUESDAY: TUTUS, AND SOMEBODY\'S GOAT','tutu:5 slip:5 foam:5 bikes:6 rvparty:5 wings:4 chute:7 bounce:4 swing:5 selfie:6 bath:5 sk8:5 playground:5 spankys:7 glamcocks:6'],
 ['WEDNESDAY: LOST THE BIKES','warehouse:3 silent:3 bubbles:6 trinket:5 midway:8 candy:4 pony:4 whomp:5 ship:3 dome:9 bikepark:5 costume:5 thunder:5 jumbo:7 opulent:7 lost:4'],
 ['THURSDAY: LOST THE GROUP','chomp:6 duck:4 orgy:3 slut:4 sheep:5 rope:4 talk:7 center:4 trap:5 hoa:7 distrikt:5 sushi:6 karaoke:4 medic:4 dark:5 embers:5 blinky:5 mud:6 skydive:6 train:5 roof:6'],
 ['FRIDAY: IS IT FRIDAY?','white:6 steam:7 pulpo:5 rheart:5 worrier:5 statues:6 arcade:6 chapel:5 milehigh:5 cloud:6 ice:6 rich:5 bunker:4 moon:6 daft:7 pinkmammoth:7 spare:5'],
 ['SATURDAY: BURN NIGHT','sunrise:4 cheese:6 mirror:7 words:6 better:5 sea:7 volcano:4 diplo:4 void:7 hearts:5 trash:10 man:4'],
 ['SUNDAY: THE QUIET BIT','temple:4'],
 ['MONDAY: EXODUS','exodus:3'],
 ['TUESDAY: THE DEFAULT WORLD','office:5'],
 ['SHH: NOBODY TELLS YOU ABOUT THESE','loo:5 toast:5 phone:5 cinema:5 crew:6 dip:5 piano:5 first:5']];
 const at=new Map();let i=0;for(const[day,list]of plan){DAYS[i]=day;for(const s of list.split(' ')){const[id,n]=s.split(':');at.set(id,[i++,+n])}}
 for(const s of STAGES){s.id??=s.art;if(!at.has(s.id))throw new Error('No place in the running order: '+s.id);s.shots=at.get(s.id)[1]}
 if(at.size!==STAGES.length)throw new Error('The running order names a venue that does not exist');
 STAGES.sort((a,b)=>at.get(a.id)[0]-at.get(b.id)[0]);
 const L=(id,line)=>STAGES.find(s=>s.id===id).line=line;L('camp',[0,4,0,4]);L('dust',[3,0,3,5]);L('pool',[6,0,4,1]);
 /* the fuck-it bucket turns up all over: [venue, which throw] */
 for(const[id,n]of[['mart',1],['brunch',2],['pave',1],['bikes',1],['slip',1],['coach',2],['warehouse',2],['lost',1],['orgy',1],['hoa',1],['train',2],['karaoke',2],['medic',3],['steam',1],['volcano',1],['trash',2],['void',3],['exodus',2],['office',1],['spare',2]]){const s=STAGES.find(s=>s.id===id),l=[...s.line];if(s.id==='orgy')l.splice(n,0,14);else l[n]=14;s.line=l}
 /* and so do pickles */
 for(const[id,n]of[['greet',2],['pets',1],['bounce',2],['orgy',2],['midway',3],['sushi',1],['duck',3],['talk',2],['cloud',2],['chapel',2],['candy',2],['temple',2],['diplo',2],['bath',3],['book',3],['ice',2],['spare',4]]){const s=STAGES.find(s=>s.id===id),l=[...s.line];l[n]=15;s.line=l}
 /* the sparkle pony goes where the cameras are */
 for(const[id,n]of[['brunch',1],['coach',3],['slip',0],['selfie',1],['bubbles',2],['candy',1],['chomp',2],['white',1],['rheart',2],['rich',1],['hearts',1],['cheese',3]]){const s=STAGES.find(s=>s.id===id),l=[...s.line];l[n]=16;s.line=l}
 /* a lone darkwad or sparkle pony, wherever you'd expect one */
 for(const id of['brunch','coach','selfie','bubbles','white','rich','rheart','hearts','tutu'])STAGES.find(s=>s.id===id).odd='pony';for(const id of['ship','silent','daft','trash','spare','train','moth','chomp','man'])STAGES.find(s=>s.id===id).odd='dark';
 for(const id of['bath','warehouse','talk','wings','moon'])STAGES.find(s=>s.id===id).in=1;
 /* whose record is on: 11 Circling The Sun, 12 Drift Away With The Tide, 13 Something Sweeter, 14 Feels Like Home, 15 Tomorrow, 16 Who We Are,
    17 Armchair, 18 Heart, 19 A Week In Rome, 20 All I Need Is You, 21 You're Not Alone.
    22 is Carl's: hard, fast techno, and only for him.
    A few places suit one in particular. The rest take turns, never the same twice running. The odd ones keep their odd tunes. */
 {const suits={22:'playground',11:'sunrise steam whomp dome daft',12:'phone cinema ship duck cloud dust sea slip pool moon',13:'loo candy limon brunch bubbles cheese foam',14:'first toast greet camp rvparty pants hoa spare',15:'dip piano yoga queue rheart exodus roof better',16:'crew man thunder silent mirror volcano',17:'hoa pants daft bath',18:'rheart hearts loo',19:'yoga queue greet spare',20:'better roof steam',21:'camp rvparty exodus moon'},own={};for(const n in suits)for(const id of suits[n].split(' '))own[id]=+n;
  let last=0,turn=0;STAGES.forEach((s,i)=>{const ahead=own[STAGES[i+1]?.id];if(own[s.id]&&own[s.id]!==last)s.song=own[s.id];else if(own[s.id]||[0,1,2,3,4,8].includes(s.song)||s.id==='chute')do s.song=11+turn++*5%11;while(s.song===last||s.song===ahead);if(s.song>10)s.tr=0;last=s.song})}
 for(const s of STAGES)if(!VENUE_ART[s.art]||!TOUCH[s.art]&&!V2[s.art]&&!V3[s.art]&&!V6[s.art])throw new Error('Missing art: '+s.art);
 const seen=new Set();for(const s of STAGES){s.fresh=[...new Set(s.line)].filter(k=>!seen.has(k));s.fresh.forEach(k=>seen.add(k))}}
