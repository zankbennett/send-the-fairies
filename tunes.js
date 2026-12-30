'use strict';
/* Twelve real songs, rebuilt note for note out of oscillators. No recordings and no voices in here: the basslines, chords and
   hooks are the originals', and where somebody sang, a synth has a go instead.
   Every part is a list of bars; every bar is step:note/length in sixteenths. Eight bars and round again.
   bass, pad, riff (what never stops), sung (the tune somebody used to sing) and hook (what comes in at the drop).
   Steps can fall between the sixteenths, for triplets. lead is a slow tune over the top at the drop.
   vox means the hook is the sung tune again, so the riff gets the big sound there. The riffs run the show; the singing visits. */
const TUNES=(()=>{
  const run=(bars,f)=>Array.from({length:bars},(_,b)=>Array.from({length:16},(_,q)=>f(b*16+q,b,q)).filter(Boolean).join(' '));
  const every=(n,steps,d=1)=>steps.map(s=>`${s}:${n}/${d}`).join(' ');
  const T={
  circling:{title:'Circling The Sun',bpm:122,gain:1,from:0,
    bass:['0:Eb0/12 12:Ab0/4','0:Ab0/14 14:Bb0/2','0:Ab0/16','0:Ab0/8 8:Bb0/8','0:Eb0/12 12:Ab0/4','0:Ab0/16','0:Ab0/14 14:Bb0/2','0:Ab0/14 14:Bb0/2'],roll:1,
    pad:['0:Eb2+Bb2+D3+G3/12 12:Eb2+Ab2+C3+G3/4','0:Eb2+Ab2+C3+G3/16','0:C2+Ab2+Eb3+G3/16','0:C2+Ab2+Eb3+G3/16','0:Eb2+Bb2+D3+G3/12 12:Eb2+Ab2+C3+G3/4','0:Eb2+Ab2+C3+G3/16','0:C2+Ab2+Eb3+G3/16','0:C2+Ab2+Eb3+G3/16'],
    riff:run(8,(s,b,q)=>{const i=[0,2,5,6,10,12,13].indexOf(q),e=b%4===0&&q<12;return i>=0&&`${q}:${(e?['D4+G3','Eb4+Bb3','D4+G3','G4+Bb3','Eb4+Bb3']:['G3+C4','Eb4+C4','G3+C4','Eb4+G4','C4+Eb4','G3+Eb4','C4+Eb4'])[i]||'Eb4+C4'}/1`}),
    sung:['0:Bb3/2 2:G3/2 4:F3/2 6:D3/2 8:Eb3/8','0:Ab3/3 4:G3/4 8:F3/2 10:G3/2 12:Eb3/7','14:C4/6','4:Bb3/6 10:G3/3 14:Bb3/6','','0:Ab3/3 4:G3/4 8:F3/2 10:G3/2 12:Eb3/7','14:C4/6','4:Bb3/6 10:G3/3 14:Bb3/2'],
    hook:['0:Bb2/3 3:G3/4 7:D4/15','6:Eb4/17','7:Eb4/16','7:F4/9','0:Bb2/3 3:G3/4 7:D4/15','6:Eb4/15','5:C4/18','7:Bb3/9'],
    acc:[[3,11],[3,6,14]]},
  drift:{title:'Drift Away With The Tide',bpm:123,gain:1.05,from:0,
    bass:['0:F#0/16','0:F#0/14 14:Bb0/8','6:Ab0/8 14:C#1/8','6:F#0/40','','0:F#0/14 14:Bb0/8','6:Ab0/6 12:F#0/20',''],
    pad:['0:C#2+F2+Bb2/16','0:C#2+F2+Bb2/14 14:F2+Bb2+C#3/8','6:Eb2+Ab2+C3/8 14:Eb2+Ab2+C#3/8','6:C#2+F2+Bb2/26','','0:C#2+F2+Bb2/14 14:F2+Bb2+C#3/8','6:Eb2+Ab2+C3/6 12:C#2+F2+Ab2/12','8:C#2+F2+Bb2/8'],
    riff:(()=>{const c=['C#3+F3+Bb3','F3+Bb3+C#4','Eb3+Ab3+C4','Eb3+Ab3+C#4','C#3+F3+Ab3'],at=s=>s<32?0:s<38?1:s<47?2:s<48?3:s<56?4:s<96?0:s<102?1:s<108?2:s<120?4:0;return run(8,(s,b,q)=>(s%32)%3===0&&s%32<31&&`${q}:${c[at(s)]}/2`)})(),
    sung:['0:Bb3/14','10:Ab3/4 14:C#4/8','6:C4/8 14:F3/8','6:Bb3/12','','10:Ab3/4 14:C#4/8','6:C4/6 12:Ab3/10',''],
    hook:['0:Bb3/20','10:Ab3/4 14:C#4/8','6:C4/8 14:F3/8','6:Bb3/8 14:F4/2','0:C#4/20','10:Ab3/4 14:C#4/8','6:C4/6 12:F4/12','8:Eb4/8'],
    acc:[[11],[11,14]],clap:1,vox:1,push:1.6},
  sweeter:{title:'Something Sweeter',bpm:123,gain:1,from:3,
    bass:['0:G0/48','','','0:Bb0/14 14:C1/2','0:Eb0/56','','','8:F0/7 15:C1/1'],
    pad:['0:G1+D2+Bb2/64','','','','0:G1+Eb2+Bb2/64','','',''],
    riff:run(8,(s,b,q)=>{const u=s%64,w=u%3;return b<4?(w===0?`${q}:D3/1`:w===1&&`${q}:Bb3/1`):(w===0?`${q}:G3/1`:w===2&&`${q}:Bb2/1`)}),
    tick:run(8,(s,b,q)=>[2,3,6,9,11,14].includes(q)&&`${q}:G4/1`),
    sung:['4:C4/3 8:Bb3/6','','12:G3/4','0:D4/6 6:Eb4/6 12:C4/2 14:D4/6','4:C4/14','','','8:C4/6 14:Bb3/6'],
    hook:['4:C4/3 8:G3/20','','12:G3/4','0:D4/6 6:Eb4/6 12:C4/2 14:D4/6','4:C4/16','8:G3/20','','8:C4/6 14:Bb3/6'],
    acc:[[3,6],[7,10]],vox:1},
  feels:{title:'Feels Like Home',bpm:124,gain:1,from:0,
    bass:['0:Bb0/16','0:C1/16','0:D1/16','0:D1/2 2:F1/11 13:G1/3','0:Bb0/16','0:C1/16','0:D1/32',''],roll:1,
    pad:['0:Bb1+F2+A2+D3/16','0:C2+G2+D3+E3/16','0:D2+A2+D3+F3/32','','0:Bb1+F2+A2+D3/16','0:C2+G2+D3+E3/16','0:D2+A2+F3+A3/32',''],
    riff:run(8,(s,b,q)=>{const c=[['D3','F3','A3','D4'],['D3','E3','G3','D4'],['D3','F3','A3','D4'],['D3','F3','A3','C4']][b%4];return`${q}:${c[[0,2,1,3,0,2,3,1][(q+(q>7?3:0))%8]]}/1`}),
    sung:['0:C4/6 7:A3/6','0:G3/4 4:F3/2 6:G3/4 10:F3/2 12:G3/9','11:G3/3 14:G3/4','4:F3/2 6:G3/3 9:F3/2 12:G3/8','0:C4/6 7:A3/6','0:G3/4 4:F3/2 6:G3/3 12:G3/7','4:F3/2 6:G3/2 12:G3/7',''],
    hook:run(8,(s,b,q)=>({0:'0:D4/2',3:'3:D4/3',6:'6:C4/2',8:'8:D4/4'})[q]),stab:1,
    acc:[[3],[3,14]]},
  tomorrow:{title:'Tomorrow',bpm:124,gain:1,from:1,
    bass:['0:C1/32','','0:G0/32','','0:A0/32','','0:F0/32',''],
    pad:['0:C2+G2+C3+E3/32','','0:G1+D2+G2+B2/32','','0:A1+E2+A2+C3/32','','0:F1+C2+A2+C3/32',''],
    riff:run(8,(s,b,q)=>q%2===0&&`${q}:${['G4',b<2?'E4':b<4?'D4':'C4','B4','C5'][q/2%4]}/2`),
    tick:run(8,(s,b,q)=>{const i=[0,3,5,6,7,11,13,14].indexOf(q),A=b===4||b===5;return i>=0&&`${q}:${(A?['E3','E3','E3','A2','A3','A2','A2','A2']:['D3','D3','D3','C3','G3','C3','C3',b===3?'G3':'C3'])[i]}/1`}),
    sung:['','0:E4/12 12:D4/12','','0:D4/12 12:C4/10','','0:D4/12 12:C4/8','','4:G3/2 6:D4/5 11:C4/12'],
    hook:['12:G3/4','0:E4/12 12:D4/12','','0:D4/12 12:C4/10','14:G3/2','0:D4/12 12:C4/8','','4:G3/2 6:D4/5 11:C4/12'],keys:1,vox:1,
    acc:[[3,6],[10]]},
  who:{title:'Who We Are',bpm:124,gain:1,from:0,
    bass:['0:C1/32','14:B0/2','0:E1/30','14:F#1/2','0:D1/32','14:C1/2','0:D1/32',''],
    pad:['0:C2+A2+D3+G3/28','12:C2+C3+E3/4','0:B1+B2+D3+G3/16','0:B1+B2+E3+G3/16','0:A1+A2+D3+F#3/28','12:B2+E3/4','0:A1+A2+D3+F#3/32',''],
    riff:run(8,(s,b,q)=>({0:b<4?'0:E3/2':'0:D3/2',3:'3:F#3/2',6:'6:G3/2',9:'9:A3/2',12:b<4?'12:E3/2':'12:D3/2',14:b<3?'14:E3/2':'14:D3/2'})[q]),
    tick:run(8,(s,b,q)=>`${q}:${b<4?'G4':'F#4'}/1`),
    sung:['','','','','0:D3/3 4:D3/3 6:G3/4 10:G3/2 12:F#3/8','6:F#3/3 10:F#3/2 12:A3/1 13:F#3/1 14:A3/1 15:D4/1','0:A3/3 4:A3/2 6:G4/4 10:G4/2 12:F#4/8','13:G3/1 14:B3/1 15:E4/1'],
    hook:run(8,(s,b,q)=>({0:b<4?'0:E4/3':'0:D4/3',3:'3:F#4/3',6:'6:G4/3',9:'9:A4/3',12:b<4?'12:E4/2':'12:D4/2',14:b<3?'14:E4/2':b===7?'14:B4/1 15:G4/1':'14:D4/2'})[q]),moog:1,
    acc:[[3,6],[3,6,14]]},
  armchair:{title:'Armchair',bpm:122,gain:1,from:0,
    bass:['0:F0/16','0:F0/8 8:G0/8','0:Eb0/16','0:Eb0/8 8:D0/8','0:F0/16','0:F0/8 8:D0/8','0:Eb0/16','0:Eb0/8 8:G0/8'],
    pad:['0:F2+A2+C3+F3/24','8:G2+Bb2+D3+G3/8','0:Eb2+G2+Bb2+G3/24','8:D2+F2+D3+Bb3/8','0:F2+A2+C3+A3/24','8:D2+A2+D3+F3/8','0:Eb2+G2+Bb2+G3/32',''],
    // a note every six sixteenths, and an answer that lands in the gaps
    riff:run(8,(s,b,q)=>s%6===0&&`${q}:F3+C4/2`),
    tick:run(8,(s,b,q)=>`${q}:${['F4','A4','Bb4','C5','Bb4','A4'][(s+2)%6]}/1`),
    hook:['4:A3/2 10:A3/2','0:A3/2 6:A3/2 10:F3/2 12:G3/2 14:Bb3/2','4:Bb3/2 10:Bb3/2','0:Bb3/2 6:Bb3/2 10:F3/2 12:G3/2 14:A3/2','4:A3/2 10:A3/2','0:A3/2 6:A3/2 10:F3/2 12:A3/2 14:G3/2','4:G3/2 10:G3/2','0:G3/2 4:G3/2 6:D4/2 10:A3/2 12:D4/2 14:C4/2'],
    sung:[],stab:1,loud:1.8,rise:1,acc:[[4,10],[6,14]]},
  heart:{title:'Heart',bpm:124,gain:1,from:0,
    bass:['0:F#0/32','','0:C#0/32','','0:B-1/32','','0:C#0/32',''],roll:1,
    pad:['0:F#2+A2+C#3+F#3/32','','0:F2+Ab2+C#3+F3/32','','0:F#2+B2+D3+F#3/32','','0:F2+Ab2+C#3+F3/32',''],
    riff:run(8,(s,b,q)=>{const lo=b%4<2?'F#3':'C#3',n=b%2?{0:lo,1:'A3',2:'C#4',3:lo,4:'B3',6:lo,8:'A3',11:'Ab3',13:'Ab3',15:'Ab3'}[q]:{0:lo,1:'A3',2:'C#4',3:lo,4:'B3',6:'Ab3',8:'A3',11:'Ab3',14:lo}[q];return n&&`${q}:${n}/1`}),
    tick:run(8,(s,b,q)=>[0,2,3,4].includes(q%8)&&`${q}:${q%8?'C#4':'C#3'}/1`),
    hook:['0:Ab3/2 2:A3/4 6:F#3/2 8:Ab3/2 10:A3/4 14:F#3/2','2:C#4/2 4:B3/2 6:C#4/2 8:A3/2 12:Ab3/2 14:F#3/2','0:A3/2 2:B3/4 6:Ab3/2 8:A3/2 10:B3/4 14:Ab3/2','2:C#4/2 4:B3/2 6:C#4/2 8:A3/2 12:Ab3/3','0:B3/2 2:C#4/4 6:A3/2 8:B3/2 10:C#4/4 14:A3/2','2:C#4/2 4:B3/2 6:C#4/2 8:A3/2 12:Ab3/2 14:F3/2','0:F#3/2 2:Ab3/4 6:F3/2 8:F#3/2 10:Ab3/4 14:F3/2','2:A3/2 4:Ab3/2 6:A3/2 8:F#3/1 10:F#3/1 12:F#3/1 13:F#3/1 15:F#3/1'],
    sung:[],keys:1,rise:1,acc:[[3,6],[10,14]]},
  rome:{title:'A Week In Rome',bpm:122,gain:1,from:0,
    bass:['0:A0/32','','0:E0/32','','0:F0/32','','0:D0/32',''],
    pad:['0:A1+E2+B2+C#3+E3/32','','0:E2+B2+D3+G3/16','0:E2+B2+D3+F#3/16','0:F2+A2+C3+E3/32','','0:D2+F#2+A2+E3/32',''],
    // three notes going round in a bar of four, so it never lands where you left it
    riff:run(8,(s,b,q)=>`${q}:${[['A3','C#4','E4'],['B3','D4',b===3?'F#4':'G4'],['A3','C4','E4'],['A3','D4','E4']][b>>1][s%32%3]}/1`),
    lead:['6:C#4/18','8:A3/2 10:B3/6','0:D4/27','','0:C4/25','12:B3/2 14:A3/18','','8:A3/2 10:B3/5'],
    hook:[],sung:[],keys:1,vox:1,rise:.7,push:.85,acc:[[3,11],[6,14]]},
  madrid:{title:'Madrid',bpm:124,gain:1,from:0,
    bass:['0:E1/32','','0:D1/32','','0:C1/32','','0:D1/32',''],
    pad:['0:E2+B2+F#3+G3/32','','0:D2+A2+E3+F#3/32','','0:C2+G2+D3+E3/32','','0:D2+A2+E3+F#3/32',''],
    // twelve to the bar over a straight four
    riff:[['B3','G3','','G3','G3','B3','G3','','G3','G3'],['B3','G3','','G3+B3','G3','B3','G3+C4','','G3+B3','G3'],['A3','F#3','','F#3','F#3','A3','F#3','','F#3','F#3'],['A3','F#3','','F#3','F#3','A3','F#3+B3','','F#3+A3','F#3'],['G3','E3+B3','G3','E3','E3','G3','E3+B3','G3','E3','E3'],['G3','E3+B3','G3','E3','E3','G3','E3+A3','','E3+G3','E3'],['A3','F#3+B3','A3','F#3','F#3','A3','F#3+B3','A3','F#3','F#3'],['A3','F#3+B3','','F#3','F#3','A3+D4','F#3+B3','','F#3+A3','F#3']].map(b=>b.map((n,i)=>n&&`${[0,2.667,4,5.333,6.667,8,10.667,12,13.333,14.667][i]}:${n}/2`).filter(Boolean).join(' ')),
    tick:['E','E','D','D','C','C','D','D'].map(k=>Array.from({length:12},(_,i)=>`${(i*4/3).toFixed(3)}:${i%4===2?{E:'B3',D:'A3',C:'G3'}[k]:k+'3'}/1`).join(' ')),
    lead:['','15:D4/31','','15:C4/31','','','0:D4/30','15:E4/16'],
    hook:[],sung:[],vox:1,rise:1,push:1.35,acc:[[],[]]},
  need:{title:'All I Need Is You',bpm:124,gain:1,from:0,
    bass:['0:A0/16','0:C1/16','0:F0/32','','0:A0/16','0:C1/16','0:F0/32',''],roll:1,
    pad:['0:A1+G2+C3+E3/16','0:C2+G2+B2+D3/16','0:F1+G2+A2+C3/32','','0:A1+G2+C3+E3/16','0:C2+G2+B2+D3/16','0:F1+G2+A2+C3/32',''],
    riff:run(8,(s,b,q)=>{const i=[0,2,3,5,7,8,10,12,13,15].indexOf(q),c=[['A2+A3','C3+C4','E3+E4'],['G2+G3','B2+B3','D3+D4'],['G2+G3','A2+A3','C3+C4'],['G2+G3','A2+A3','C3+C4']][b%4];return i>=0&&`${q}:${c[i%3]}/1`}),
    hook:[],sung:[],vox:1,rise:1.8,push:2.5,acc:[[3,11],[6,14]]},
  alone:{title:'You\'re Not Alone',bpm:124,gain:1,from:0,
    bass:['0:A0/56','','','8:G0/8','0:F0/32','','0:D0/32',''],roll:1,
    pad:['0:A1+E2+G2+C3+E3/56','','','8:G1+D2+G2+B2+E3/8','0:F1+E2+G2+C3+E3/32','','0:D2+A2+C3+E3+G3/32',''],
    riff:run(8,(s,b,q)=>[0,3,6,8,11,14].includes(q)&&`${q}:${q%8===3?'C3+G3':'A2+E3'}/2`),
    hook:['0:A3/5 6:A3/2 8:A3/4 13:A3/3','0:A3/5 6:A3/2 8:B3/3 11:C4/1 12:B3/4','0:B3/5 6:A3/2 8:A3/4 13:A3/3','0:A3/5 6:A3/2 8:B3/3 11:C4/1 12:B3/4','0:A3/5 6:A3/2 8:A3/4 13:A3/3','0:A3/5 6:A3/2 8:B3/3 11:C4/1 12:B3/4','0:D4/5 6:A3/2 8:A3/4 13:A3/3','0:A3/5 6:A3/2 8:D4/3 11:C4/3 14:B3/1 15:C4/1'],
    sung:[],keys:1,rise:1,loud:1.15,acc:[[3,6],[14]]},
  // Carl gets his own: nobody's record, just very fast and very cross
  hard:{title:'Faster, Carl',bpm:140,gain:1,from:0,hard:1,
    bass:['0:F#0/64','','','','0:F#0/48','','','0:G0/8 8:E0/8'],
    pad:['0:F#1+C#2+F#2/64','','','','0:F#1+C#2+G2/64','','',''],
    riff:(()=>{const a='0:F#2/1 2:F#3/1 3:F#2/1 5:A2/1 6:F#2/1 8:G2/1 9:F#2/1 11:F#3/1 13:E2/1 14:F#2/1 15:C#3/1',b='0:F#2/1 2:F#2/1 3:F#3/1 5:G2/1 6:A2/1 8:F#2/1 10:F#3/1 11:C#3/1 12:C3/1 14:A2/1 15:G2/1';return[a,b,a,'0:F#2/1 1:F#3/1 3:F#2/1 4:F#3/1 6:G3/1 7:F#3/1 9:E3/1 10:C#3/1 12:A2/1 13:G2/1 14:F#2/1 15:E2/1',a,b,a,'0:G3/1 1:F#3/1 3:F#2/1 4:G3/1 5:F#3/1 7:F#2/1 8:G3/1 9:F#3/1 11:A3/1 12:G3/1 13:F#3/1 14:E3/1 15:C#3/1']})(),
    tick:run(8,(s,b,q)=>[2,5,7,10,13,15].includes(q)&&`${q}:${q%5?'C#5':'F#5'}/1`),
    hook:run(8,(s,b,q)=>(b%2?[3,6,11]:[3,6]).includes(q)&&`${q}:${b%4===3?'G3+Bb3+D4':'F#3+A3+C#4'}/2`),
    sung:[],vox:2,rise:.9,push:1.25,acc:[[7,10],[7,10,15]]}};
  const PC={C:0,'C#':1,D:2,Eb:3,E:4,F:5,'F#':6,G:7,Ab:8,A:9,Bb:10,B:11},num=n=>{const m=/^([A-G][#b]?)(-?\d)$/.exec(n);if(!m)throw Error('bad note '+n);return PC[m[1]]+(+m[2]+2)*12};
  for(const k in T)for(const p of['bass','pad','riff','tick','sung','hook'])if(T[k][p])T[k][p]=T[k][p].flatMap((b,i)=>b.split(' ').filter(Boolean).map(e=>{const[,q,n,d]=/^([\d.]+):(.+)\/(\d+)$/.exec(e);return{at:i*16+Math.floor(q),o:q%1,n:n.split('+').map(num),d:+d}}));
  return T})();
/* The band. `kit` is the bits of the mixing desk that audio.js owns */
function Band(kit){
  const hz=m=>440*2**((m-69)/12);let ac,bus,echo,tune=null;
  function plug(t){tune=t;ac=kit.ac();if(!ac)return;const now=ac.currentTime;if(bus){const b=bus,e=echo;b.gain.setTargetAtTime(0,now,.12);e.gain.setTargetAtTime(0,now,.12);setTimeout(()=>{b.disconnect();e.disconnect()},4000)}
    if(!t){bus=echo=null;return}bus=ac.createGain();bus.gain.value=t.gain*.8;bus.connect(kit.duck());
    // dotted eighths, left then right
    echo=ac.createGain();const l=ac.createDelay(1),r=ac.createDelay(1),fb=ac.createGain(),pl=ac.createStereoPanner(),pr=ac.createStereoPanner(),d=45/t.bpm,tone=ac.createBiquadFilter();tone.type='lowpass';tone.frequency.value=3600;l.delayTime.value=r.delayTime.value=d;fb.gain.value=.42;pl.pan.value=-.75;pr.pan.value=.75;
    echo.connect(tone).connect(l);l.connect(pl).connect(bus);l.connect(r);r.connect(pr).connect(bus);r.connect(fb).connect(l)}
  /* one note: a stack of oscillators, a filter that moves, a level that moves */
  function note(n,t,d,v,o){const g=ac.createGain(),f=ac.createBiquadFilter(),end=t+d+(o.r||.1);f.type='lowpass';f.Q.value=o.q??1;const[c0,c1,ct]=o.cut;f.frequency.setValueAtTime(c0,t);f.frequency.exponentialRampToValueAtTime(c1,t+ct);if(o.fall)f.frequency.exponentialRampToValueAtTime(o.fall,Math.max(t+ct+.02,t+d));
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.004));if(o.dec)g.gain.setTargetAtTime(v*(o.sus||0),t+(o.a||.004),o.dec);g.gain.setTargetAtTime(0,t+d,(o.r||.1)/4);f.connect(g);
    let last=g;if(o.pan){last=ac.createStereoPanner();last.pan.value=o.pan;g.connect(last)}last.connect(o.bus||bus);if(o.echo){const s=ac.createGain();s.gain.value=o.echo;last.connect(s).connect(echo)}if(o.room){const s=ac.createGain();s.gain.value=o.room;last.connect(s).connect(kit.room())}
    for(const[type,det,lev,oct]of o.osc){const w=ac.createOscillator();w.type=type;w.frequency.setValueAtTime(hz(n+(oct||0)),t);w.detune.value=det;if(o.slide)w.frequency.setValueAtTime(hz(n+(oct||0)-o.slide),t),w.frequency.exponentialRampToValueAtTime(hz(n+(oct||0)),t+.05);
      if(o.vib&&d>.35){const q=ac.createOscillator(),qg=ac.createGain();q.frequency.value=5.2;qg.gain.setValueAtTime(0,t+.18);qg.gain.linearRampToValueAtTime(o.vib,t+Math.min(d,.7));q.connect(qg).connect(w.detune);q.start(t);q.stop(end)}
      if(lev===1)w.connect(f);else{const a=ac.createGain();a.gain.value=lev;w.connect(a).connect(f)}w.start(t);w.stop(end)}}
  const SUPER=[['sawtooth',-17,.5],['sawtooth',-7,.8],['sawtooth',0,1],['sawtooth',8,.8],['sawtooth',18,.5],['square',0,.45,-12]];
  const WIDE=[['sawtooth',-13,1],['sawtooth',12,1],['square',0,.4,-12]];
  const V={
    bass(n,t,d,L,roll,spb){const o=0;note(n,t,d,.27,{osc:[['sine',0,1],['sine',0,.4,12]],cut:[400,400,.01],a:.008,r:.09});
      if(roll)for(let q=0;q*spb/4<d-.02;q++)if(q%4)note(n+12,t+q*spb/4,spb/4*.8,q%4===2?.15:.1,{osc:[['sawtooth',-6,1],['sawtooth',6,1]],cut:[420+L*170,160,.14],q:4,dec:.09,r:.05});
      if(!roll)note(n+o,t,d,.1,{osc:[['sawtooth',-7,1],['sawtooth',7,1],['sawtooth',2,.6,12]],cut:[260+L*90,360+L*150,Math.min(d,.9)],q:2,a:.02,r:.12})},
    pad(ns,t,d,L,big){const c=460+L*300+(big?900:0);ns.forEach((n,i)=>{for(const s of[-1,1])note(n+12*(n<50),t,d,big?.037:.032,{osc:[['sawtooth',s*(7+i*2),1],['sawtooth',s*-3,.6]],cut:[c*.6,c,Math.max(.1,d*.6)],q:.6,a:.09,r:.5,pan:s*.7,room:.35})})},
    keys(ns,t,d){ns.forEach((n,i)=>note(n+(n<55?12:0),t+i*.012,Math.min(d,2.4),.05,{osc:[['triangle',0,1],['sine',0,.35,12],['sine',4,.12,19]],cut:[2600,700,.8],dec:.55,sus:.12,r:.5,pan:(i-1.5)*.2,room:.5}))},
    pluck(ns,t,d,L,u,v=1){ns.forEach((n,i)=>note(n,t,Math.min(d,.26),(ns.length>2?.042:ns.length>1?.05:.07)*v,{osc:[['sawtooth',-6,1],['sawtooth',7,.8],['square',0,.3,-12]],cut:[500+L*620+u*1500,240+L*90,.17],q:3.5,dec:.12,sus:.05,r:.12,pan:ns.length>1?(i-(ns.length-1)/2)*.45:.18*Math.sin(t*3),echo:.3,room:.18}))},
    // the riff with everything turned up: wide saws, snapped open
    riff(ns,t,d,v){const m=v*(ns.length>2?.03:ns.length>1?.04:.058),l=Math.min(d,.34);ns.forEach((n,i)=>{const pan=ns.length>1?(i-(ns.length-1)/2)*.5:0;note(n,t,l,m,{osc:ns.length>1?WIDE:SUPER,cut:[7600,1500,.2],fall:900,q:1.6,a:.003,r:.14,dec:.15,sus:.28,echo:.3,room:.26,pan});
      if(i===ns.length-1)for(const s of[-1,1])note(n+12,t,l,m*.3,{osc:[['sawtooth',s*13,1]],cut:[8200,2600,.16],a:.003,r:.14,dec:.12,sus:.2,pan:s*.85,room:.3})})},
    tick(n,t,L,k,v=1){note(n,t,.05,.028*v*(.6+.4*k),{osc:[['square',0,1],['sine',0,.7,12]],cut:[1500+L*500,600,.06],q:2,dec:.035,r:.05,pan:k?.5:-.5,echo:.35})},
    // where somebody used to be singing: the big strings from the drop, bowed in gently and kept well back
    sung(n,t,d,v){const len=d*1.04,a=Math.min(.09,d*.35);note(n,t,len,.043*v,{osc:SUPER,cut:[900,2600,Math.min(.35,d*.7)],fall:1500,q:.7,a,r:.45,vib:6,echo:.22,room:.5});
      for(const s of[-1,1])note(n+12,t,len,.016*v,{osc:[['sawtooth',s*11,1],['sawtooth',s*-5,.6]],cut:[1400,3000,.3],q:.6,a:a*1.3,r:.5,pan:s*.8,room:.5})},
    hook(n,t,d,stab,z=1){note(n,t,d*(stab?.8:.97),.062*z,{osc:SUPER,cut:stab?[7200,1700,.2]:[2600,7200,.09],fall:stab?1000:3800,q:1,a:.006,r:stab?.16:.28,vib:stab?0:9,dec:stab?.16:0,sus:.25,echo:.34,room:.4});for(const s of[-1,1])note(n+12,t,d*.9,.02*z,{osc:[['sawtooth',s*11,1]],cut:[4200,2800,.3],a:.01,r:.3,pan:s*.8,room:.4})},
    // three fat oscillators, one of them an octave down, leaning into a ladder: two filters in a row, a bit of drive, and it slides between notes
    moog(n,t,d,v,open=.5){const end=t+d+.22,g=ac.createGain(),a=ac.createBiquadFilter(),b=ac.createBiquadFilter(),dr=ac.createWaveShaper(),pre=ac.createGain(),wt=ac.createGain(),was=V.last&&t-V.last.t<.5&&t>V.last.t?V.last.n:n;V.last={n,t};
      const top=hz(n)*(2.6+open*3.4),low=hz(n)*(1.25+open*.7);for(const[f,q]of[[a,.6],[b,5]]){f.type='lowpass';f.Q.value=q;f.frequency.setValueAtTime(low*.8,t);f.frequency.linearRampToValueAtTime(top,t+.028);f.frequency.setTargetAtTime(low,t+.03,.1+d*.22)}
      dr.curve=V.warm??=Float32Array.from({length:513},(_,i)=>Math.tanh((i/256-1)*1.8)/Math.tanh(1.8));pre.gain.value=.34;
      for(const[type,det,lev,oct]of[['sawtooth',-5,.9,0],['sawtooth',6,.8,0],['square',0,.75,-12],['triangle',2,.6,-12]]){const w=ac.createOscillator(),l=ac.createGain(),f=hz(n+oct);w.type=type;w.detune.value=det;w.frequency.setValueAtTime(hz(was+oct),t);w.frequency.exponentialRampToValueAtTime(f,t+(was===n?.001:.045));l.gain.value=lev;w.connect(l).connect(pre);w.start(t);w.stop(end)}
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setTargetAtTime(v*.72,t+.01,.12);g.gain.setTargetAtTime(0,t+d*.94,.045);pre.connect(a).connect(b).connect(dr).connect(g).connect(bus);wt.gain.value=.2;g.connect(wt);wt.connect(echo);wt.connect(kit.room())},
    // the bit between the kicks
    rumble(n,t,d,L,q){note(n,t,d*.85,q===2?.24:.18,{osc:[['sine',0,1],['sawtooth',-5,.16,12],['sawtooth',5,.16,12]],cut:[420+L*160,130,.1],q:5,dec:.08,sus:.2,r:.04})},
    // a small silver box, misused
    acid(n,t,d,L,u,hot){const o=n%12===6?.75:1.1;note(n,t,d*.8,.15*(hot?1.15:.75+.08*L),{osc:[['sawtooth',0,1],['square',3,.35]],cut:[(500+L*620+u*2600+(hot?900:0))*o,170+L*60,.11],q:13,dec:.1,sus:.12,r:.05,echo:.16,room:.08})},
    slam(t,v){const o=ac.createOscillator(),g=ac.createGain(),w=ac.createWaveShaper(),f=ac.createBiquadFilter();w.curve=V.bent??=Float32Array.from({length:513},(_,i)=>Math.tanh((i/256-1)*5));f.type='lowpass';f.frequency.value=3800;o.frequency.setValueAtTime(260,t);o.frequency.exponentialRampToValueAtTime(52,t+.055);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.19);o.connect(w).connect(f).connect(g).connect(kit.master());o.start(t);o.stop(t+.2)},
    knock(t,f,v){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f*1.7,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(bus);o.start(t);o.stop(t+.18)}};
  /* one sixteenth. L is how many buzzkills are down, big is after the drop, u runs 0 to 1 through the build */
  function play(s,t,{L,big,build,since,left}){if(!bus)plug(tune);const T=tune,spb=60/T.bpm,six=spb/4,q=s%16,bar=big?(T.from+(since>>4))%8:(s>>4)%8,pos=bar*16+q,u=build?1-Math.min(1,left/32):0,l=big?4:Math.min(4,L+(build?2:0));
    const held=(P,f)=>{for(const e of P)if(e.at===pos)f(e.n,Math.min(e.d,16-q)*six);else if(q===0&&(pos-e.at+128)%128<e.d)f(e.n,Math.min(16,e.d-(pos-e.at+128)%128)*six)},hits=(P,f)=>{for(const e of P)if(e.at===pos)f(e.n,e.d*six,t+e.o*six)};
    const{master,room}=kit,hiss=(t,d,p,...r)=>kit.hiss(t,d,p*(T.hard?1.5:.8),...r),kick=(t,p=.85)=>kit.kick(t,p*.78);
    if(build){if(q%4===0||(left<=16&&q%2===0)||left<=8)hiss(t,.09,.07+.14*u,'bandpass',1500+u*1400);if(left===16||(left<16&&!play.up))hiss(t,left*six,.2,'bandpass',400,8000,master(),left*six*.93);play.up=1}
    else{play.up=0;if(q%4===0){kick(t);if(T.hard)V.slam(t,.2)}if(big&&bar%4===3&&q===14)kick(t,.55);
      if(q%4===2)hiss(t,.07+(big?.06:0),L||big?.17:.11,'highpass',7600);if(L>=1||big)hiss(t,.028,[.05,.03,.045,.07][q%4]*(big?1.5:1),'highpass',9800);
      if((L>=1||big||T.clap)&&q%8===4){for(const o of[0,.011,.023])hiss(t+o,.02,.17,'bandpass',1700);hiss(t+.03,.16,.17,'bandpass',1500,1100,room())}
      if((L>=2||big)&&T.acc[bar%2].includes(q))V.knock(t,q%2?92:118,.2);if(big&&since===0)hiss(t,2.2,.22,'highpass',5200,3000);
      if(T.hard){if(q%4){let b=T.bass[0];for(const e of T.bass)if(e.at<=pos)b=e;V.rumble(b.n[0],t,six,l,q%4)}}else held(T.bass,(n,d)=>V.bass(n[0],t,d,l,T.roll,spb))}
    held(T.pad,(n,d)=>V.pad(n,t,d,l,big));if(T.keys)hits(T.pad,(n,d,t)=>V.keys(n,t,d));
    if(T.hard)hits(T.riff,(n,d,t)=>V.acid(n[0],t,d,l,u,big));else if(T.moog)hits(T.riff,(n,d,t)=>{if(!big&&(l<2&&(s>>4)%16>=12||build))V.moog(n[0],t,d,.085+.05*u,.1+.09*l+.6*u)});else hits(T.riff,(n,d,t)=>V.pluck(n,t,d,l,u,big?.9:.95+.1*l));if(T.tick&&(L>=1||big||build))hits(T.tick,(n,d,t)=>V.tick(n[0],t,l,q%4===0?1:0,T===TUNES.tomorrow?2.4:1.2));
    // nine tenths riff: four bars in forty somebody remembers the words. The rest of the time the riff comes in huge, and gets its breath back for four bars in sixteen
    const B=(s>>4)%40,words=!big&&!build&&B>=32&&T.sung.some(e=>e.at>>6===(B>>2)%2)&&(B<36)===T.sung.some(e=>e.at<64),huge=L>=2||(s>>4)%16<12,push=T.push||1,stabs=T.vox===2?T.hook:T.riff;
    if(build&&T.rise)hits(T.vox?stabs:T.hook,(n,d,t)=>V.riff(n,t,d,(.25+.6*u)*T.rise));
    if(T.moog&&(big||huge&&!build&&!words))hits(T.hook,(n,d,t)=>V.moog(n[0],t,d,big?.17:.088+.01*l,big?1:.35+.1*l));
    else if(big){if(T.vox)hits(stabs,(n,d,t)=>V.riff(n,t,d,push));else hits(T.hook,(n,d,t)=>V.hook(n[0],t,d,T.stab,T.loud||1));if(T.lead)hits(T.lead,(n,d,t)=>V.sung(n[0],t,d,1.1))}
    else if(words)hits(T.sung,(n,d,t)=>V.sung(n[0],t,d,.8+.08*L));
    else if(huge&&!build)hits(T.vox||T===TUNES.circling?stabs:T.hook,(n,d,t)=>V.riff(n,t,d,(.62+.08*l)*push))}
  return{plug,play,get tune(){return tune},chord(s){const p=s%128,P=tune.pad;let b=P[0];for(const e of P)if(e.at<=p)b=e;return b.n}}}
