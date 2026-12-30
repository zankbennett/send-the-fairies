'use strict';
/* The first twelve venues (more.js adds the rest and sets the running order). `line` is the fixed order things are handed to you (it repeats up to `shots`, the number you get;
   counts come from simulated plays, so expect to lose a few times).
   0 Trixie 1 Dolores 2 Bex 3 Ember 4 Disco bomb 5 Subwoofer 6 Flamingo 7 Porta-potty 8 Champagne 9 Laser pineapple
   Heights are measured from the ground, or from the top of the plinth set with a.on(). */
const STAGES=[
{name:'Electric Mothway',art:'moth',song:0,tr:0,g:1,dim:'#0a042866',crowd:'#0c0422',hat:'cat',line:[0,0,1,0],
 build(a){a.sub(700,130);a.on(1130,460,50,'#3b2a6b');
  for(const x of[970,1290]){a.b('speaker',x,0,72,72);a.b('speaker',x,72,60,60);a.b('speaker',x,132,48,48)}
  for(const x of[1060,1200])a.b('truss',x,0,20,110);a.b('truss',1130,110,190,20);a.k(1,1130,0);a.k(0,1130,130);
  a.b('truss',1130,196,360,18,{lift:1});a.b('truss',1062,130,18,66);a.b('truss',1198,130,18,66);a.k(2,1080,214);a.b('disco',1180,214,54,54)}},
{name:'Campsite, 11am',art:'camp',song:3,tr:0,g:1,dim:'#eaf7ff22',crowd:'#28553a',hat:'sun',line:[0,4,0,3],
 build(a){a.b('tent',850,0,130,92);a.k(5,945,0);
  for(const x of[1010,1064,1118])a.b('crate',x,0,52,52);for(const x of[1037,1091])a.b('crate',x,52,52,52);a.k(3,1064,104);
  for(const x of[1215,1385]){a.b('wood',x,0,16,84);a.b('wood',x,84,16,70)}a.b('canopy',1300,154,226,24);a.k(0,1270,0);a.b('keg',1330,0,46,46);a.b('tent',1300,178,110,66)}},
{name:'The Dizzy Midway',art:'midway',song:4,tr:0,g:1,dim:'#04202f44',crowd:'#1d1626',hat:'cat',line:[1,0,8,0,4],
 build(a){a.wheel(1120,425,215,8,[2,0,null,3,1,null,2,null]);a.on(1120,250,40,'#7b3b2e');a.b('keg',1040,0,46,46);a.b('keg',1200,0,46,46);a.k(1,1120,0)}},
{name:'The Dust',art:'dust',song:1,tr:0,g:1,wind:true,dim:'#ffd9a322',crowd:'#4b2437',hat:'',line:[3,0,3,7],
 build(a){a.on(1130,520,44,'#b9835f');
  for(const x of[930,1330]){a.b('hay',x,0,84,50);a.b('hay',x,50,66,42)}a.k(5,930,92);a.k(2,1330,92);
  for(const x of[1020,1130,1240]){a.b('wood',x,0,24,60);a.b('wood',x,60,20,56)}a.b('wood',1070,116,119,18);a.b('wood',1190,116,119,18);a.k(3,1075,0);a.k(5,1185,0);
  for(const x of[1060,1200])a.b('wood',x,134,20,92);a.b('wood',1130,226,186,18);a.k(1,1130,134);a.b('hay',1130,244,70,44);a.b('wood',1095,288,16,56,{});a.b('wood',1165,288,16,56);a.b('wood',1130,344,104,14)}},
{name:'The Good Ship Bender',art:'ship',song:1,tr:5,g:1,wind:true,dim:'#1b0c2e33',crowd:'#24102f',hat:'',line:[5,3,0,4,0],
 build(a){a.ship(1100,440);a.k(5,935,142);a.b('hay',990,142,56,46);a.b('crate',990,188,42,42);
  for(const x of[1050,1190]){a.b('wood',x,142,20,86);a.b('wood',x,228,18,76)}a.b('wood',1120,304,196,16);a.k(1,1120,320);a.b('keg',1100,142,46,46);a.k(3,1150,142);a.b('hay',1250,142,56,46);a.k(2,1250,188)}},
{name:'Once Upon a Bass',art:'book',song:2,tr:0,g:.75,dim:'#10204a55',crowd:'#0a2230',hat:'',line:[2,1,0,6,0],
 build(a){a.shroom(690,130);a.float(910,310,150);a.k(1,910,330);a.on(1150,330,36,'#2c6b58');
  for(const x of[1040,1150,1260]){a.b('book',x,0,38,70);a.b('book',x,70,34,56)}a.b('book',1086,126,126,24);a.b('book',1213,126,126,24);a.k(3,1095,0);a.k(0,1205,0);
  a.b('book',1120,150,110,30);a.b('book',1120,180,92,28);a.b('book',1120,208,74,26);a.k(2,1120,234);a.float(1370,300,140);a.k(0,1370,320)}},
{name:'Hotel Regret, Poolside',art:'pool',song:3,tr:4,g:1,dim:'#ffffff14',crowd:'#a33b63',hat:'sun',line:[6,0,8,4,1],
 build(a){a.water(800,1240,104);a.raft(890,140);a.k(4,890,118);a.raft(1035,120);a.b('crate',1035,118,46,46);a.raft(1170,130);a.k(1,1170,118);
  for(const x of[1320,1400])for(const[y,h]of[[0,90],[90,80],[170,70]])a.b('wood',x,y,18,h);a.b('wood',1360,240,140,18);a.k(4,1360,258);a.b('canopy',1360,0,54,40);a.b('fridge',1360,40,46,76);a.k(2,1470,0)}},
{name:'Basement, No Phones',art:'warehouse',song:5,tr:0,g:1,dim:'#12080f55',crowd:'#0d070c',hat:'cat',line:[1,5,2,0],
 build(a){for(const x of[960,1090,1220])a.b('concrete',x,0,126,58);a.k(0,935,58);a.k(2,1250,58);
  for(const x of[1030,1070,1110,1150])a.b('glass',x,58,34,36);for(const x of[1050,1090,1130])a.b('glass',x,94,34,36);for(const x of[1070,1110])a.b('glass',x,130,34,36);a.b('glass',1090,166,34,36);
  a.hang('speaker',935,110,190,84,84);a.hang('disco',1090,110,150,92,92);a.hang('speaker',1250,110,210,84,84);a.k(3,1360,0)}},
{name:'Rooftop, Last Call',art:'roof',song:4,tr:3,g:1,dim:'#1d0d2c33',crowd:'#1c1026',hat:'',line:[0,7,5,4,8],
 build(a){a.hang('wreck',880,60,430,92,92);
  for(let f=0;f<4;f++){const y=f*98,w=f<3?[1030,1150,1270]:[1060,1240];for(const x of w)a.b('truss',x,y,18,82);a.b('truss',1150,y+82,f<3?280:220,16)}
  a.k(1,1090,0);a.b('keg',1210,0,46,46);a.k(0,1210,98);a.b('fridge',1090,98,44,76);a.k(3,1090,196);a.k(2,1150,392);a.b('crate',1210,196,44,44)}},
{name:'Frostbite Disco',art:'ice',song:2,tr:-3,g:1,dim:'#06223a33',crowd:'#183a56',hat:'beanie',line:[1,3,0,1,2],
 build(a){a.on(1090,440,40,'#cfeaf5');for(const x of[920,1030,1150,1260]){a.b('ice',x,0,44,44);a.b('ice',x,44,38,40)}
  a.b('ice',975,84,150,20);a.b('ice',1205,84,150,20);a.k(7,975,0);a.b('keg',1090,0,46,46);a.k(3,1205,0);
  a.b('ice',1010,104,38,56);a.b('ice',1170,104,38,56);a.b('ice',1090,160,206,20);a.k(7,1090,180);a.b('tent',1205,104,0,0,{skip:1});
  a.lift(900,400,120,80);a.k(7,900,420);a.lift(1330,300,120,70);a.k(1,1330,320)}},
{name:'Moon Afterparty',art:'moon',song:5,tr:7,g:.45,dim:'#0a052033',crowd:'#241a4a',hat:'alien',line:[6,9,0,8,4],
 build(a){a.ufo(880,300,160,45);a.k(6,880,318);a.ufo(1330,400,170,35);a.k(6,1330,418);a.on(1110,320,34,'#8f84bd');
  for(const x of[1010,1210])a.b('concrete',x,0,56,56);a.b('truss',1010,56,20,90);a.b('truss',1210,56,20,90);a.k(6,1070,0);a.b('disco',1140,0,64,64);
  a.b('truss',1110,146,250,18);a.b('potty',1110,164,62,100);a.k(0,1110,264);a.b('glass',1030,164,30,60);a.b('glass',1190,164,30,60)}},
{name:'The 7am Queue',art:'queue',song:0,tr:-4,g:1,dim:'#ffffff10',crowd:'#46362f',hat:'beanie',line:[7,0,9,3,4,6],
 build(a){for(let i=0;i<4;i++)a.b('potty',800+i*76,0,60,108);a.k(0,838,108);a.b('roll',952,108,54,54);a.b('roll',1028,108,54,54);a.k(2,1095,0);
  a.ramp(1310,150,380,-.2);a.gate(1148,146,12,74);for(let i=0;i<4;i++)a.rampItem('keg',i,44);a.k(1,1270,0);a.k(3,1390,0);a.b('crate',1330,0,48,48)}}
];
