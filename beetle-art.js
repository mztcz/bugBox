// 27 beetle species in 6 colours and the 6 arena grounds of the sister game Beetle Box (unused shapes, battle and text left out, whitespace reduced). Test page tools/Tool-beetles.html
const beetleArt=(()=>{const BB={}
const SHAPES={jaw:{no:50,name:"Clampjaw",morph:[1,[.76,1.29],[.55,1.33],[.38,1.73],[.34,1.26],[0,10],30],
colours:[[14,62,32,30,"plain"],[350,58,31,12,"bands"],[6,70,24,24,"ridge"],[340,64,26,0,"spikes"],[2,76,22,40,"bands"],[352,82,20,20,"spikes"]]},dome:{no:51,name:"Domeback",
morph:[1,[.82,1.22],[.62,1.5],[.42,1.9],[.68,2.55],[0,10],38],
colours:[[204,48,30,190,"ridge"],[88,20,34,60,"pits"],[214,16,30,220,"plain"],[150,34,22,170,"ridge"],[222,48,24,190,"spikes"],[34,16,28,34,"ridge"]]},dash:{no:52,name:"Dashleg",
morph:[1,[.74,1.41],[.4,.98],[.4,1.82],[.53,2],[0,10],38],
colours:[[108,44,34,60,"spots"],[134,55,31,90,"stripes"],[38,62,46,20,"stripes"],[56,70,42,20,"bands"],[168,64,30,130,"metal"],[190,82,30,240,"metal"]]},giant:{no:53,name:"Barrelback",
morph:[1,[.82,1.22],[.65,1.57],[.39,1.76],[.6,2.25],[0,10],38],
colours:[[30,34,27,18,"pits"],[24,50,24,40,"ridge"],[18,58,29,34,"bands"],[20,14,28,30,"pits"],[14,38,20,30,"spikes"],[42,30,24,42,"plain"]]},feel:{no:54,name:"Mistfeeler",
morph:[1,[.76,1.29],[.48,1.17],[.36,1.65],[.57,2.15],[0,10],38],
colours:[[44,52,40,26,"stripes"],[262,28,34,290,"spots"],[180,40,32,210,"spots"],[236,46,24,200,"spots"],[300,44,30,260,"stripes"],[274,60,28,180,"metal"]]},rare:{no:55,name:"Hornbaron",
morph:[1,[.76,1.29],[.56,1.34],[.4,1.82],[.5,1.45],[0,10],30],
colours:[[22,82,42,46,"metal"],[42,46,66,30,"spots"],[284,62,34,320,"metal"],[36,88,46,16,"metal"],[146,86,30,90,"metal"],[44,94,44,8,"metal"]]},n2:{no:2,name:"Skyfeeler",
morph:[1,[.67,1.4],[.52,.84],[.52,1.16],[.71,2.75],[0,10],30],colours:[.4,.4,.4,1,.4,.4]},n4:{no:4,name:"Shieldrim",morph:[1.23,[.81,1.13],[1,1.78],[.4,1.4],[1.25,4],[0,15],50],
colours:[.4,1,.45,.9,.5,1]},n5:{no:5,name:"Tailrunner",morph:[1,[.86,1.28],[.6,1.46],[.59,2.44],[.41,2.12],[0,8],28],colours:[.4,.4,.4,.9,.6,.3]},n6:{no:6,name:"Fiddleback",
morph:[1,[.74,1.13],[.65,1.44],[.53,1.59],[.87,2.7],[0,13],37],colours:[.4,.4,.4,1,.9,1]},n7:{no:7,name:"Nightchain",morph:[1,[.8,1.62],[.56,1.05],[.46,2.21],[.87,2.66],[0,6],39],
colours:[.4,.95,.5,.5,1,.4]},n8:{no:8,name:"Sicklefang",morph:[1,[.94,1.49],[.42,1.23],[.8,1.83],[.53,1.64],[0,7],10],colours:[.4,.8,.4,.9,.7,.6]},n11:{no:11,name:"Longneck",
morph:[1,[.76,1.24],[.57,1.3],[.6,3.02],[1.57,3.4],[0,18],49],colours:[.4,.4,1,1,.9,.7]},n14:{no:14,name:"Gravedigger",morph:[1,[.79,1.36],[.59,1.64],[.61,2.61],[.78,2.8],[0,11],45],
colours:[.4,.35,1,.7,.8,1]},n15:{no:15,name:"Kickleg",morph:[1,[.7,1.38],[.69,1.28],[.44,2.38],[.99,3.26],[0,0],50],colours:[.4,1,1,1,1,1]},n16:{no:16,name:"Longreach",
morph:[1,[.73,1.22],[.38,1.16],[.2,1.33],[1.01,3.32],[0,10],33],colours:[.4,.4,.4,.4,.4,.4]},n17:{no:17,name:"Frostknob",morph:[1,[.8,1.26],[.52,1.17],[.49,1.82],[1.1,3.36],[0,0],50],
colours:[.4,.35,.6,.7,1,.4]},n21:{no:21,name:"Greenshears",morph:[1,[.76,1.29],[.48,1.17],[.43,1.94],[.31,1.16],[0,10],20],colours:[.4,1,1,1,.8,1]},n27:{no:27,name:"Sawjaw",
morph:[1,[.76,1.29],[.53,1.29],[.32,1.45],[.35,1.32],[0,10],20],colours:[.4,.4,.95,.8,1,1]},n34:{no:34,name:"Tuftfeeler",morph:[1,[.76,1.29],[.55,1.33],[.26,1.18],[.89,2.87],[0,10],38],
colours:[.4,1,.3,.5,.5,.3]},n37:{no:37,name:"Threadwaist",morph:[1,[.74,1.41],[.5,1.21],[.45,2.04],[.94,3.53],[0,10],38],colours:[.4,.4,.4,.4,1,.4]},n38:{no:38,name:"Blockback",
morph:[1,[.82,1.22],[.66,1.61],[.76,3.46],[.63,2.38],[0,10],38],colours:[.4,1,.95,1,1,.2]},n40:{no:40,name:"Needleback",morph:[1,[.74,1.41],[.73,1.78],[.63,2.84],[1.41,3.26],[0,10],45],
colours:[.4,.7,.4,1,.3,.7]},n43:{no:43,name:"Splitbody",morph:[1,[.74,1.41],[.59,1.42],[.57,2.59],[.62,2.32],[0,10],38],colours:[.4,.9,1,.8,.6,1]},n45:{no:45,name:"Bigfront",
morph:[1,[.76,1.29],[.67,1.35],[.71,3.23],[.88,3.31],[0,10],38],colours:[.4,1,.5,1,1,.25]},n46:{no:46,name:"Snouthorn",morph:[1,[.74,1.41],[.59,1.44],[.43,1.96],[2.3,4],[0,10],38],
colours:[.4,.4,.65,.5,.9,.9]},n47:{no:47,name:"Flatplank",morph:[1,[.76,1.29],[.69,1.67],[.47,2.12],[.79,2.92],[0,10],38],colours:[.4,.3,.8,.5,.6,.9]}}
const VARIANTS={2:[{p:[[215,10,16,210,12,86],[215,12,13,205,14,82]],e:[["bands","#f1ede2",[[.1,.13],[.4,.15],[.72,.12]],2.5,3],["pits",400,.45]],
r:[["tint",["#f1ede2","#f1ede2"],.95],["spots","#15100d",[[0,.45,7,8]]],["pits",90]]},{p:[[4,74,36,0],[230,14,13,4,70,40]],e:[["spots","#15100d",[[0,.6,13,25]]],["hair","#ff8a6a",700,2,.3]],
r:[["tint",["#15100d","#15100d"],.92],["spots","#c5261a",[[.72,.5,4,6]]]]},{p:[[150,72,30,30],[165,56,20,150,50,50]],m:1,
e:[["irid",["#1a9a80","rgba(0,0,0,0)","#e08a3a","#c8602a","rgba(0,0,0,0)","#2060a0"],.6],["rid",2,1.4],["pits",420,.5]],r:[["tint",["#e08a3a","rgba(0,0,0,0)"],.5],["pits",90]]},{
p:[[230,12,13,46,90,56],[230,12,13,36,80,50]],leg:[28,76,40,230,12,16],
e:[["spots","#f0c22e",[[.55,.05,5,2.6]]],["chev","#f0c22e",[[.2,.12],[.5,-.06],[.72,-.03]],5],["tip","#f0c22e",.95,1,2],["pits",300,.5]],r:[["bands","#f0c22e",[[.02,.12],[.86,.1]],.8,2],["pits",80]]
},{p:[[230,12,14,64,60,60],[225,14,16,70,40,66]],e:[["sut","#c4cc4a",7],["bands","#c4cc4a",[[.14,.045],[.3,.045],[.46,.045],[.62,.045],[.78,.045]],1,3],["vit","#c4cc4a",[.95],3],["pits",300,.5]],
r:[["vit","#c4cc4a",[.75],5],["pits",80]]}],4:[{p:[[42,92,46,30],[48,70,60,40],[30,50,26,30]],m:1,
e:[["irid",["#7a4a08","#ffe58a","#c98a14","#fff6cf","#d99a1c","#7a4a08"],.65],["spots","#2a1606",[[.45,.22,3],[.62,.5,3],[.35,.74,3]]]]},{p:[[96,48,36,60],[84,52,48,60],[88,34,28,60]],m:.45,
e:[["rows",7,.9],["sut","#5a2c12",24],["mar","#6d3a18",10,.8,.7]]},{p:[[20,84,52,20],[44,66,68,20],[30,60,34,20]],m:.9,
e:[["spots","#15100d",[[.3,.12,3.4],[.75,.18,3.6],[.28,.36,4],[.72,.44,4],[.3,.6,3.6],[.68,.7,3.4],[.28,.84,2.8]]]]},{p:[[30,42,48,20],[36,44,54,30],[26,36,26,30]],m:.5,
e:[["rid",5,1.4],["blot","#2a1a10",26,1,2.6],["fleck","#2a1a10",120,.8,.7]]},{p:[[224,56,20,280],[258,40,26,280],[230,24,14,280]],m:1,
e:[["tint",["#2a80b0","rgba(0,0,0,0)","#5a2a90"],.5],["knob","#101830",5,2,8]]}],5:[{p:[[225,16,13,48],[46,74,42,48],[220,14,18,210,10,60]],m:.4,
e:[["bands","#aeb0b4",[[.42,.3]],2,3],["hair","#e6e6e6",260,3,.4]],r:[["hair","#ffe27a",420,4,.8]],s:[["hair","#ffe27a",90,4,.7]]},{p:[[230,14,13,40],[228,12,16,40],[14,72,38,24,80,46]],
leg:[18,66,36,30],e:[["pits",260],["tint",["rgba(0,0,0,0)","#e06a2a"],.4]],r:[["pits",90]],s:[["spots","#dba62e",[[.72,.4,4.4,3.2]]],["pits",60]]},{
p:[[218,52,20,200],[216,58,24,200],[212,66,28,190,70,46]],leg:[225,24,14,200],m:.9,e:[["tint",["#2a90b0","rgba(0,0,0,0)"],.5],["pits",260]],s:[["tint",["rgba(0,0,0,0)","#2a60b0"],.4],["pits",60]]},{
p:[[230,10,13,210],[230,10,14,210],[230,10,14,210,10,60]],m:.6,e:[["bands","#a8acb0",[[.45,.3]],3,4],["hair","#e8ecf0",300,3.4,.5]],s:[["hair","#dfe4e8",110,4,.7]]},{
p:[[34,40,24,40],[32,46,30,40],[34,44,28,40,60,46]],m:.3,e:[["blot","#1a120a",14,2,4],["fleck","#e0b050",160,1,.8]],r:[["blot","#1a120a",6,2,3.6],["fleck","#e0b050",90,1,.8]],
s:[["blot","#120c08",6,2,3.4],["fleck","#e0b050",50,1,.8]]}],6:[{p:[[218,62,27,270],[222,34,13,270]],e:[["rid",6,2],["rim","#7a3fc0",8,.75],["pits",240]]},{p:[[42,52,62,30],[36,44,38,30]],
e:[["bands","#1d150d",[[.24,.1],[.5,.13]],5,5],["blot","#1d150d",10,1.5,3.5],["rid",4,1]]},{p:[[84,72,32,50],[96,56,20,50]],leg:[20,64,34,30],m:1,
e:[["vit","#2c5a14",[.25,.5,.75],4],["tint",["#e0b030","rgba(0,0,0,0)","#30a060"],.4],["pits",200]]},{p:[[24,66,34,30],[20,52,20,30]],m:.9,
e:[["dash","#2a1008",[.2,.45,.7],9,4],["vit","#ffb070",[.33,.58],1.2],["pits",160]]},{p:[[348,70,30,140],[340,48,18,140]],m:1,e:[["rid",6,1.6],["rim","#2f9a4a",8,.85],["pits",200]],
r:[["tint",["#2f9a4a","rgba(0,0,0,0)"],.55],["pits",90]]}],7:[{p:[[132,74,30,60,85,50],[20,60,22,60]],leg:[16,62,28,30],m:.95,
e:[["tint",["#e0a020","rgba(0,0,0,0)","rgba(0,0,0,0)","#d8c030"],.4],["vit","#0d1410",[.3,.62],2.8],["sut","#0d1410",3],["rows",7,.6]],r:[["tint",["#e06a1c","#8a2a10"],.7],["pits",80]]},{
p:[[25,10,13,40,10,84],[25,10,12,40]],m:.5,e:[["spots","#f1ede2",[[.52,.2,5.6,6.5],[.55,.48,5.6,6.5]]],["rid",3,1.2]],r:[["spots","#f1ede2",[[.6,.5,4.2,7]]]]},{p:[[230,10,13,220],[222,50,18,220]],
m:.5,e:[["rid",5,1.4],["pits",420,.7]],r:[["tint",["#2a50c8","#3a2a98"],.85],["pits",80]]},{p:[[14,78,34,130],[6,60,22,130]],leg:[230,14,14,20],m:1,
e:[["knob","#1c0c08",4,2.4,9],["rim","#3a9a3a",5,.85]],r:[["tint",["#e07a2a","rgba(0,0,0,0)"],.5],["pits",80]]},{p:[[20,84,46,20],[230,12,13,20]],
e:[["bands","#15100d",[[.4,.14]],2,2],["sut","#15100d",9],["tip","#15100d",.76,2,2],["base","#15100d",.06,1,2],["rows",7,.8]],r:[["tint",["#141218","#141218"],.93],["pits",120]]}],8:[{
p:[[196,80,27,50,80,78],[205,62,24,24,80,50]],leg:[200,62,26,180],m:.8,
e:[["tint",["#1fa060","rgba(0,0,0,0)","#2a4ac0"],.45],["sut","#d0702a",4],["spots","#efe1b8",[[.66,.13,3.6],[.55,.34,5.4,5],[.56,.6,5.6,5],[.5,.84,3.8]]],["pits",240]],
r:[["tint",["#d06a2a","#c8782a","#a8481a"],.85],["pits",80]]},{p:[[26,42,28,44],[24,40,24,130,50,40]],leg:[22,52,30,30],
e:[["moon","#efe1b8",[[.8,.16,7],[.8,.86,7]],3.6],["bands","#efe1b8",[[.47,.08]],3.5,2],["sut","#5a3a1c",5],["pits",420]],r:[["tint",["#2f9a70","rgba(0,0,0,0)","#c0602a"],.4],["pits",80]]},{
p:[[230,10,13,210],[230,10,13,210]],leg:[230,10,14,30],m:.9,e:[["knob","#34343c",5,1.5,12],["rim","#3a3a44",3]],r:[["tint",["#141318","#141318"],.93],["pits",120]]},{p:[[8,60,30,40],[12,56,26,40]],
leg:[20,50,28,30],m:.7,e:[["rim","#efe1b8",9],["spots","#efe1b8",[[.72,.24,5,3.4],[.62,.5,7,3.4],[.62,.78,5,3.4]]],["pits",380]],r:[["tint",["#2f8a70","rgba(0,0,0,0)"],.4],["pits",80]]},{
p:[[186,32,26,150],[186,30,22,30]],leg:[190,24,20,34],m:.6,e:[["spots","#d8cdb0",[[.55,.36,3],[.55,.64,3]]],["pits",320]],r:[["tint",["#5e4430","#4a3626"],.7],["pits",80]]}],11:[{
p:[[38,86,48,20],[28,66,26,30]],e:[["spots","#15100d",[[.35,.12,3.4],[.75,.22,3.6],[.3,.38,4],[.72,.48,4],[.32,.64,3.8],[.64,.76,3]]],["rows",6,.6]],r:[["spots","#15100d",[[.45,.7,3]]]]},{
p:[[154,76,28,50],[168,66,20,50]],m:1,e:[["tint",["#2a6ad0","rgba(0,0,0,0)","#d0b030"],.5],["rows",7,1]],r:[["tint",["#2a6ad0","rgba(0,0,0,0)","#30c080"],.4],["pits",90]]},{
p:[[6,82,40,20],[230,14,14,20]],m:1,e:[["rows",7,1.1],["tint",["rgba(0,0,0,0)","#5a0a04"],.4]],r:[["tint",["#c8301a","#a8200e"],.95],["pits",90]]},{p:[[48,84,52,20],[40,66,36,30]],m:.9,
e:[["vit","#15100d",[.34,.82],5],["sut","#15100d",4],["rows",7,.6]],r:[["sut","#15100d",6],["pits",80]]},{p:[[236,30,32,280],[232,24,16,280]],m:.7,e:[["rows",7,1.1]],
r:[["tint",["#7c4c34","#5e3826"],.9],["pits",90]]}],14:[{p:[[230,12,14,24,86,50],[22,80,44,30]],m:.35,e:[["rid",3,3],["pits",420]],
r:[["tint",["#e0862a","#b8481a"],.95],["blot","#7a2c10",5,2,4,.6],["hair","#ffcf70",200,2.6,.5]]},{p:[[225,14,13,24,90,50],[24,88,46,30]],m:1,
e:[["rim","#e8791c",9],["spots","#e8791c",[[0,.16,5,4]]],["pits",280]],r:[["rim","#e8791c",4],["pits",130]]},{p:[[230,12,13,40,70,56],[22,88,46,30]],m:.7,
e:[["bands","#e8791c",[[.12,.17],[.6,.15]],2.6,3],["pits",220]],r:[["tint",["#c89a30","#a87a20"],.85],["hair","#ffe48a",420,3.6,.7]]},{p:[[225,10,13,8,80,50],[230,12,16,8]],m:.8,
e:[["rid",3,2.6],["spots","#d2321a",[[.2,.72,4,5],[.52,.74,4.4,5],[.82,.7,3.6,5]]],["pits",200]],r:[["pits",150]]},{p:[[230,12,13,24,90,52],[24,90,48,30]],m:1,
e:[["spots","#e8791c",[[.62,.24,9,8,.2],[.58,.7,9,6.5,-.2]]],["pits",200]],r:[["spots","#e8791c",[[0,.5,17,14]]],["pits",120]]}],15:[{p:[[146,78,30,20,90,50],[158,66,22,30]],m:1,
e:[["sut","#ffb03a",34,.02,.9],["sut","#c42a1a",24,.02,.84],["pits",220]],r:[["tint",["#20a0a0","rgba(0,0,0,0)"],.5],["pits",60]]},{p:[[12,78,36,130],[350,56,24,130]],m:1,
e:[["irid",["#1fae50","#1f9a50","rgba(0,0,0,0)","#ffc070","rgba(0,0,0,0)","#2a50c0","#2a50c0"],.85],["pits",260]],
r:[["irid",["#1f9a50","rgba(0,0,0,0)","#ffc070","rgba(0,0,0,0)","#2a50c0"],.6],["pits",60]]},{p:[[222,82,34,180],[226,66,24,180]],m:1,
e:[["sut","#28b8c0",30,.02,.9],["tint",["rgba(0,0,0,0)","#3a1a90"],.4],["pits",220]],r:[["tint",["#28b8c0","rgba(0,0,0,0)"],.5],["pits",60]]},{p:[[68,74,36,300],[80,56,24,300]],m:1,
e:[["vit","#6a1f7a",[.42],9],["vit","#c0402a",[.6],2.4],["rows",7,.9]],r:[["pits",60],["sut","#6a1f7a",7]]},{p:[[250,22,13,300],[250,22,12,300]],m:1,
e:[["rim","#2f9a80",15,.7],["rim","#a02a90",7,.85],["pits",220]],r:[["rim","#a02a90",5,.85],["pits",60]]}],16:[{p:[[34,14,40,14,78,50],[30,14,24,14,70,48]],leg:[30,14,26,30,20,60],
e:[["fleck","#cfc4ae",420,.8,.5],["spots","#d2401c",[[.4,.14,3.4],[.55,.32,5.4,4.6],[.5,.54,5,4.4],[.42,.74,4,3.6],[.3,.88,2.4]],"#241a12"],["base","rgba(20,14,10,.75)",.07,2,4]],
r:[["fleck","#cfc4ae",120,.8,.5],["spots","#d2401c",[[.35,.5,3,7]]]]},{p:[[150,14,13,110,66,50],[150,16,12,110,62,48]],leg:[140,22,18,100,60,56],
e:[["bands","#8fd048",[[.07,.07],[.25,.08],[.45,.09],[.65,.07]],4,4],["spots","#d8ecb0",[[.5,.85,4],[.8,.38,3]]],["pits",420]],r:[["vit","#8fd048",[.25,.75],4],["pits",90]]},{
p:[[210,8,36,40],[210,8,20,40,10,84]],leg:[210,8,24,30,10,74],m:.4,e:[["fleck","#d8dcdc",420,.7,.5],["spots","#f1ede2",[[.4,.12,3,4.4],[.42,.34,4,6],[.72,.48,3.4,5],[.4,.6,3.6,5.6],[.4,.84,2.8,4]]]],
r:[["vit","#f1ede2",[.35],5],["fleck","#d8dcdc",90,.7,.5]]},{p:[[230,12,13,26,90,54],[230,12,13,26,90,54]],leg:[230,12,14,26,90,54],m:.4,
e:[["bands","#e8791c",[[.1,.15],[.46,.17]],4,3],["spots","#e8791c",[[.45,.84,6,4.4]]],["pits",300]],r:[["vit","#e8791c",[.55],7],["pits",80]]},{p:[[24,34,30,40],[22,30,18,36,24,66]],
leg:[24,30,22,36,24,66],m:.4,e:[["mar","#c8b898",46,1.1,.8],["blot","#17100b",18,2,4.4],["pits",260]],r:[["mar","#c8b898",14,1,.7],["pits",90]]}],17:[{p:[[208,32,60,210],[212,22,30,210]],m:.35,
e:[["fleck","#dcebf5",500,.8,.4],["knob","#39495a",4,2.3,8]],r:[["fleck","#dcebf5",200,.8,.4],["pits",90]]},{p:[[46,16,80,30],[230,10,13,30]],m:.6,
e:[["vit","#a89f90",[.25,.5,.75],1.8],["pits",160,.5],["sut","#6a6258",3]],r:[["tint",["#14141a","#14141a"],.92],["pits",120]]},{p:[[278,20,29,40],[262,18,15,40]],m:.7,
e:[["vit","#6d5a40",[.25,.5,.75],2],["rows",7,.7]],r:[["pits",120]]},{p:[[230,12,12,26],[230,12,13,26]],m:1,
e:[["bands","#e8791c",[[.06,.15],[.48,.14]],3.4,4],["tip","#e8791c",.92,1.5,3],["rows",7,.6]],r:[["pits",120]]},{p:[[34,58,46,40],[230,12,14,40]],m:.4,e:[["hair","#ffe6a8",1e3,3.4,.5],["pits",220]],
r:[["tint",["#17151a","#17151a"],.92],["hair","#c0b090",140,3,.4]]}],21:[{p:[[38,66,38,50],[34,58,32,50]],m:1,
e:[["irid",["#5a3408","#ffdf8a","#a8701a","#fff0c0","#8a5410","#4a2a06"],.55],["pits",220]],r:[["irid",["#5a3408","#ffdf8a","#a8701a","#fff0c0","#5a3408"],.55],["pits",110]]},{
p:[[40,72,62,30],[225,12,12,30]],m:1,e:[["sut","#110e0e",38,-.1,1],["rim","#110e0e",2.5],["pits",120]],r:[["tint",["#121216","#121216"],.85],["pits",110]]},{p:[[216,76,32,280],[222,66,26,180]],m:1,
e:[["irid",["#6a2ab0","rgba(0,0,0,0)","#50d0d0","rgba(0,0,0,0)","#2a9a70"],.6],["pits",220]],r:[["irid",["#6a2ab0","rgba(0,0,0,0)","#50d0d0","rgba(0,0,0,0)","#6a2ab0"],.55],["pits",110]]},{
p:[[10,52,22,20],[4,50,19,20]],m:.8,e:[["tint",["rgba(0,0,0,0)","#1c0806"],.4],["pits",260]],r:[["tint",["#17120f","#17120f"],.9],["pits",140]]},{p:[[36,78,48,20],[30,70,38,20]],m:1,
e:[["rim","#5a2a0c",6],["sut","#5a2a0c",4],["pits",140]],r:[["spots","#15100d",[[.45,.5,4.4,5]]],["pits",80]]}],27:[{p:[[16,62,27,44,80,56],[14,52,17,44,80,56]],
e:[["vit","#c98a34",[.3,.62],2.4],["hair","#ffcf70",800,2.6,.5],["rim","#3a1a0c",4]],r:[["spots","#f0c22e",[[.45,.35,4,4.4],[.55,.68,3,3.4]]],["pits",120]]},{p:[[150,64,26,300],[176,52,17,300,50,40]],
m:.95,e:[["irid",["#8a2ac0","#7a2ab0","rgba(0,0,0,0)","#d0d050","rgba(0,0,0,0)","#7a2ab0","#7a2ab0"],.8],["worm","rgba(8,30,20,.7)",26,1.6],["pits",300]],
r:[["irid",["#7a2ab0","rgba(0,0,0,0)","#50d0a0","rgba(0,0,0,0)","#7a2ab0"],.6],["pits",140]]},{p:[[14,30,16,20],[14,26,12,16,40,24]],m:.8,e:[["rid",4,2],["rim","#7a3214",6],["worm","#2c1a12",26,1.2]],
r:[["pits",200]]},{p:[[318,56,27,30],[300,44,17,330,60,44]],m:1,e:[["irid",["#4a1a80","rgba(0,0,0,0)","#ff9a5a","rgba(0,0,0,0)","#3a2aa0"],.65],["pits",320]],
r:[["irid",["#4a1a80","rgba(0,0,0,0)","#ff9a5a","rgba(0,0,0,0)","#4a1a80"],.55],["pits",140]]},{p:[[78,70,34,10],[96,52,20,40,80,50]],m:1,
e:[["sut","#b8381c",13],["tint",["#30a070","rgba(0,0,0,0)","#e0c030"],.45],["pits",320]],r:[["tint",["#b8481c","rgba(0,0,0,0)"],.6],["pits",140]]}],34:[{p:[[230,14,13,210],[228,16,12,205,26,82]],m:1,
e:[["spots","#f0f2f0",[[.35,.1,3],[.72,.16,3.6,3],[.3,.28,3.8,3.2],[.7,.36,4,3.4],[.34,.48,3.4],[.72,.56,3.6],[.32,.68,3.6,3],[.66,.76,3],[.35,.87,2.6]]]],r:[["pits",60]]},{
p:[[118,32,46,60],[122,36,44,60,40,74]],leg:[130,18,24,60],m:.3,
e:[["spots","#10130f",[[.62,.12,2.8],[.62,.28,3],[.62,.44,3],[.62,.6,2.8],[.6,.76,2.4],[.2,.2,1.8],[.2,.5,1.8]]],["hair","#e0f0c0",600,2,.4]],
r:[["spots","#10130f",[[.3,.4,2.4],[.7,.5,2.4]]],["hair","#e0f0c0",160,2,.4]]},{p:[[28,84,46,20],[230,12,14,28,84,50]],m:.5,
e:[["tint",["#e08226","#d06a18"],.95],["net","#17100e",3,8,3.4,.95],["hair","#ffd890",400,2.2,.4]],
r:[["tint",["#e08226","#d06a18"],.95],["bands","#17100e",[[.4,.2]],1,2],["hair","#ffd890",100,2.2,.4]]},{p:[[174,48,58,200],[228,16,14,176,50,66]],m:.5,
e:[["tint",["#8ad8cc","#6ac0b4"],.95],["spots","#12161a",[[.55,.18,10,9],[.5,.52,11,7],[.45,.82,7,6]]],["hair","#e8ffff",400,2,.35]],
r:[["tint",["#8ad8cc","#7accc0"],.9],["spots","#12161a",[[.45,.5,5,6]]]]},{p:[[34,18,36,28],[30,20,20,34,30,60]],leg:[30,18,24,34,30,60],m:.3,
e:[["tint",["#6e604a","#5c4e3a"],.9],["mar","#a8946c",40,1,.6],["fleck","#d8c8a0",260,.8,.6],["spots","#120e0c",[[.5,.28,6,5],[.48,.66,5.4,4.6]],"#e08a2a"]],
r:[["spots","#120e0c",[[.4,.35,3],[.45,.72,3]],"#e08a2a"]]}],37:[{p:[[230,14,14,20],[230,12,13,40]],leg:[230,14,15,20],
e:[["base","#c03a1c",.32,2,3],["bands","#f1ede2",[[.45,.1]],2,3],["hair","#fff",160,4,.3]]},{p:[[20,34,17,30],[230,14,13,30]],
e:[["spots","#e8791c",[[.55,.3,9,7,.3],[.52,.68,9,7,-.3]]],["hair","#e0c090",220,4,.4]]},{p:[[26,72,40,34],[30,74,42,30]],e:[["tip","#17110f",.4,2,3],["hair","#ffe0a0",200,4,.45]]},{
p:[[22,82,44,30],[196,66,26,180]],leg:[26,70,38,30],m:1,e:[["tint",["#2ab090","rgba(0,0,0,0)","#2a3ab0"],.5],["pits",220]]},{p:[[230,12,15,30],[230,10,15,30]],
e:[["base","#8a3018",.2,1.5,2],["chev","#f1ede2",[[.3,.12],[.48,.12]],4],["tip","#b8b4ac",.8,2,3],["hair","#fff",140,3.4,.35]]}],38:[{p:[[214,66,26,180]],m:1,
e:[["tint",["#2aa0b0","rgba(0,0,0,0)","#4a2ab0"],.5],["vit","#0a1020",[.35,.55,.75,.92],1.8],["pits",160]],r:[["tint",["rgba(0,0,0,0)","#2aa0b0"],.5],["pits",80]]},{p:[[24,18,13,40,80,50]],
leg:[26,50,28,30],m:.95,e:[["spots","#a8321a",[[.68,.2,13,10,.4]]],["tip","#d8a03a",.82,3,4],["pits",160]],r:[["vit","#b8822a",[.96],5]]},{p:[[230,12,14,8,80,44]],m:1,
e:[["spots","#b82a18",[[.26,.5,17,20]]],["vit","#0c0a0c",[.4,.62,.84],1.6],["pits",100]]},{p:[[74,38,24,40]],m:1,
e:[["irid",["#5a4a18","#d8c878","rgba(0,0,0,0)","#e8d890","#4a5a28"],.5],["vit","#14180a",[.4,.64,.88],1.6],["pits",300]],
r:[["irid",["#5a4a18","#d8c878","rgba(0,0,0,0)","#e8d890","#4a5a28"],.5],["pits",80]]},{p:[[18,26,17,30]],leg:[18,40,24,30],m:.2,e:[["vit","#6a4a34",[.16,.36,.56,.76,.94],3.4],["rows",9,1.2]],
r:[["vit","#6a4a34",[.15,.42,.7],3],["pits",160,.9]]}],40:[{p:[[210,40,30,200],[216,28,15,200]],leg:[14,42,29,30],m:.7,e:[["rows",3,.6]],r:[["tint",["#8a4632","#6c3224"],.92],["pits",40]]},{
p:[[20,34,17,70],[18,32,13,70]],e:[["spots","#a8c04a",[[.45,.08,2.6,5],[.45,.36,2.6,5],[.45,.64,2.6,5]]],["spots","#c0401c",[[.5,.22,2.4,4.4],[.5,.5,2.4,4.4],[.5,.78,2.4,4]]]],
r:[["vit","#a8c04a",[.6],1.6,.2,.9]]},{p:[[230,12,13,14],[230,12,12,14]],m:1,e:[["vit","#d8481c",[.5],3.4,.03,.93],["pits",120]],r:[["pits",50]]},{p:[[72,44,42,60],[66,26,24,60]],m:.3,
e:[["fleck","#e4e890",500,.9,.6],["rid",2,1]],r:[["fleck","#e4e890",140,.9,.6]]},{p:[[142,30,28,50],[150,24,15,50]],leg:[150,16,17,34],m:.7,e:[["rows",3,.7]],
r:[["tint",["#7a5636","#5c3e26"],.9],["pits",40]]}],43:[{p:[[230,14,13,240],[230,14,12,240],[230,14,18,240],[230,14,18,240]],m:.9,e:[["rid",4,1.2],["rim","#3a48d8",7,.85]],
r:[["rim","#3a48d8",6,.85],["sut","#08080c",1.6]]},{p:[[140,68,25,300],[150,40,15,300],[150,34,24,300],[150,34,24,300]],m:1,
e:[["tint",["#c0b030","rgba(0,0,0,0)","#2a90a0"],.4],["rows",6,.7],["rim","#8a2aa0",7,.85]],r:[["tint",["#c0b030","rgba(0,0,0,0)"],.4],["rim","#8a2aa0",6,.85]]},{
p:[[12,60,28,20],[12,50,20,20],[14,50,28,20],[14,50,28,20]],m:.8,e:[["rows",7,1.1],["tint",["rgba(0,0,0,0)","#3a0e06"],.4]],r:[["sut","#2a0a06",1.8],["pits",80]]},{
p:[[230,10,13,40],[230,10,12,40],[230,10,18,40],[230,10,18,40]],m:.6,e:[["rim","#f1ede2",7],["rid",4,1.4]],r:[["vit","#c86a2a",[.7],5],["sut","#08080a",1.8]]},{
p:[[214,78,30,180],[220,50,17,180],[214,50,28,180],[214,50,28,180]],m:1,e:[["tint",["#30c0c0","rgba(0,0,0,0)","#3a2ab0"],.5],["rows",6,.8]],r:[["tint",["#30c0c0","rgba(0,0,0,0)"],.5],["pits",60]]}],
45:[{p:[[226,66,27,190],[232,42,15,190]],m:1,e:[["tint",["#2a90c0","rgba(0,0,0,0)","#7a2ab0"],.5],["pits",380,.7]],r:[["tint",["#2a90c0","rgba(0,0,0,0)","#7a2ab0"],.45],["pits",180]]},{
p:[[24,14,14,40],[24,14,12,40]],m:.5,e:[["vit","#f1ede2",[.36,.9],3.6],["sut","#f1ede2",3.6]],r:[["sut","#f1ede2",4.4],["vit","#f1ede2",[.92],3.4],["pits",180]]},{p:[[142,62,24,290],[150,36,14,290]],
m:1,e:[["rid",3,1.4],["rim","#7a2aa0",6,.85],["pits",200]],r:[["tint",["#c0b030","rgba(0,0,0,0)","#2a90a0"],.4],["rim","#7a2aa0",7,.85],["pits",160]]},{p:[[18,72,32,20],[16,56,21,20]],m:1,
e:[["rid",4,1.6],["tint",["rgba(0,0,0,0)","#2a0c06"],.4]],r:[["spots","#24100a",[[0,.45,17,34]]],["pits",200]]},{p:[[212,16,44,210],[214,12,22,210]],m:.25,
e:[["spots","#0e0f12",[[.5,.28,7,7],[.45,.66,5.4,6]]],["pits",200]],r:[["spots","#0e0f12",[[.5,.3,9,10],[.5,.7,9,9]]],["fleck","#d8e4ec",220,.7,.5]]}],46:[{p:[[20,40,17,40,60,60],[18,50,24,30]],
e:[["bands","#e6b45a",[[.1,.12],[.4,.12],[.76,.12]],2.6,3],["hair","#ffe6b0",560,3,.4]]},{p:[[208,38,31,200],[230,10,14,30]],leg:[24,42,28,30],m:.65,e:[["pits",320,.7]],
r:[["tint",["#94623a","#744826"],.92],["hair","#d8b888",90,2.6,.35]]},{p:[[40,52,62,30],[30,52,40,30]],m:.5,
e:[["spots","#3a2414",[[.35,.52,9,10]]],["sut","#3a2414",6,.35,.75],["hair","#fff0c8",500,2.8,.4]]},{p:[[230,14,14,26],[230,12,13,30]],leg:[18,56,30,30],m:.9,
e:[["spots","#e8791c",[[.55,.16,7,9,.3]]],["hair","#ffe0c0",220,3,.4],["pits",200]],r:[["tint",["#b8381c","#982810"],.92],["pits",60]]},{p:[[150,62,26,10],[160,40,16,30]],m:.9,
e:[["rim","#cc3018",13],["sut","#1c7a4c",16,-.05,.85],["pits",260]],r:[["tint",["#2a9a60","#1f7a50"],.8],["pits",60]]}],47:[{p:[[20,36,19,24],[18,34,15,24]],m:.3,
e:[["rid",4,1.6],["rim","#a8501e",8],["fleck","#c98a4a",90,.9,.7]],r:[["rim","#a8501e",7],["pits",110,.8]]},{p:[[212,62,30,180],[12,54,24,20]],m:.8,
e:[["rid",5,2.6],["tint",["#2ab0a0","rgba(0,0,0,0)","#3a3ab0"],.4]],r:[["tint",["#b84a22","#8a2c16"],.9],["pits",110,.8]]},{p:[[32,76,46,20],[22,50,28,20]],m:.5,e:[["rim","#6a3410",5],["rows",5,1.1]],
r:[["rim","#6a3410",4],["pits",110]]},{p:[[16,48,24,40],[14,40,17,40]],m:.6,e:[["spots","#e8b848",[[.5,.3,5,11]]],["rid",3,1.4]],r:[["spots","#e8b848",[[.45,.5,3,7]]],["pits",100]]},{
p:[[230,8,13,14],[230,8,12,14]],m:.9,e:[["vit","#8a3a1c",[.24,.52,.8],3.6],["rows",7,.9]],r:[["vit","#8a3a1c",[.35],4],["pits",60]]}]}
const SPECIES={}
for(const f in SHAPES)SHAPES[f].colours=SHAPES[f].colours.map((c,i)=>{const id=f+"."+i,no=SHAPES[f].no
SPECIES[id]=no<50?{id:id,fam:f,no:no,col:i,gloss:c}:{id:id,fam:f,no:no,col:i,hue:c[0],sat:c[1],lig:c[2],hue2:c[3],pat:c[4]}
return id})
Object.assign(BB,{SHAPES:SHAPES,SPECIES:SPECIES,STATS:["atk","hp","arm","spd","per"],PROFILE:{jaw:{atk:1.3,hp:.95,arm:.9,spd:.95,per:.9},dome:{atk:1.02,hp:1.08,arm:1.5,spd:.7,per:.7},dash:{atk:1.14,
hp:.96,arm:.72,spd:1.42,per:.76},giant:{atk:.92,hp:1.38,arm:1.05,spd:.8,per:.85},feel:{atk:1.16,hp:1.02,arm:.82,spd:.92,per:1.08},rare:{atk:1.2,hp:1.15,arm:1.05,spd:.85,per:.75}},MID:30.5,rng:seed=>{
let a=seed>>>0
return()=>{a=a+1831565813|0
let t=Math.imul(a^a>>>15,1|a)
t=t+Math.imul(t^t>>>7,61|t)^t
return((t^t>>>14)>>>0)/4294967296}}});(()=>{const{SPECIES:SPECIES,MID:MID,rng:rng,STATS:STATS}=BB,TAU=2*Math.PI
const clamp=(v,a,b)=>v<a?a:v>b?b:v
const cv=(w,h)=>{const c=document.createElement("canvas")
c.width=Math.ceil(w)
c.height=Math.ceil(h)
return c}
const hsl=(h,s,l,a=1)=>`hsla(${(h+360)%360},${clamp(s,0,100)}%,${clamp(l,1,98)}%,${a})`
function heightTile(n,freqs,seed,sx=1,sy=1){const R=rng(seed),h=new Float32Array(n*n)
for(const[f,amp]of freqs){const fx=Math.max(1,Math.round(f*sx)),fy=Math.max(1,Math.round(f*sy)),g=new Float32Array(fx*fy).map(()=>R())
for(let y=0;y<n;y++){const v=y/n*fy,y0=0|v,y1=(y0+1)%fy
let ty=v-y0
ty=ty*ty*(3-2*ty)
for(let x=0;x<n;x++){const u=x/n*fx,x0=0|u,x1=(x0+1)%fx
let tx=u-x0
tx=tx*tx*(3-2*tx)
const a=g[y0*fx+x0],b=g[y0*fx+x1],c=g[y1*fx+x0],d=g[y1*fx+x1]
h[y*n+x]+=amp*(a+(b-a)*tx+(c-a)*ty+(a-b-c+d)*tx*ty)}}}return h}function litTile(n,h,cols,depth){const c=cv(n,n),g=c.getContext("2d"),im=g.createImageData(n,n),D=im.data
let lo=1e9,hi=-1e9
for(const v of h){if(v<lo)lo=v
if(v>hi)hi=v}for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,v=(h[i]-lo)/(hi-lo),dx=h[y*n+(x+1)%n]-h[y*n+(x+n-1)%n],dy=h[(y+1)%n*n+x]-h[(y+n-1)%n*n+x]
const L=clamp(1+(dx+dy)*depth,.35,1.75),k=v<.5?2*v:2*v-1,A=v<.5?cols[0]:cols[1],B=v<.5?cols[1]:cols[2]
for(let q=0;q<3;q++)D[4*i+q]=(A[q]+(B[q]-A[q])*k)*L
D[4*i+3]=255}g.putImageData(im,0,0)
return c}const tiles={}
function tile(name){if(tiles[name])return tiles[name]
const F=[[5,1],[11,.6],[23,.35],[57,.22],[128,.14]]
const T={soil:()=>litTile(384,heightTile(384,F,3),[[70,52,34],[126,100,68],[168,140,100]],3.2),
moss:()=>litTile(384,heightTile(384,[[7,1],[19,.7],[48,.5],[120,.4]],5),[[44,46,26],[86,84,48],[128,118,74]],2.6),forest:()=>litTile(384,heightTile(384,F,9),[[46,34,24],[88,66,45],[124,98,68]],3.4),
sand:()=>litTile(384,heightTile(384,[[4,1],[9,.4],[40,.14],[150,.2]],11),[[148,122,86],[188,160,116],[214,190,148]],2.4),
rock:()=>litTile(384,heightTile(384,[[4,1],[9,.8],[21,.5],[50,.3],[130,.16]],21),[[74,72,72],[120,116,112],[160,155,148]],4),
dark:()=>litTile(384,heightTile(384,[[4,1],[10,.8],[24,.5],[60,.3],[130,.14]],31),[[42,42,48],[78,76,82],[116,112,114]],3.6),
wood:()=>litTile(384,heightTile(384,[[3,1],[7,.7],[16,.4],[40,.25]],41,.34,3),[[86,52,28],[138,90,52],[172,120,74]],2.2),
oak:()=>litTile(384,heightTile(384,[[3,1],[8,.6],[20,.4],[44,.2]],47,2.6,.3),[[120,92,60],[160,128,88],[186,154,110]],1.6),
frame:()=>litTile(256,heightTile(256,[[3,1],[7,.6],[16,.4],[40,.25]],43,.3,3),[[38,23,13],[64,40,23],[88,58,34]],2.2),
skin:()=>litTile(128,heightTile(128,[[6,1],[17,.8],[43,.6]],51),[[96,96,96],[128,128,128],[160,160,160]],2.2)}
return tiles[name]=T[name]()}const FAMW={jaw:35,dome:46,dash:22,giant:43,feel:28,rare:38}
function elytra(g,w,f){g.beginPath()
if("dome"===f){g.moveTo(0,-17)
g.bezierCurveTo(.66*w,-19,1.1*w,4,1.08*w,33)
g.bezierCurveTo(1.05*w,60,.56*w,79,0,80)
g.bezierCurveTo(.56*-w,79,1.05*-w,60,1.08*-w,33)
g.bezierCurveTo(1.1*-w,4,.66*-w,-19,0,-17)
g.closePath()
return}g.moveTo(0,-10)
g.bezierCurveTo(.8*w,-12,1.12*w,10,w,38)
g.bezierCurveTo(.9*w,62,.4*w,74,0,77)
g.bezierCurveTo(.4*-w,74,.9*-w,62,-w,38)
g.bezierCurveTo(1.12*-w,10,.8*-w,-12,0,-10)
g.closePath()}function pronotum(g,k){const w=k.w,f=k.fam
g.beginPath()
if("dome"===f){const q=.63*w
g.moveTo(0,-46)
g.bezierCurveTo(.5*q,-47,.8*q,-41,q,-26)
g.bezierCurveTo(1.08*q,-17,.82*q,-10,.6*q,-9)
g.bezierCurveTo(.3*q,-8,.3*-q,-8,.6*-q,-9)
g.bezierCurveTo(.82*-q,-10,1.08*-q,-17,-q,-26)
g.bezierCurveTo(.8*-q,-41,.5*-q,-47,0,-46)}else{const q={jaw:1,dash:.8,giant:.92,feel:.86,rare:1.02}[f]*w,t=-35
g.moveTo(0,t)
g.bezierCurveTo(.62*q,t-2,q,t+5,q,-17)
g.bezierCurveTo(q,-7,.6*q,-3,0,-3)
g.bezierCurveTo(.6*-q,-3,-q,-7,-q,-17)
g.bezierCurveTo(-q,t+5,.62*-q,t-2,0,t)}g.closePath()}const headTop=k=>"dome"===k.fam?-58:-53
function headPath(g,k){const w={jaw:23,dome:16,dash:17,giant:19,feel:18,rare:21}[k.fam],t=headTop(k),b="dome"===k.fam?-36:-30
g.beginPath()
g.moveTo(0,t)
g.bezierCurveTo(.75*w,t,1.08*w,t+6,w,b-6)
g.bezierCurveTo(.8*w,b+2,.8*-w,b+2,-w,b-6)
g.bezierCurveTo(1.08*-w,t+6,.75*-w,t,0,t)
g.closePath()
k.hw=w}let FLAT=false
function bodyGrad(g,k,w,alt){if(FLAT)return k.c.M
const c=k.c,q=g.createLinearGradient(-w,-10,w,24)
if(alt){q.addColorStop(0,c.D)
q.addColorStop(.3,c.M)
q.addColorStop(.42,c.L)
q.addColorStop(.55,c.M)
q.addColorStop(.78,c.D)
q.addColorStop(1,c.K)}else{q.addColorStop(0,c.D)
q.addColorStop(.18,c.M)
q.addColorStop(.32,c.L)
q.addColorStop(.46,c.M)
q.addColorStop(.76,c.D)
q.addColorStop(1,c.K)}return q}function glow(g,x,y,rx,ry,rot,a,col="255,255,255"){if(FLAT)return
g.save()
g.translate(x,y)
g.rotate(rot)
g.scale(rx,ry)
const q=g.createRadialGradient(0,0,0,0,0,1)
q.addColorStop(0,`rgba(${col},${a})`)
q.addColorStop(.45,`rgba(${col},${.45*a})`)
q.addColorStop(1,`rgba(${col},0)`)
g.fillStyle=q
g.fillRect(-1,-1,2,2)
g.restore()}function dots(g,k,w,r,col,a,dx,dy,n,stepY){g.fillStyle=col
g.globalAlpha=a
for(let i=1;i<n;i++)for(const s of[1,-1])for(let y=-3;y<70;y+=stepY){const v=(y+10)/87,half=1.03*w*Math.pow(Math.sin(Math.PI*Math.min(1,.86*v+.14)),.55),x=s*i/n*half
if(Math.abs(x)>.95*w)continue
g.beginPath()
g.arc(x+dx,y+dy,r,0,TAU)
g.fill()}g.globalAlpha=1}function cracks(g,k,lvl,w,R){const n=[0,3,7,13][lvl]
for(let i=0;i<n;i++){let x=(2*R()-1)*w*.7,y=58*R(),a=R()*TAU
const P=[[x,y]]
for(let j=0;j<4+lvl;j++){a+=1.6*(R()-.5)
x+=Math.cos(a)*(4+6*R())
y+=Math.sin(a)*(4+6*R())
P.push([x,y])}const dr=(o,col,lw)=>{g.strokeStyle=col
g.lineWidth=lw
g.lineJoin="miter"
g.beginPath()
P.forEach((p,j)=>j?g.lineTo(p[0]+o,p[1]+o):g.moveTo(p[0]+o,p[1]+o))
g.stroke()}
dr(.8,"rgba(255,240,215,.75)",1.1)
dr(0,"rgba(10,4,2,.95)",1.7)
if(lvl>1&&i%3===0){g.fillStyle="rgba(20,8,4,.9)"
g.beginPath()
g.moveTo(...P[1])
g.lineTo(P[2][0]+3,P[2][1])
g.lineTo(P[2][0],P[2][1]+5)
g.fill()
g.fillStyle="rgba(190,170,90,.55)"
g.beginPath()
g.arc(P[2][0],P[2][1]+2,1.6,0,TAU)
g.fill()}}}const LEGS={jaw:[[30,-22,54,-36,62,-57],[34,6,62,6,76,22],[32,34,56,50,62,77]],dome:[[40,-20,58,-32,64,-48],[46,14,68,14,76,28],[42,44,60,56,62,74]],
dash:[[14,-16,46,-40,60,-74],[18,4,62,-4,84,27],[18,24,58,44,72,88]]}
LEGS.giant=LEGS.dome
LEGS.dome=[[26,-24,50,-38,56,-60],[50,10,72,9,81,27],[44,44,62,58,65,79]]
LEGS.rare=LEGS.jaw
LEGS.feel=[[20,-18,48,-36,58,-66],[26,5,62,0,78,25],[25,30,56,47,66,82]]
function fillTile(g,name,w,h,s){const p=g.createPattern(tile(name),"repeat")
g.save()
g.scale(s,s)
g.fillStyle=p
g.fillRect(0,0,w/s,h/s)
g.restore()}function blades(g,r,R,cols,n,len){for(const[col,m]of cols){g.fillStyle=col
for(let i=0;i<n*m;i++){const a=R()*TAU,q=Math.sqrt(R())*r,x=Math.cos(a)*q,y=Math.sin(a)*q,l=len*(.6+.8*R()),d=(R()-.5)*l*1.1,w=1.6+1.8*R()
g.beginPath()
g.moveTo(x-w,y)
g.quadraticCurveTo(x+.2*d,y-.6*l,x+d,y-l)
g.quadraticCurveTo(x+.3*d+w,y-.5*l,x+w,y)
g.fill()}}}BB.art={flat:v=>FLAT=v,isFlat:()=>FLAT,Q:3,look:function(b){const sp=SPECIES[b.sp],ref=MID,n={}
for(const k of STATS)n[k]=clamp(b.st[k]/ref,.45,2.2)
const R=rng(b.seed||1),dh=10*(R()-.5),dl=5*(R()-.5)
const h=sp.hue+dh,s=sp.sat,l=sp.lig+dl,c={L:hsl(h+8,.85*s,l+34),M:hsl(h,s,l),D:hsl(h-4,.95*s,l-15),K:hsl(h-6,.7*s,Math.max(3,l-25)),H:hsl(sp.hue2+dh,.9*s,l+8),
H2:hsl(sp.hue2+dh,Math.min(95,s+10),Math.min(82,l+38))}
const w=FAMW[sp.fam]*(.88+.12*n.arm)*(.95+.05*n.hp)
return{sp:sp,n:n,c:c,w:w,seed:b.seed||1,jaw:.42+.58*n.atk,leg:.74+.3*n.spd,lw:("dash"===sp.fam?5:8)*(.78+.26*n.arm)*(1.12-.13*n.spd),ant:.45+.62*n.per,eye:.72+.42*n.per,fam:sp.fam,spk:b.spk}},
LEGS:LEGS,REFW:{jaw:36,dome:50,dash:22,giant:46,feel:28,rare:36},headTop:headTop,headPath:headPath,limb:function(g,x1,y1,x2,y2,w1,w2){
const dx=x2-x1,dy=y2-y1,n=Math.hypot(dx,dy)||1,ux=-dy/n,uy=dx/n,mx=(x1+x2)/2,my=(y1+y2)/2,m=1.15*Math.max(w1,w2)
g.beginPath()
g.moveTo(x1+ux*w1,y1+uy*w1)
g.quadraticCurveTo(mx+ux*m,my+uy*m,x2+ux*w2,y2+uy*w2)
g.lineTo(x2-ux*w2,y2-uy*w2)
g.quadraticCurveTo(mx-ux*m,my-uy*m,x1-ux*w1,y1-uy*w1)
g.closePath()},elytra:elytra,pronotum:pronotum,bodySprite:function(k,crack){const c=cv(420,450),g=c.getContext("2d")
g.scale(3,3)
g.translate(70,60)
const w=k.w,C=k.c,R=rng(k.seed),n=k.n
if(k.spk){g.fillStyle=C.K
const m=4
for(let i=0;i<m;i++)for(const s of[1,-1]){const y=6+52*i/m,x=w*("dome"===k.fam?1.04-.0035*Math.abs(y-30):.98-.008*Math.max(0,y-40))*s
g.beginPath()
g.moveTo(x,y-4)
g.lineTo(s*Math.min(69,Math.abs(x)+6+3*n.arm),y+4)
g.lineTo(x,y+6)
g.fill()}}g.save()
elytra(g,w,k.fam)
g.fillStyle=bodyGrad(g,k,w)
g.fill()
g.lineWidth=1.6
g.strokeStyle=C.K
g.stroke()
g.clip()
const p=k.sp.pat
if("metal"===p){const q=g.createLinearGradient(0,-10,0,78)
q.addColorStop(0,C.H)
q.addColorStop(.5,"rgba(0,0,0,0)")
q.addColorStop(1,C.H)
g.globalAlpha=.62
g.fillStyle=q
g.fillRect(-60,-12,120,92)
g.globalAlpha=1}if("stripes"===p)for(const s of[1,-1])for(const f of[.34,.74]){g.strokeStyle=C.H2
g.globalAlpha=.72
g.lineWidth=.13*w
g.beginPath()
g.moveTo(s*w*f*.7,-10)
g.bezierCurveTo(s*w*f*1.05,10,s*w*f*1.05,45,s*w*f*.4,76)
g.stroke()
g.globalAlpha=1}if("bands"===p)for(const y of[12,34,55]){g.fillStyle=C.H2
g.globalAlpha=.75
g.beginPath()
g.moveTo(1.1*-w,y)
for(let i=0;i<=10;i++)g.lineTo(1.1*-w+.22*w*i,y+(i%2?4:-3))
for(let i=10;i>=0;i--)g.lineTo(1.1*-w+.22*w*i,y+8+(i%2?2:-3))
g.fill()
g.globalAlpha=1}if("spots"===p)for(const[x,y,r]of[[.5,12,1],[.58,34,1.15],[.4,55,.85],[.2,24,.6],[.22,45,.6]])for(const s of[1,-1]){g.fillStyle=C.H2
g.strokeStyle=C.K
g.lineWidth=1.2
g.beginPath()
g.ellipse(x*w*s,y,.15*w*r,.13*w*r,0,0,TAU)
g.fill()
g.stroke()}const rows="dash"===k.fam?5:7
dots(g,0,w,.9,C.K,.6,0,0,rows,3.6)
dots(g,0,w,.45,C.L,.5,.7,.9,rows,3.6)
if("pits"===p)for(let i=0;i<46;i++){const x=(2*R()-1)*w*.86,y=70*R()-2,r=1.4+2*R()
g.fillStyle=C.K
g.globalAlpha=.5
g.beginPath()
g.ellipse(x,y,r,.8*r,0,0,TAU)
g.fill()
g.globalAlpha=.45
g.strokeStyle=C.L
g.lineWidth=.7
g.beginPath()
g.arc(x,y,r,.2,1.6)
g.stroke()
g.globalAlpha=1}const rid="dome"===k.fam?"ridge"===p?5:4:"ridge"===p?3:n.arm>1.05?2:0
for(let i=1;i<=rid;i++)for(const s of[1,-1]){const f=i/(rid+("dome"===k.fam?.45:.7)),P=()=>{g.beginPath()
g.moveTo(s*w*f*.72,-4)
g.bezierCurveTo(s*w*f*1.02,12,s*w*f,45,s*w*f*.55,66)
g.stroke()}
g.lineCap="round"
g.strokeStyle=C.K
g.globalAlpha=.55
g.lineWidth="dome"===k.fam?3:3+n.arm
P()
g.save()
g.translate(-1,-1)
g.strokeStyle=C.L
g.lineWidth=1.5
g.globalAlpha=.7
P()
g.restore()
g.globalAlpha=1}if("spikes"===p)for(let i=0;i<5;i++)for(const s of[1,-1])for(const f of[.35,.68]){const x=s*w*f,y=4+13*i
g.fillStyle=C.K
g.beginPath()
g.arc(x+1.2,y+1.6,3.2,0,TAU)
g.fill()
g.fillStyle=C.M
g.beginPath()
g.arc(x,y,2.6,0,TAU)
g.fill()
g.fillStyle=C.L
g.beginPath()
g.arc(x-.8,y-.9,1,0,TAU)
g.fill()}g.globalCompositeOperation="overlay"
g.globalAlpha=.55
if(!FLAT)g.drawImage(tile("skin"),-64,-14,128,100)
g.globalAlpha=1
g.globalCompositeOperation="source-over"
let q=g.createLinearGradient(0,20,0,78)
q.addColorStop(0,"rgba(0,0,0,0)")
q.addColorStop(1,"rgba(0,0,0,.55)")
if(!FLAT){g.fillStyle=q
g.fillRect(-64,0,128,80)}glow(g,.72*w,40,.3*w,34,0,.14,"190,210,255")
glow(g,.42*-w,14,.3*w,21,.2,.55)
glow(g,.44*-w,10,.12*w,11,.2,.95)
g.strokeStyle=C.K
g.lineWidth=1.9
g.beginPath()
g.moveTo(0,-10)
g.lineTo(0,78)
g.stroke()
g.strokeStyle=C.L
g.globalAlpha=.55
g.lineWidth=.7
g.beginPath()
g.moveTo(-1.4,-6)
g.lineTo(-1.4,72)
g.stroke()
g.globalAlpha=1
if(crack)cracks(g,0,crack,w,R)
g.restore()
if("dash"!==k.fam){g.beginPath()
g.moveTo(-8,-9)
g.lineTo(0,7)
g.lineTo(8,-9)
g.closePath()
g.fillStyle=C.D
g.fill()
g.strokeStyle=C.K
g.lineWidth=1
g.stroke()}g.save()
g.shadowColor=FLAT?"rgba(0,0,0,.3)":"rgba(0,0,0,.55)"
g.shadowBlur=5
g.shadowOffsetY=3
pronotum(g,k)
g.fillStyle=bodyGrad(g,k,w,1)
g.fill()
g.restore()
g.save()
pronotum(g,k)
g.lineWidth=1.5
g.strokeStyle=C.K
g.stroke()
g.clip()
if("metal"===p){g.globalAlpha=.4
g.fillStyle=C.H
g.fillRect(-60,-50,120,50)
g.globalAlpha=1}g.fillStyle=C.K
g.globalAlpha=.5
for(let i=0;i<130;i++){g.beginPath()
g.arc((2*R()-1)*w,42*R()-45,.65,0,TAU)
g.fill()}g.globalAlpha=1
g.globalCompositeOperation="overlay"
g.globalAlpha=.5
if(!FLAT)g.drawImage(tile("skin"),-64,-64,128,64)
g.globalAlpha=1
g.globalCompositeOperation="source-over"
q=g.createLinearGradient(0,-24,0,-3)
q.addColorStop(0,"rgba(0,0,0,0)")
q.addColorStop(1,"rgba(0,0,0,.5)")
if(!FLAT){g.fillStyle=q
g.fillRect(-64,-50,128,50)}glow(g,.4*-w,-27,.42*w,6,-.12,.85)
g.strokeStyle=C.L
g.globalAlpha=.45
g.lineWidth=.6
for(let i=-14;i<15;i++){const x=i/14*w*.8
g.beginPath()
g.moveTo(x,-8)
g.lineTo(x+2*R()-1,-3)
g.stroke()}g.globalAlpha=1
g.restore()
return c},headSprite:function(k){const c=cv(180,270),g=c.getContext("2d")
g.scale(3,3)
g.translate(30,112)
const C=k.c,R=rng(k.seed+3)
headPath(g,k)
const w=k.hw
g.fillStyle=bodyGrad(g,k,w,1)
g.fill()
g.lineWidth=1.3
g.strokeStyle=C.K
g.stroke()
g.save()
g.clip()
g.fillStyle=C.K
g.globalAlpha=.5
for(let i=0;i<40;i++){g.beginPath()
g.arc((2*R()-1)*w,headTop(k)+24*R(),.6,0,TAU)
g.fill()}g.globalAlpha=1
glow(g,.3*-w,headTop(k)+8,.4*w,4,0,.7)
g.restore()
const ex=.86*w,ey=headTop(k)+11,er=4.2*k.eye*("dash"===k.fam||"feel"===k.fam?1.3:1)
for(const s of[1,-1]){const q=g.createRadialGradient(ex*s-.4*er,ey-.5*er,0,ex*s,ey,1.2*er)
q.addColorStop(0,"#8a8478")
q.addColorStop(.35,"#221d18")
q.addColorStop(1,"#050403")
g.fillStyle=q
g.beginPath()
g.ellipse(ex*s,ey,er,1.2*er,.25*s,0,TAU)
g.fill()
g.strokeStyle=C.M
g.lineWidth=.8
g.stroke()
g.fillStyle="rgba(255,255,255,.9)"
g.beginPath()
g.arc(ex*s-.35*er,ey-.5*er,.24*er,0,TAU)
g.fill()}if("rare"===k.fam){const t=headTop(k),H=20+13*k.n.atk
g.beginPath()
g.moveTo(-7,t+14)
g.quadraticCurveTo(-3,t-.5*H,-12,t-H)
g.quadraticCurveTo(-4,t-.86*H,0,t-.72*H)
g.quadraticCurveTo(4,t-.86*H,12,t-H)
g.quadraticCurveTo(3,t-.5*H,7,t+14)
g.closePath()
const q=g.createLinearGradient(-6,0,7,0)
q.addColorStop(0,C.D)
q.addColorStop(.35,C.L)
q.addColorStop(.6,C.M)
q.addColorStop(1,C.K)
g.fillStyle=FLAT?C.M:q
g.fill()
g.strokeStyle=C.K
g.lineWidth=1.1
g.stroke()}return c},jawSprite:function(k){const c=cv(210,390),g=c.getContext("2d")
g.scale(3,3)
g.translate(14,124)
const C=k.c,j=k.jaw,f=k.fam
g.beginPath()
if("jaw"===f){g.moveTo(-2,0)
g.bezierCurveTo(30*j,-4,34*j,-36*j,14*j,-58*j)
g.bezierCurveTo(17*j,-42*j,15*j,-34*j,9*j,-31*j)
g.lineTo(13*j,-23*j)
g.bezierCurveTo(9*j,-13*j,3,-8,-5,-4)}else if("rare"===f){g.moveTo(-3,0)
g.bezierCurveTo(24*j,-4,26*j,-26*j,12*j,-46*j)
g.bezierCurveTo(14*j,-30*j,10*j,-14*j,-5,-3)}else{const q="dash"===f?26:"feel"===f?22:"giant"===f?23:18
g.moveTo(-2,0)
g.bezierCurveTo(16*j,-3,15*j,.8*-q*j,0,-q*j)
g.bezierCurveTo(7*j,.6*-q*j,5*j,-6,-5,-3)}g.closePath()
const q=g.createLinearGradient(0,0,30*j,-30*j)
q.addColorStop(0,C.D)
q.addColorStop(.5,C.M)
q.addColorStop(1,C.K)
g.fillStyle=FLAT?C.M:q
g.fill()
g.strokeStyle=C.K
g.lineWidth=1.2
g.stroke()
if("jaw"===f){g.strokeStyle=C.L
g.globalAlpha=.6
g.lineWidth=1.7
g.beginPath()
g.moveTo(8*j,-5)
g.bezierCurveTo(25*j,-12*j,25*j,-32*j,17*j,-47*j)
g.stroke()
g.globalAlpha=1}return c},cracks:cracks,crackLevel:f=>f>.78?0:f>.5?1:f>.24?2:3,bakeArena:function(m){const W=m.W,H=m.H,S=m.px,c=cv(W*S,H*S),g=c.getContext("2d"),R=rng(m.seed+5),t=m.tier
g.scale(S,S)
fillTile(g,["wood","moss","forest","oak","sand","dark"][t],W,H,[1.5,1.05,1.05,1.3,1.1,1.3][t])
if(0===t){g.strokeStyle="rgba(30,14,5,.8)"
g.lineWidth=3
for(let y=280;y<H;y+=280){g.beginPath()
g.moveTo(0,y)
g.lineTo(W,y)
g.stroke()
g.fillStyle="rgba(255,225,180,.14)"
g.fillRect(0,y+2,W,2)}for(let i=0;i<3;i++){g.strokeStyle="rgba(60,28,10,.28)"
g.lineWidth=7
g.beginPath()
g.arc(R()*W,R()*H,70+12*R(),6*R(),6*R()+4.5)
g.stroke()}}if(3===t)for(let x=180;x<W;x+=180){g.strokeStyle="rgba(40,24,10,.85)"
g.lineWidth=4
g.beginPath()
g.moveTo(x,0)
g.lineTo(x,H)
g.stroke()
for(let y=120;y<H;y+=420)for(const d of[-14,14]){g.fillStyle="#3c3834"
g.beginPath()
g.arc(x+d,y+(x%360?160:0),5,0,TAU)
g.fill()
glow(g,x+d-1,y-1+(x%360?160:0),3,3,0,.6)}}if(0!==t&&3!==t)for(let i=0;i<260;i++){const x=R()*W,y=R()*H,r=1.5+R()*R()*8,l=30+34*R()
g.fillStyle="rgba(0,0,0,.4)"
g.beginPath()
g.ellipse(x+2,y+3,1.2*r,r,0,0,TAU)
g.fill()
g.fillStyle=`hsl(${28+16*R()},${8+16*R()}%,${l}%)`
g.beginPath()
g.ellipse(x,y,1.2*r,.9*r,R(),0,TAU)
g.fill()
glow(g,x-.3*r,y-.3*r,.7*r,.5*r,0,.45)}if(1===t||4===t)for(let i=0;i<26;i++){g.save()
g.translate(R()*W,R()*H)
blades(g,9,R,[["#3c5520",1],["#7c9440",.6]],6,20)
g.restore()}if(2===t)for(let i=0;i<90;i++){g.save()
g.translate(R()*W,R()*H)
g.rotate(R()*TAU)
g.strokeStyle=R()<.5?"#6e4a28":"#3e2614"
g.lineWidth=1.7
g.beginPath()
g.moveTo(-15,0)
g.lineTo(15,2)
g.moveTo(-15,0)
g.lineTo(14,-4)
g.stroke()
g.restore()}const q=g.createRadialGradient(.42*W,.4*H,.25*W,W/2,H/2,.72*H)
q.addColorStop(0,"rgba(255,240,205,.16)")
q.addColorStop(.5,"rgba(0,0,0,0)")
q.addColorStop(1,"rgba(8,4,0,.62)")
g.fillStyle=q
g.fillRect(0,0,W,H)
const e=26
for(const[x,y,x2,y2,a,b,w,h]of[[0,0,0,e,0,0,W,e],[0,0,e,0,0,0,e,H],[W,0,W-e,0,W-e,0,e,H]]){const s=g.createLinearGradient(x,y,x2,y2)
s.addColorStop(0,"rgba(0,0,0,.65)")
s.addColorStop(1,"rgba(0,0,0,0)")
g.fillStyle=s
g.fillRect(a,b,w,h)}return c},tile:tile,glow:glow,hsl:hsl,blob:function(g,x,y,r,R,n=14,j=.16,sy=1){const P=[]
for(let i=0;i<n;i++){const a=i/n*TAU,q=r*(1-j+R()*j*2)
P.push([x+Math.cos(a)*q,y+Math.sin(a)*q*sy])}g.beginPath()
for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
i?g.quadraticCurveTo(...a,...m):g.moveTo(...m)}const a=P[0],b=P[1]
g.quadraticCurveTo(...a,(a[0]+b[0])/2,(a[1]+b[1])/2)
g.closePath()},cv:cv,leaf:function(g,x,y,l,a,col,vein){g.save()
g.translate(x,y)
g.rotate(a)
g.shadowColor="rgba(0,0,0,.5)"
g.shadowBlur=5
g.shadowOffsetX=3
g.shadowOffsetY=4
g.beginPath()
g.moveTo(0,-l)
g.bezierCurveTo(.62*l,.4*-l,.5*l,.5*l,0,.8*l)
g.bezierCurveTo(.5*-l,.5*l,.62*-l,.4*-l,0,-l)
const q=g.createLinearGradient(.5*-l,0,.5*l,0)
q.addColorStop(0,col[0])
q.addColorStop(.5,col[1])
q.addColorStop(1,col[2])
g.fillStyle=q
g.fill()
g.shadowColor="transparent"
g.strokeStyle=vein
g.lineWidth=1.4
g.beginPath()
g.moveTo(0,.92*-l)
g.lineTo(0,1.05*l)
for(let i=-2;i<3;i++)for(const s of[1,-1]){g.moveTo(0,i*l*.22+.12*l)
g.lineTo(s*l*.32,i*l*.22-.08*l)}g.stroke()
g.restore()},blades:blades}})();(()=>{const{limb:limb,tile:tile,glow:glow,cv:cv,hsl:hsl,isFlat:isFlat}=BB.art,TAU=2*Math.PI
let VAR=null
const pal=(...a)=>{if(VAR){const q=VAR.p&&VAR.p[VAR.n++]
if(q)a=q}return pal0(...a)}
const pal0=(h,s,l,h2,s2=s,l2=l+20)=>({L:hsl(h+8,.85*s,l+34),M:hsl(h,s,l),D:hsl(h-4,.95*s,l-14),K:hsl(h-6,.7*s,Math.max(4,l-25)),H:hsl(h2,s2,l2),HD:hsl(h2-4,s2,l2-20)})
const mir=p=>p.concat(p.slice().reverse().filter(q=>q[0]>.01).map(q=>[-q[0],q[1]]))
function sm(g,P,closed=true,t=.17){const n=P.length,a=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))]
g.beginPath()
g.moveTo(...P[0])
for(let i=0;i<(closed?n:n-1);i++){const p0=a(i-1),p1=a(i),p2=a(i+1),p3=a(i+2)
g.bezierCurveTo(p1[0]+(p2[0]-p0[0])*t,p1[1]+(p2[1]-p0[1])*t,p2[0]-(p3[0]-p1[0])*t,p2[1]-(p3[1]-p1[1])*t,...p2)}if(closed)g.closePath()}function grad(g,C,w,y0,y1){if(isFlat())return C.M
const q=g.createLinearGradient(-w,y0,w,y0+.4*(y1-y0));[[0,C.D],[.18,C.M],[.32,C.L],[.46,C.M],[.76,C.D],[1,C.K]].forEach(s=>q.addColorStop(...s))
return q}function part(g,P,C,o={}){if(VAR&&0===P[0][0]&&!VAR.head){
const Y=P.map(p=>p[1]),a=Math.min(...Y),b=Math.max(...Y),V=VAR,d=o.top?V.e:a<=-25&&a>-95&&b>=-40&&b<=30&&b-a>20&&!(27===V.id&&a<-60)?V.r:a>=-16&&b-a>10?V.s:null
if(null!=V.m)o={...o,shine:V.m}
if(d)o={...o,deco:g=>vzor(g,d,P,C)}}const w=Math.max(...P.map(p=>p[0])),ys=P.map(p=>p[1]),y0=Math.min(...ys),y1=Math.max(...ys),h=y1-y0
const F=isFlat()
if(REC&&P.length>5)REC.mask(g,z=>sm(z,P))
g.save()
if(!F)g.shadowColor="rgba(0,0,0,.6)"
g.shadowBlur=15
g.shadowOffsetY=7.5
sm(g,P)
g.fillStyle=grad(g,C,w,y0,y1)
g.fill()
g.restore()
g.save()
sm(g,P)
g.clip()
if(o.deco)o.deco(g,w,y0,y1)
if(!F){g.globalCompositeOperation="overlay"
g.globalAlpha=.55
o.wide?g.drawImage(tile("skin"),-100,y0-4,200,200):g.drawImage(tile("skin"),-64,y0-4,128,128)
g.globalAlpha=1
g.globalCompositeOperation="source-over"}const q=g.createLinearGradient(0,y0+.4*h,0,y1)
q.addColorStop(0,"rgba(0,0,0,0)")
q.addColorStop(1,"rgba(0,0,0,.5)")
if(!F){g.fillStyle=q
g.fillRect(-90,y0,180,h)}const s=o.shine??.6
glow(g,.74*w,y0+.55*h,.26*w,.4*h,0,.16,"190,210,255")
glow(g,.42*-w,y0+.3*h,.32*w,.26*h,.15,.6*s)
glow(g,.45*-w,y0+.24*h,.12*w,.13*h,.15,s)
if(o.top)o.top(g,w,y0,y1)
g.restore()
sm(g,P)
g.strokeStyle=C.K
g.lineWidth=1.4
g.stroke()}function seam(g,C,y0,y1){g.strokeStyle=C.K
g.lineWidth=1.8
g.beginPath()
g.moveTo(0,y0)
g.lineTo(0,y1)
g.stroke()
g.strokeStyle=C.L
g.globalAlpha=.5
g.lineWidth=.6
g.beginPath()
g.moveTo(-1.3,y0+4)
g.lineTo(-1.3,y1-4)
g.stroke()
g.globalAlpha=1}function pits(g,C,R,n,w,y0,y1,r=.7,a=.5){for(let i=0;i<n;i++){const x=(2*R()-1)*w,y=y0+R()*(y1-y0)
g.fillStyle=C.K
g.globalAlpha=a
g.beginPath()
g.arc(x,y,r,0,TAU)
g.fill()
g.fillStyle=C.L
g.globalAlpha=.7*a
g.beginPath()
g.arc(x+.7*r,y+.8*r,.5*r,0,TAU)
g.fill()}g.globalAlpha=1}function rows(g,C,w,y0,y1,n,r=.8){for(let i=1;i<n;i++)for(const s of[1,-1])for(let y=y0+3;y<y1;y+=3.4){
const v=(y-y0)/(y1-y0),x=s*i/n*w*Math.pow(Math.sin(Math.PI*(.84*v+.12)),.5)
g.fillStyle=C.K
g.globalAlpha=.55
g.beginPath()
g.arc(x,y,r,0,TAU)
g.fill()
g.fillStyle=C.L
g.globalAlpha=.45
g.beginPath()
g.arc(x+.7*r,y+r,.5*r,0,TAU)
g.fill()}g.globalAlpha=1}function legsT(g,C,LL,lw,o){LL.forEach((p,n)=>{for(const s of[1,-1]){
const[hx,hy,kx,ky,fx,fy]=p.map((v,i)=>i%2?v:v*s),T=o.type,dx=fx-kx,dy=fy-ky,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L
let nx=-uy,ny=ux
if(nx*s<0){nx=-nx
ny=-ny}const fill=c=>{g.fillStyle=c
g.fill()
g.strokeStyle=C.K
g.lineWidth=.9
g.lineCap="round"
g.stroke()}
const pad="long"===T?1:"weevil"===T?.8:"short"===T?.62:0
let x=fx,y=fy,vx=.86*ux+.35*nx,vy=.86*uy+.35*ny
const m=Math.hypot(vx,vy)
vx/=m
vy/=m
if(pad){const claw=(x,y)=>{for(const z of[1,-1])ln(g,[[x,y],[x+3.4*vx+vy*z*1.6,y+3.4*vy-vx*z*1.6],[x+4.6*vx+vy*z*3.2,y+4.6*vy-vx*z*3.2]],C.K,1)}
const q=.5*lw*pad+1.1
ln(g,[[x,y],[x+vx*q*5.6,y+vy*q*5.6]],C.K,1.6)
claw(x+vx*q*5.6,y+vy*q*5.6)
for(let i=2;i>=0;i--){const w=q*(1.12-(1===i?.12:0)),cx=x+vx*q*(.7+1.45*i),cy=y+vy*q*(.7+1.45*i)
g.save()
g.translate(cx,cy)
g.rotate(Math.atan2(vy,vx))
g.beginPath()
g.moveTo(.8*-q,0)
g.bezierCurveTo(.5*-q,1.1*-w,.5*q,1.35*-w,1.05*q,.7*-w)
g.quadraticCurveTo(.55*q,0,1.05*q,.7*w)
g.bezierCurveTo(.5*q,1.35*w,.5*-q,1.1*w,.8*-q,0)
g.closePath()
fill(C.M)
el(g,.1*-q,.35*-w,.45*q,.22*w,0,C.L,.55)
g.restore()}}else{const l=.42*lw+1.2
for(let i=0;i<5;i++){const a=[x,y]
x+=vx*l
y+=vy*l
limb(g,a[0],a[1],x,y,.09*lw+.5,.13*lw+.8)
fill(C.D)}for(const z of[1,-1])ln(g,[[x,y],[x+3*vx+vy*z*2,y+3*vy-vx*z*2],[x+3.6*vx+vy*z*4,y+3.6*vy-vx*z*4]],C.K,1.2)}if("scarab"===T&&0===n){const w=.42*lw,at=(u,v)=>[kx+dx*u+nx*v,ky+dy*u+ny*v]
const Q=[at(0,.7*-w),at(.5,.8*-w),at(1,.7*-w),at(1.12,1*w),at(1.08,2.7*w),at(.9,1.35*w),at(.74,2.6*w),at(.6,1.2*w),at(.44,2.1*w),at(.32,1*w),at(0,.7*w)]
g.beginPath()
Q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p))
g.closePath()
g.lineJoin="round"
fill(C.D)
ln(g,[at(.06,.1*-w),at(.95,.05*-w)],C.L,.16*lw,.6)}else{const a="weevil"===T?.34:"short"===T?.34:.36,b="scarab"===T?.36:"weevil"===T?.36:.27
limb(g,kx,ky,fx,fy,lw*a,lw*b)
fill(C.D)
ln(g,[[kx,ky],[kx+.92*dx-.6,ky+.92*dy-.6]],C.L,.13*lw,.65)
if("scarab"===T){for(const u of[.45,.72])for(let j=-1;j<2;j++)ln(g,[[kx+dx*u+nx*j*1.2,ky+dy*u+ny*j*1.2],[kx+dx*(u+.1)+nx*lw*.55,ky+dy*(u+.1)+ny*lw*.55]],C.K,1)
for(const z of[1,-1])ln(g,[[fx,fy],[fx+5*ux+nx*z*4,fy+5*uy+ny*z*4]],C.K,1.5)}if("weevil"===T)ln(g,[[fx-nx*lw*.25,fy-ny*lw*.25],[fx-nx*lw*.6+3*ux,fy-ny*lw*.6+3*uy]],C.K,1.8)}
if(o.band)for(const u of[.36,.72]){g.strokeStyle=C.H
g.lineWidth=.52*lw
g.lineCap="butt"
g.beginPath()
g.moveTo(kx+dx*u,ky+dy*u)
g.lineTo(kx+dx*(u+.16),ky+dy*(u+.16))
g.stroke()
g.lineCap="round"}if("weevil"===T){const X=kx-hx,Y=ky-hy,l=Math.hypot(X,Y),a=-Y/l,b=X/l,w=.72*lw,at=(u,v)=>[hx+X*u+a*v,hy+Y*u+b*v]
sm(g,[at(0,.42*-w),at(.35,.6*-w),at(.7,1.08*-w),at(.93,.75*-w),at(1.03,0),at(.93,.75*w),at(.7,1.08*w),at(.35,.6*w),at(0,.42*w)])
fill(C.D)
ln(g,[at(.2,.1*-w),at(.6,.35*-w),at(.88,.25*-w)],C.L,.2*lw,.6)}else{limb(g,hx,hy,kx,ky,lw*(o.thigh||.62),.4*lw)
fill(C.D)
ln(g,[[hx,hy-1],[kx,ky-1]],C.M,.36*lw)
ln(g,[[hx,hy-.22*lw],[kx,ky-.18*lw]],C.L,.13*lw,.6)}}})}function eye(g,C,x,y,r){if(REC&&null==REC.ey)REC.ey=y+1.2*r+REC.oy
for(const s of[1,-1]){const q=g.createRadialGradient(x*s-.4*r,y-.5*r,0,x*s,y,1.2*r)
q.addColorStop(0,"#8a8478")
q.addColorStop(.35,"#221d18")
q.addColorStop(1,"#050403")
g.fillStyle=q
g.beginPath()
g.ellipse(x*s,y,r,1.2*r,.25*s,0,TAU)
g.fill()
g.strokeStyle=C.M
g.lineWidth=.8
g.stroke()
g.fillStyle="rgba(255,255,255,.9)"
g.beginPath()
g.arc(x*s-.35*r,y-.5*r,.24*r,0,TAU)
g.fill()}}let REC=null
const sh=P=>P.map(p=>p.map((v,i)=>i%2?v+REC.oy:v))
function legs(g,C,LL,lw,o){if(VAR&&VAR.leg)C=pal0(...VAR.leg)
REC.legs.push([C,sh(LL),lw,o])}function feeler(g,C,P,w0,w1,o){REC.ant.push({t:"f",C:C,P:sh(P),w0:w0,w1:w1,o:o})}const tip=(x,y,f)=>REC.ant.push({t:"d",p:[x,y],f:f})
const legG=(x,y,f)=>REC.legG.push({p:[x,y+REC.oy],oy:REC.oy,f:f})
const jawG=(x,y,tx,ty,f)=>{REC.jaw={px:x,py:y+REC.oy,tx:tx-x,ty:ty-y,draw:g=>{g.translate(-x,-y)
f(g)}}}
function jaws(g,C,x,y,j){REC.jaw={px:x,py:y+REC.oy,tx:-j,ty:-25*j,draw:g=>{g.beginPath()
g.moveTo(-3,2)
g.bezierCurveTo(16*j,-1,17*j,-18*j,-1,-25*j)
g.bezierCurveTo(6*j,-14*j,4*j,-5,-5,-2)
g.closePath()
const q=g.createLinearGradient(0,0,15*j,-15*j)
q.addColorStop(0,C.D)
q.addColorStop(.5,C.M)
q.addColorStop(1,C.K)
g.fillStyle=isFlat()?C.M:q
g.fill()
g.strokeStyle=C.K
g.lineWidth=1.1
g.stroke()}}}function horn(g,C,P,o={}){Math.max(...P.map(p=>Math.abs(p[0])))
g.save()
g.shadowColor="rgba(0,0,0,.6)"
g.shadowBlur=12
g.shadowOffsetX=6
g.shadowOffsetY=6
sm(g,P,true,.13)
const x0=Math.min(...P.map(p=>p[0])),x1=Math.max(...P.map(p=>p[0]))
const q=g.createLinearGradient(x0,0,x1,0)
q.addColorStop(0,C.D)
q.addColorStop(.35,C.L)
q.addColorStop(.58,C.M)
q.addColorStop(1,C.K)
g.fillStyle=isFlat()?C.M:q
g.fill()
g.restore()
g.strokeStyle=C.K
g.lineWidth=1.2
g.stroke()}const B={}
B.long=g=>{const R=BB.rng(8),C=pal(205,42,50,215,30,9),K=pal(212,34,24,205,42,66)
legs(0,{...K,H:C.L},[[15,-26,46,-46,56,-80],[20,-2,56,-8,76,18],[18,14,52,40,64,84]],6.5,{band:1,thigh:.75,type:"long"})
const A=[]
for(let i=0;i<=10;i++){const u=i/10
A.push([9+78*Math.sin(1.75*u),-62-42*Math.sin(u*Math.PI*1.02)+u*u*u*92])}feeler(0,{...K,H:C.L,D:K.K},A,2.5,1.4,{band:1,knob:1})
jaws(0,K,5,-72,.62)
part(g,mir([[0,-76],[9,-75],[14,-64],[13,-50],[0,-44]]),K)
eye(g,K,11.5,-63,4.4)
part(g,mir([[0,-20],[18,-21],[25,-14],[24,20],[21,56],[13,80],[0,86]]),C,{shine:.45,deco:(g,w)=>{pits(g,C,R,700,w,-20,86,.45,.35)
const b=(x,y,rx,ry)=>{for(const s of[1,-1]){g.fillStyle=C.L
g.globalAlpha=.6
g.beginPath()
g.ellipse(x*s,y,rx+1.7,ry+1.7,0,0,TAU)
g.fill()
g.globalAlpha=1
g.fillStyle="#0b1016"
g.beginPath()
g.ellipse(x*s,y,rx,ry,0,0,TAU)
g.fill()}}
b(14,-4,7,5.5)
b(12.5,26,9.5,7)
b(9,57,6,5)},top:g=>seam(g,C,-21,88)})
part(g,[[-5,-20],[0,-21],[5,-20],[0,-11]],K)
part(g,mir([[0,-49],[12,-49],[16,-42],[25,-35],[17,-28],[14,-20],[0,-19]]),C,{shine:.5,deco:(g,w)=>{pits(g,C,R,130,w,-49,-19,.5,.4)
g.fillStyle="#0b1016"
g.beginPath()
g.ellipse(0,-40,7,6,0,0,TAU)
g.fill()}})}
B.tort=g=>{const R=BB.rng(16),C=pal(8,74,36,40,90,60),F=pal(38,72,50,40),K=pal(18,42,20,30)
legs(0,K,[[34,-28,49,-42,56,-55],[44,10,61,13,69,23],[36,44,48,60,53,71]],7,{type:"short"})
feeler(0,K,[[8,-54],[16,-68],[22,-78],[27,-88],[30,-98]],1.6,2.8,{knob:0})
jaws(0,K,4,-59,.5)
part(g,mir([[0,-66],[8,-65],[13,-57],[13,-44],[0,-40]]),K)
eye(g,K,11,-57,3.6)
const rim=mir([[0,-19],[30,-21],[50,-9],[59,14],[55,42],[35,66],[0,76]])
const veins=(g,cx,cy,a0,a1,n)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/(n-1)
g.strokeStyle=F.D
g.globalAlpha=.6
g.lineWidth=.9
g.beginPath()
g.moveTo(cx+30*Math.cos(a),cy+30*Math.sin(a))
g.lineTo(cx+62*Math.cos(a),cy+62*Math.sin(a))
g.stroke()
g.strokeStyle=F.L
g.globalAlpha=.5
g.lineWidth=.6
g.beginPath()
g.moveTo(cx+30*Math.cos(a)+.9,cy+30*Math.sin(a)+.6)
g.lineTo(cx+62*Math.cos(a)+.9,cy+62*Math.sin(a)+.6)
g.stroke()}g.globalAlpha=1}
part(g,rim,F,{shine:.4,deco:g=>{veins(g,0,24,0,.985*TAU,58)
pits(g,F,R,200,58,-20,76,.5,.35)}})
part(g,mir([[0,-17],[22,-17],[36,-5],[41,16],[37,38],[22,57],[0,63]]),C,{shine:.95,deco:(g,w)=>{rows(g,C,w,-16,62,7)
for(const s of[1,-1])for(const[x,y,a,b]of[[20,2,9,6],[25,27,7,9],[11,44,7,5]]){g.fillStyle="#160805"
g.beginPath()
g.ellipse(x*s,y,a,b,.4*s,0,TAU)
g.fill()
g.strokeStyle=C.H
g.globalAlpha=.75
g.lineWidth=1.1
g.stroke()
g.globalAlpha=1}},top:g=>seam(g,C,-18,64)})
seam(g,F,63,75)
part(g,mir([[0,-57],[22,-55],[41,-42],[51,-23],[46,-13],[24,-14],[0,-11]]),F,{shine:.5,deco:g=>{veins(g,0,-8,-Math.PI,0,26)
const q=g.createRadialGradient(0,-24,4,0,-24,31)
q.addColorStop(0,C.M)
q.addColorStop(.75,C.D)
q.addColorStop(1,"rgba(90,20,5,0)")
g.fillStyle=q
g.fillRect(-60,-60,120,60)
glow(g,-11,-34,12,6,-.2,.7)}})}
B.rove=g=>{const R=BB.rng(20),K=pal(228,28,20,16),O=pal(14,78,40,30),E=pal(212,72,34,190,80,55)
legs(0,O,[[14,-34,40,-54,48,-84],[17,-10,52,-12,72,12],[16,2,46,28,60,64]],6.5,{thigh:.8})
feeler(0,O,[[13,-76],[21,-84],[25,-92],[30,-99],[35,-105],[41,-110],[47,-114]],1.9,2.4,{knob:0})
jaws(0,K,6,-85,1.15)
for(const s of[1,-1]){g.lineCap="round"
g.strokeStyle=K.K
g.lineWidth=2.4
g.beginPath()
g.moveTo(5*s,96)
g.quadraticCurveTo(12*s,104,11*s,116)
g.stroke()
g.strokeStyle=K.M
g.lineWidth=1
g.stroke()}const ws=[16,18.5,20,19.5,17,12],ys=[8,24,40,56,72,86]
for(let i=5;i>=0;i--){const w=ws[i],y=ys[i],c=3===i||4===i?K:5===i?O:i<2?O:K,h=5===i?14:19
part(g,mir([[0,y],[.9*w,y],[w,y+.4*h],[.93*w,y+h],[0,y+h+(5===i?3:1.5)]]),c,{shine:.75,deco:(g,w)=>pits(g,c,R,60,w,y,y+h,.5,.45)})
g.strokeStyle=c.L
g.lineWidth=.6
g.globalAlpha=.6
for(let j=-8;j<9;j++){g.beginPath()
g.moveTo(j*w/9,y+h-2)
g.lineTo(j*w/9+.15*j,y+h+3)
g.stroke()}g.globalAlpha=1}part(g,mir([[0,-24],[17,-25],[23,-16],[25,4],[22,17],[9,18],[0,13]]),E,{shine:.95,deco:(g,w)=>{pits(g,E,R,260,w,-24,18,.6,.5)
const q=g.createLinearGradient(0,-24,0,18)
q.addColorStop(0,"rgba(0,0,0,0)")
q.addColorStop(1,E.H)
g.globalAlpha=.55
g.fillStyle=q
g.fillRect(-30,-24,60,42)
g.globalAlpha=1},top:g=>seam(g,E,-25,16)})
part(g,mir([[0,-59],[14,-59],[21,-50],[20,-34],[12,-22],[0,-20]]),O,{shine:.95,deco:(g,w)=>pits(g,O,R,50,w,-59,-20,.7,.5)})
part(g,mir([[0,-90],[13,-89],[20,-78],[19,-65],[9,-57],[0,-56]]),K,{shine:.95,deco:(g,w)=>pits(g,K,R,90,w,-90,-56,.6,.5)})
eye(g,K,17,-79,4)}
const both=f=>{f(1)
f(-1)}
const el=(g,x,y,a,b,r,col,al=1)=>{g.globalAlpha=al
g.fillStyle=col
g.beginPath()
g.ellipse(x,y,a,b,r,0,TAU)
g.fill()
g.globalAlpha=1}
const ln=(g,P,col,w,al=1)=>{sm(g,P,false)
g.globalAlpha=al
g.strokeStyle=col
g.lineWidth=w
g.lineCap="round"
g.stroke()
g.globalAlpha=1}
const ridges=(g,C,w,y0,y1,n,lw=3)=>{for(let i=1;i<=n;i++)both(s=>{const f=i/(n+.6)*w*s,P=[[.75*f,y0+4],[.98*f,y0+.3*(y1-y0)],[.95*f,y0+.62*(y1-y0)],[.5*f,y1-8]]
ln(g,P,C.K,lw,.6)
ln(g,P.map(p=>[p[0]-.9,p[1]-.9]),C.L,.45*lw,.7)})}
const sheen=(g,w,y0,y1,cols,a=.6)=>{const q=g.createLinearGradient(0,y0,0,y1)
cols.forEach((c,i)=>q.addColorStop(i/(cols.length-1),c))
g.globalAlpha=a
g.fillStyle=q
g.fillRect(-w,y0,2*w,y1-y0)
g.globalAlpha=1}
const scut=(g,C,y,w=7,h=15)=>part(g,[[-w,y],[0,y-2],[w,y],[0,y+h]],C)
const headp=(g,C,R,w,y0,y1,e=4,ey)=>{if(VAR)VAR.head=1
part(g,mir([[0,y0],[.7*w,y0+1],[w,y0+.4*(y1-y0)],[.9*w,y1-3],[0,y1]]),C,{shine:.7,deco:(g,W)=>pits(g,C,R,60,w,y0,y1,.6,.5)})
if(VAR)VAR.head=0
eye(g,C,.88*w,ey??y0+.38*(y1-y0),e)}
B.violin=g=>{const R=BB.rng(31),C=pal(28,56,34,40),K=pal(22,50,20,30)
legs(0,K,[[10,-34,40,-56,52,-86],[14,-6,64,-12,88,14],[14,14,62,44,80,82]],5)
feeler(0,K,[[6,-104],[18,-112],[30,-116],[42,-114],[54,-108],[65,-99],[75,-88]],1.5,1.3,{knob:1})
part(g,mir([[0,-1],[20,-7],[42,6],[56,30],[52,58],[30,76],[8,72],[0,80]]),C,{shine:.35,deco:(g,w)=>{for(let i=0;i<60;i++){const a=i/60*TAU
ln(g,[[20*Math.cos(a),34+26*Math.sin(a)],[42*Math.cos(a+.08),34+38*Math.sin(a+.08)],[62*Math.cos(a+.1),34+52*Math.sin(a+.1)]],C.K,.8,.4)}pits(g,C,R,260,w,-6,80,.5,.4)
const q=g.createRadialGradient(0,30,4,0,30,34)
q.addColorStop(0,K.M)
q.addColorStop(.7,K.D)
q.addColorStop(1,"rgba(40,20,5,0)")
g.fillStyle=q
g.fillRect(-60,-10,120,92)
ridges(g,K,20,-4,70,2,2)},top:g=>seam(g,K,-4,80)})
part(g,mir([[0,-66],[6,-65],[10,-54],[24,-38],[17,-22],[8,-6],[0,-3]]),C,{shine:.6,deco:(g,w)=>{pits(g,C,R,110,w,-66,-3,.5,.5)
ln(g,[[0,-64],[0,-4]],C.K,1.3,.8)}})
part(g,mir([[0,-114],[7,-112],[9,-100],[6,-84],[5,-66],[0,-63]]),K,{shine:.8})
eye(g,K,8,-100,3.4)
jaws(0,K,2.5,-112,.8)}
B.tiger=g=>{const R=BB.rng(33),C=pal(142,72,32,52,75,82),K=pal(120,44,24,20,70,50)
legs(0,{...K,D:hsl(18,55,30),M:hsl(22,62,42)},[[13,-28,54,-58,68,-98],[19,-4,72,-20,98,22],[19,16,68,40,94,96]],4.8)
feeler(0,K,[[10,-74],[26,-88],[38,-98],[50,-106],[61,-116]],1.5,1.1)
jawG(9,-84,-3,-124,g=>{horn(g,{D:"#b9a878",L:"#fff6d8",M:"#e6d6a4",K:"#2c2210"},[[3,-82],[17,-88],[20,-102],[11,-118],[-3,-124],[8,-112],[10,-106],[3,-107],[10,-100],[8,-95],[2,-95],[7,-90]])})
part(g,mir([[0,-88],[12,-87],[17,-76],[13,-60],[0,-54]]),C,{shine:.7,deco:(g,w)=>pits(g,C,R,60,w,-88,-54,.6,.5)})
eye(g,C,18,-74,7)
part(g,mir([[0,-20],[17,-21],[25,-10],[28,18],[27,46],[16,68],[0,75]]),C,{shine:.6,deco:(g,w)=>{pits(g,C,R,520,w,-20,75,.55,.5)
both(s=>{ln(g,[[24*s,-8],[16*s,-5],[15*s,3],[21*s,5]],C.H,3.4)
ln(g,[[27*s,20],[17*s,22],[12*s,30],[7*s,33]],C.H,3.8)
ln(g,[[24*s,48],[15*s,50],[16*s,58],[8*s,64]],C.H,3.6)
el(g,9*s,10,2.6,2.6,0,C.H)})},top:g=>seam(g,C,-21,76)})
part(g,mir([[0,-59],[13,-59],[17,-50],[16,-32],[13,-20],[0,-18]]),C,{shine:.8,deco:(g,w)=>{sheen(g,w,-59,-18,[K.H,"rgba(0,0,0,0)",K.H],.6)
pits(g,C,R,80,w,-59,-18,.6,.5)}})}
B.giraffe=g=>{const R=BB.rng(36),C=pal(2,80,38,20),K=pal(230,16,17,20)
legs(0,K,[[12,-2,42,-22,52,-54],[24,20,58,14,74,40],[22,44,50,62,58,96]],6.5,{thigh:.85})
feeler(0,K,[[6,-88],[16,-93],[25,-99],[32,-103]],1.4,2.6)
part(g,mir([[0,-100],[6,-99],[9,-90],[7,-80],[5,-74],[0,-72]]),K,{shine:.8})
eye(g,K,8,-87,3)
jaws(0,K,2,-98,.5)
part(g,mir([[0,-75],[4,-74],[4,-66],[5.5,-57],[10,-47],[0,-44]]),K,{shine:.9,deco:(g,w)=>{for(let y=-72;y<-50;y+=5)ln(g,[[-9,y],[0,y+1.5],[9,y]],K.L,.7,.35)}})
part(g,mir([[0,6],[22,3],[34,14],[36,40],[30,62],[14,74],[0,75]]),C,{shine:.95,deco:(g,w)=>rows(g,C,w,5,74,6,.9),top:g=>seam(g,C,4,76)})
part(g,mir([[0,-51],[8,-50],[13,-32],[19,-8],[18,6],[0,10]]),K,{shine:.95,deco:(g,w)=>pits(g,K,R,90,w,-50,8,.6,.5)})}
B.burying=g=>{const R=BB.rng(39),C=pal(225,16,17,24,92,52),O=pal(24,90,48,30)
legs(0,C,[[26,-30,52,-46,58,-72],[34,2,64,-2,78,22],[30,32,58,48,66,82]],8.5,{thigh:.75})
feeler(0,C,[[12,-78],[23,-85],[31,-92]],1.6,1.6)
feeler(0,O,[[31,-92],[35,-97],[39,-102],[43,-107]],3.6,4.6)
jaws(0,C,6,-88,.8)
headp(g,C,R,18,-92,-54,4.4,-76)
el(g,0,-86,5,3.6,0,O.M)
for(let i=2;i>=0;i--)part(g,mir([[0,54+11*i],[25-6*i,54+11*i],[26-6.5*i,62+11*i],[19-5*i,69+11*i],[0,71+11*i]]),C,{shine:.6})
part(g,mir([[0,-16],[28,-16],[37,0],[39,34],[34,56],[14,58],[0,56]]),C,{shine:.95,deco:(g,w,a,b)=>{for(const[y,h]of[[-2,15],[34,13]]){const P=[]
for(let i=0;i<=12;i++)P.push([(i/6-1)*w*1.05,y+(i%2?3.5:-2.5)])
for(let i=12;i>=0;i--)P.push([(i/6-1)*w*1.05,y+h+(i%2?-3:3)])
sm(g,P)
g.fillStyle=O.M
g.fill()
g.strokeStyle=O.D
g.lineWidth=1
g.stroke()}pits(g,C,R,280,w,a,b,.6,.45)},top:g=>seam(g,C,-16,57)})
scut(g,C,-14,10,18)
part(g,mir([[0,-60],[20,-60],[33,-46],[33,-28],[20,-13],[0,-11]]),C,{shine:.95,deco:(g,w)=>{pits(g,C,R,130,w,-60,-12,.7,.5)
both(s=>{for(let i=0;i<60;i++)ln(g,[[s*(27+4*R()),32*R()-48],[s*(34+3*R()),32*R()-48]],O.L,.6,.6)})}})}
B.frog=g=>{const R=BB.rng(40),C=pal(292,70,32,160,85,48),K=pal(286,56,22,170)
legs(0,K,[[18,-32,44,-48,52,-74],[28,-2,56,-10,70,8]],6.5)
legG(22,36,g=>{const P=[[18,31],[40,24.5],[64,30],[80.5,46],[78,58],[61,53.5],[38,44],[20,42]]
g.save()
g.shadowColor="rgba(0,0,0,.6)"
g.shadowBlur=20
sm(g,P)
const q=g.createLinearGradient(30,18,56,60);[[0,K.M],[.25,C.L],[.45,C.M],[.75,C.D],[1,K.K]].forEach(v=>q.addColorStop(...v))
g.fillStyle=q
g.fill()
g.restore()
sm(g,P)
g.strokeStyle=K.K
g.lineWidth=1.3
g.stroke()
limb(g,79,54,58,96,4,2.6)
g.fillStyle=K.D
g.fill()
g.stroke()
ln(g,[[77,56],[58,94]],C.L,1.2,.6)
ln(g,[[58,96],[52,108],[56,112]],K.K,2.2)
for(let i=1;i<6;i++){const x=79-21*i/6,y=54+42*i/6
ln(g,[[x-3,y-1],[x-8,y+2]],K.K,1.3)}})
feeler(0,K,[[9,-76],[18,-85],[25,-93],[31,-102],[36,-111]],1.8,2.4,{knob:1})
jaws(0,K,4,-80,.5)
headp(g,K,R,14,-84,-54,4)
part(g,mir([[0,-22],[24,-23],[34,-8],[35,20],[27,52],[12,72],[0,76]]),C,{shine:1,deco:(g,w,a,b)=>{sheen(g,w,a,b,[C.H,"rgba(0,0,0,0)",hsl(20,90,50),C.H],.5)
pits(g,C,R,260,w,a,b,.6,.45)},top:g=>seam(g,C,-23,77)})
part(g,mir([[0,-58],[14,-58],[20,-50],[17,-36],[18,-22],[0,-19]]),C,{shine:1,deco:(g,w)=>{sheen(g,w,-58,-19,["rgba(0,0,0,0)",C.H],.5)
pits(g,C,R,60,w,-58,-20,.6,.5)}})}
B.harle=g=>{const R=BB.rng(41),C=pal(30,16,17,8,78,48),K=pal(24,20,15,8,70,50),Y=hsl(66,34,62)
legs(0,{...K,H:hsl(10,76,46)},[[26,-34,68,-58,61,-106],[34,4,64,0,76,24],[32,34,54,52,58,80]],7.5,{band:1,type:"long"})
feeler(0,{...K,H:"#c9b79a"},[[8,-74],[18,-90],[28,-100],[40,-104],[56,-102],[74,-94],[92,-80],[104,-60],[110,-36]],2,1.2,{band:1,knob:1})
jaws(0,K,5,-76,.7)
headp(g,K,R,15,-82,-50,4.2,-68)
part(g,mir([[0,-18],[26,-20],[38,-10],[37,20],[30,54],[14,76],[0,78]]),C,{shine:.35,deco:(g,w,a,b)=>{both(s=>{const bl=(P,c)=>{sm(g,P.map(p=>[p[0]*s,p[1]]))
g.fillStyle=c
g.fill()}
bl([[4,-14],[16,-18],[22,-6],[13,6],[5,2]],C.H)
bl([[36,2],[26,6],[14,18],[4,20],[6,28],[20,27],[36,18]],Y)
bl([[36,24],[25,32],[14,38],[17,47],[33,42]],C.H)
bl([[4,44],[12,50],[24,53],[20,62],[8,60]],Y)
bl([[4,66],[13,66],[9,75],[3,76]],C.H)
bl([[26,-14],[34,-8],[33,-2],[26,-5]],Y)})
pits(g,C,R,520,w,a,b,.5,.45)},top:g=>seam(g,C,-20,79)})
part(g,mir([[0,-56],[18,-56],[24,-46],[36,-37],[25,-29],[22,-18],[0,-17]]),C,{shine:.5,deco:(g,w)=>{both(s=>{ln(g,[[6*s,-56],[9*s,-38],[5*s,-18]],C.H,4.5,.9)
ln(g,[[17*s,-54],[18*s,-38],[16*s,-20]],Y,3,.8)})
pits(g,C,R,110,w,-56,-18,.6,.5)}})}
B.fog=g=>{const R=BB.rng(42),C=pal(215,14,18,40),K=pal(18,30,18,40)
legs(0,K,[[20,-24,56,-62,66,-104],[34,4,82,-14,104,34],[32,36,72,44,92,104]],5.2)
feeler(0,K,[[9,-66],[18,-74],[26,-82],[33,-90],[38,-98]],2,2,{knob:1})
jaws(0,K,4,-70,.45)
headp(g,K,R,14,-74,-44,3.4)
part(g,mir([[0,-16],[24,-17],[42,0],[48,26],[40,54],[18,73],[0,77]]),C,{shine:.7,deco:(g,w)=>{pits(g,C,R,220,w,-16,76,.6,.4)
for(let r=0;r<7;r++)both(s=>{for(let i=0;i<4;i++){const y=12*r-7+i%2*5,v=(y+16)/93,m=w*Math.pow(Math.max(0,Math.sin(Math.PI*(.82*v+.13))),.6),x=s*(i+.75)/4.2*m,q=2.6+(7*r+3*i)%5*.45
if(v>.95)continue
el(g,x+1.3,y+1.8,q+1,q+.8,0,"#000",.7)
const G=g.createRadialGradient(x-.4*q,y-.4*q,0,x,y,q)
G.addColorStop(0,"#fff")
G.addColorStop(.55,"#e2e6e8")
G.addColorStop(1,"#8b959c")
el(g,x,y,q,q,0,G)}})},top:g=>seam(g,C,-17,78)})
part(g,mir([[0,-49],[17,-49],[26,-38],[27,-24],[20,-12],[0,-11]]),C,{shine:.7,deco:(g,w)=>{pits(g,C,R,130,w,-49,-12,.9,.55)
both(s=>el(g,20*s,-28,3.4,7,-.1*s,"#dfe4e6",.85))}})}
const spike=(g,C,x,y,a,l,w=1.6)=>{g.beginPath()
g.moveTo(x-Math.sin(a)*w,y+Math.cos(a)*w)
g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l)
g.lineTo(x+Math.sin(a)*w,y-Math.cos(a)*w)
g.closePath()
g.fillStyle=C.D
g.fill()
g.strokeStyle=C.K
g.lineWidth=.7
g.stroke()}
const hair=(g,R,w,a,b,n,l,col,al=.5)=>{for(let i=0;i<n;i++){const x=(2*R()-1)*w,y=a+R()*(b-a)
ln(g,[[x,y],[x+1.5*(R()-.5),y+l]],col,.5,al)}}
B.darwin=g=>{const R=BB.rng(51),C=pal(16,66,32,140,70,40),K=pal(130,46,26,320,60,50)
legs(0,K,[[24,-6,56,-24,70,-54],[30,18,66,14,86,38],[28,42,58,58,70,92]],6)
feeler(0,K,[[14,-36],[32,-48],[48,-54],[58,-50]],1.6,2.8)
jawG(8,-45,2,-129,g=>{horn(g,K,[[4,-40],[14,-46],[22,-70],[23,-96],[16,-118],[5,-130],[2,-128],[10,-114],[14,-96],[13,-90],[8,-88],[13,-84],[12,-72],[7,-70],[11,-66],[6,-54],[-1,-46]])})
headp(g,K,R,18,-52,-24,4,-40)
part(g,mir([[0,4],[22,3],[30,14],[30,40],[22,66],[8,80],[0,82]]),C,{shine:.95,deco:(g,w,a,b)=>{sheen(g,w,a,b,[K.M,"rgba(0,0,0,0)",C.H],.5)
pits(g,C,R,220,w,a,b,.5,.4)},top:g=>seam(g,C,3,83)})
part(g,mir([[0,-30],[20,-31],[36,-14],[28,-4],[24,6],[0,8]]),K,{shine:.95,deco:(g,w,a,b)=>{sheen(g,w,a,b,[K.H,"rgba(0,0,0,0)",hsl(40,80,45)],.45)
pits(g,K,R,120,w,a,b,.6,.45)}})}
B.sabre=g=>{const R=BB.rng(57),C=pal(32,60,40,24,54,16),K=pal(20,50,18,34,60,56)
legs(0,K,[[28,-14,58,-32,70,-60],[34,16,68,14,88,40],[30,40,58,60,70,94]],7,{type:"long"})
feeler(0,K,[[14,-48],[32,-62],[46,-70],[60,-72],[74,-66],[86,-54],[95,-38]],2,1.2)
jawG(8,-57,4,-134,g=>{horn(g,K,[[3,-52],[13,-58],[19,-80],[18,-104],[10,-126],[4,-134],[6,-122],[9,-108],[4,-106],[10,-100],[5,-97],[11,-91],[5,-88],[11,-82],[5,-78],[10,-73],[3,-68],[7,-62],[0,-56]])
})
part(g,mir([[0,-64],[14,-63],[18,-50],[17,-34],[0,-30]]),K,{shine:.7,deco:(g,w)=>{both(s=>ln(g,[[8*s,-62],[7*s,-34]],K.H,3,.8))
pits(g,K,R,60,w,-64,-32,.6,.5)}})
eye(g,K,15.5,-54,4)
part(g,mir([[0,-2],[26,-4],[36,8],[36,40],[30,68],[14,86],[0,88]]),C,{shine:.5,deco:(g,w,a,b)=>{both(s=>{for(let i=0;i<13;i++){const y=7*i-2,o=5+5*i%4*3
ln(g,[[o*s,y],[(o+6)*s,y+5],[(o+3)*s,y+11]],C.H,3.4,.95)
ln(g,[[(o+13)*s,y-2],[(o+16)*s,y+5],[(o+12)*s,y+9]],C.H,2.6,.9)}ln(g,[[31*s,0],[33*s,40],[24*s,76]],C.H,3,.8)})
pits(g,C,R,360,w,a,b,.5,.4)},top:g=>seam(g,K,-4,89)})
both(s=>{for(let i=0;i<7;i++)spike(g,K,(24+6*Math.sin(i/6*Math.PI))*s,5*i-32,s>0?.05*i-.15:Math.PI+.15-.05*i,8+i%3*2)})
part(g,mir([[0,-38],[22,-37],[31,-24],[30,-8],[22,1],[0,3]]),K,{shine:.6,deco:(g,w)=>{pits(g,K,R,150,w,-38,2,.7,.5)
both(s=>{ln(g,[[9*s,-37],[11*s,-18],[8*s,0]],K.H,3.4,.85)
ln(g,[[21*s,-34],[23*s,-18],[18*s,-2]],K.H,2.6,.7)})}})}
B.tuft=g=>{const R=BB.rng(64),C=pal(26,74,44,22),K=pal(230,14,15,28,80,48)
legs(0,K,[[20,-26,48,-42,56,-70],[28,4,60,0,76,24],[26,32,54,50,62,82]],7,{type:"long"})
feeler(0,{...K,H:K.H},[[9,-66],[20,-82],[32,-94],[46,-102],[60,-103],[74,-97],[86,-85],[94,-69],[98,-50],[100,-32]],2.2,1.3,{band:1})
for(const[x,y,r]of[[46,-102,10],[74,-97,8]])tip(x,y,(g,s)=>{const R=BB.rng(3*x+s)
for(let i=0;i<170;i++){const a=R()*TAU,q=r*(.5+.6*R())
ln(g,[[x*s,y],[x*s+Math.cos(a)*q,y+Math.sin(a)*q]],R()<.75?K.K:K.L,.8,.8)}})
jaws(0,K,5,-74,.65)
headp(g,K,R,15,-80,-46,4.4,-64)
part(g,mir([[0,-16],[25,-18],[33,-6],[32,26],[26,58],[13,76],[0,79]]),K,{shine:.5,deco:(g,w,a,b)=>{
[[8,-8,6,5],[23,-7,7,6],[15,8,7,6],[28,14,5,7],[6,22,5,7],[18,27,7,7],[28,36,4,7],[8,42,6,7],[20,47,6,6],[7,60,5,6],[16,64,5,5],[5,73,3,3]].forEach(v=>both(s=>{el(g,v[0]*s,v[1],v[2],v[3],0,C.M)}))
hair(g,R,w,a,b,900,2.4,C.L,.35)
pits(g,K,R,200,w,a,b,.5,.4)},top:g=>seam(g,K,-18,80)})
part(g,mir([[0,-50],[16,-50],[21,-42],[32,-34],[22,-26],[20,-16],[0,-15]]),K,{shine:.6,deco:(g,w)=>{both(s=>{ln(g,[[9*s,-50],[10*s,-16]],C.M,5)
ln(g,[[20*s,-48],[20*s,-16]],C.M,3)})
hair(g,R,w,-50,-17,160,2.2,C.L,.4)}})}
B.brent=g=>{const R=BB.rng(73),C=pal(16,58,27,38,84,52),K=pal(12,50,18,38)
legs(0,K,[[7,-46,32,-60,40,-82],[8,4,34,0,46,18],[8,20,32,38,38,60]],5.6,{type:"weevil"})
feeler(0,K,[[3,-104],[12,-109],[20,-115],[27,-121],[33,-128]],2,2,{knob:1})
jaws(0,K,2,-131,.75)
part(g,mir([[0,-133],[4.5,-131],[4,-120],[3.2,-106],[3.4,-92],[0,-86]]),K,{shine:.9})
part(g,mir([[0,-94],[5,-93],[7.5,-86],[6,-76],[0,-73]]),K,{shine:.8})
eye(g,K,6,-86,2.4)
part(g,mir([[0,-16],[9,-17],[11,-8],[11,50],[10,90],[7,116],[4,122],[0,117]]),C,{shine:.6,deco:(g,w,a,b)=>{ridges(g,K,w,a,b,2,1.4)
for(const y of[2,28,54,80])both(s=>{g.strokeStyle=C.H
g.lineWidth=2.6
g.lineCap="round"
g.beginPath()
g.moveTo(5*s,y-6)
g.lineTo(5*s,y+7)
g.stroke()})},top:g=>seam(g,K,-17,118)})
part(g,mir([[0,-77],[5,-76],[8,-60],[10,-38],[8,-20],[0,-14]]),C,{shine:.95,deco:(g,w)=>{pits(g,C,R,40,w,-76,-16,.5,.4)
ln(g,[[0,-56],[0,-16]],K.K,1.2,.7)}})}
B.notox=g=>{const R=BB.rng(75),C=pal(28,72,46,20,40,10),K=pal(22,66,34,20)
legs(0,K,[[10,-36,38,-54,46,-80],[18,6,50,0,66,20],[18,26,48,44,56,74]],4.6,{thigh:.95})
feeler(0,K,[[9,-78],[21,-86],[32,-94],[43,-101],[54,-106],[65,-109]],2,2.8)
jaws(0,K,3,-88,.4)
part(g,mir([[0,-94],[11,-92],[16,-80],[13,-68],[0,-63]]),K,{shine:.8,deco:g=>hair(g,R,15,-94,-66,60,2.4,C.L)})
eye(g,K,14,-81,4)
part(g,mir([[0,-31],[4,-31],[5,-22],[0,-16]]),K)
part(g,mir([[0,-20],[14,-21],[22,-9],[27,24],[24,58],[13,78],[0,83]]),C,{shine:.6,deco:(g,w,a,b)=>{both(s=>{el(g,13*s,-4,6.5,8.5,.3*s,C.H)
el(g,20*s,18,5,5,0,C.H)})
sm(g,[[-30,36],[-12,42],[0,34],[12,42],[30,36],[30,52],[0,54],[-30,52]])
g.fillStyle=C.H
g.fill()
ln(g,[[0,-20],[0,42]],C.H,4)
hair(g,R,w,a,b,700,3,C.L,.4)},top:g=>seam(g,K,-21,84)})
part(g,mir([[0,-66],[13,-64],[20,-51],[17,-36],[8,-28],[0,-27]]),C,{shine:.85,deco:g=>hair(g,R,19,-64,-30,120,2.6,C.L,.45)})
horn(g,K,[[-3.6,-50],[-4.2,-66],[-3.6,-84],[-5.2,-90],[-3.6,-95],[-4.7,-101],[-2.6,-105],[-2.1,-111],[0,-114],[2.1,-111],[2.6,-105],[4.7,-101],[3.6,-95],[5.2,-90],[3.6,-84],[4.2,-66],[3.6,-50],[0,-46]])
}
B.cucuj=g=>{const R=BB.rng(77),C=pal(358,82,40,12),K=pal(230,12,13,12)
legs(0,K,[[20,-26,44,-40,50,-62],[24,2,48,2,58,20],[24,28,46,44,50,64]],6,{thigh:.85})
feeler(0,K,[[17,-84],[27,-91],[36,-98],[44,-106],[51,-115],[56,-125]],3.4,2.8,{knob:1})
jaws(0,K,5,-90,.75)
part(g,mir([[0,-22],[20,-24],[25,-18],[25,30],[25,72],[18,88],[0,92]]),C,{shine:.25,deco:(g,w,a,b)=>{both(s=>{g.fillStyle=C.K
g.globalAlpha=.45
sm(g,[[5*s,-18],[17*s,-20],[19*s,30],[17*s,74],[5*s,82]])
g.fill()
g.globalAlpha=1
ln(g,[[20*s,-20],[21*s,30],[19*s,80]],C.L,1.6,.8)
ln(g,[[22*s,-20],[23*s,30],[21*s,80]],C.K,1.4,.6)})
pits(g,C,R,420,w,a,b,.55,.5)},top:g=>seam(g,C,-24,92)})
part(g,mir([[0,-56],[17,-56],[26,-48],[23,-42],[25,-36],[20,-31],[19,-24],[0,-22]]),C,{shine:.35,deco:(g,w)=>{both(s=>el(g,9*s,-39,4,12,0,C.K,.55))
pits(g,C,R,110,w,-56,-24,.7,.5)}})
part(g,mir([[0,-92],[13,-91],[20,-80],[35,-68],[34,-59],[22,-54],[0,-53]]),C,{shine:.45,deco:(g,w)=>{ln(g,[[-14,-86],[-6,-70],[0,-66],[6,-70],[14,-86]],C.K,1.6,.6)
both(s=>el(g,24*s,-66,6,4,.4*s,C.L,.35))
pits(g,C,R,120,w,-92,-54,.7,.5)}})
eye(g,K,19,-80,3.2)}
B.ant=g=>{const R=BB.rng(92),C=pal(12,72,33,34),G=pal(24,54,18,34,84,54)
legs(0,C,[[18,-40,52,-62,60,-98],[12,-14,66,-20,98,27],[10,-3,62,40,90,106]],5.2,{thigh:.85})
feeler(0,C,[[17,-98],[26,-106],[35,-112],[45,-115],[55,-115],[64,-111],[72,-104],[80,-96]],2,2.6)
jaws(0,G,5,-105,.62)
part(g,mir([[0,17],[15,18],[31,34],[40,60],[35,88],[19,112],[0,121]]),G,{shine:.8,deco:(g,w,a,b)=>{sm(g,[[-44,44],[-22,50],[0,51],[22,50],[44,44],[44,60],[22,65],[0,66],[-22,65],[-44,60]])
g.fillStyle=G.H
g.fill()
pits(g,G,R,160,w,a,b,.6,.4)
hair(g,R,w,a,b,150,6,C.L,.55)},top:g=>seam(g,C,17,121)})
part(g,mir([[0,-4],[6,-4],[6,6],[10,18],[0,20]]),C,{shine:.7})
part(g,mir([[0,-58],[13,-57],[23,-44],[21,-26],[11,-9],[7,0],[0,2]]),C,{shine:.8,deco:(g,w)=>pits(g,C,R,60,w,-57,0,.7,.5)})
part(g,mir([[0,-108],[14,-107],[22,-95],[21,-78],[11,-62],[6,-54],[0,-53]]),C,{shine:.8,deco:(g,w)=>pits(g,C,R,60,w,-107,-55,.7,.5)})
eye(g,C,18.5,-89,4.4)}
B.hister=g=>{const R=BB.rng(93),C=pal(222,18,16,8,90,50)
legs(0,C,[[58,-52,76,-58,73,-84],[64,14,90,10,98,38],[56,64,80,78,78,106]],10)
feeler(0,C,[[18,-84],[26,-92],[34,-99]],1.8,1.8)
tip(34,-99,(g,s)=>{el(g,36*s,-101,7,6.4,0,C.K)
el(g,35*s,-102.5,3,2.4,0,C.L,.6)})
jaws(0,C,6,-88,1.15)
part(g,mir([[0,-92],[16,-92],[21,-82],[21,-66],[0,-60]]),C,{shine:.9})
eye(g,C,18,-77,3.6)
part(g,mir([[0,58],[46,60],[41,78],[22,95],[0,97]]),C,{shine:.6,deco:(g,w)=>{pits(g,C,R,60,w,60,96,.7,.5)
ln(g,[[-44,72],[0,79],[44,72]],C.K,1.4,.8)}})
part(g,mir([[0,-15],[40,-16],[67,-14],[69,20],[67,58],[62,66],[30,67],[0,67]]),C,{shine:.95,deco:(g,w)=>{both(s=>{
sm(g,[[22,-4],[32,-8],[52,-8],[61,-2],[61,14],[52,22],[40,22],[41,34],[45,46],[33,45],[22,36],[21,14]].map(p=>[p[0]*s,p[1]]),true,.13)
g.fillStyle=C.H
g.fill()
for(let i=0;i<4;i++)ln(g,[[(27+11*i)*s,-15],[(30+10.5*i)*s,18],[(24+11*i)*s,64]],C.K,1.7,.9)})
pits(g,C,R,70,w,-14,66,.5,.4)},top:g=>seam(g,C,-15,66)})
part(g,mir([[0,-61],[20,-64],[37,-70],[54,-58],[66,-32],[69,-14],[34,-13],[0,-13]]),C,{shine:1,deco:(g,w)=>{both(s=>ln(g,[[36*s,-66],[52*s,-50],[62*s,-18]],C.K,1.6,.9))
pits(g,C,R,60,w,-64,-15,.5,.4)}})}
B.scarites=g=>{g.translate(0,-9)
REC.oy=-9
const R=BB.rng(97),C=pal(192,44,19,20),K=pal(206,38,15,20),L1=pal(208,30,28,20),L2=pal(208,32,26,20)
legs(0,K,[[14,13,43,14,66,36],[22,50,53,60,68,102]],6)
legG(22,-27,g=>horn(g,L1,[[24,-18.8],[34.1,-26],[40.6,-34.6],[44.9,-41.8],[55.7,-44.7],[49.2,-48.3],[58.6,-54.8],[49.2,-55.5],[55,-66.3],[45.6,-60.6],[42,-68.5],[39.1,-54.8],[32.6,-43.3],[23.3,-33.2]]))
feeler(0,K,[[17,-65],[26,-71],[34,-78],[41,-85],[47,-92]],1.8,2,{knob:1})
jawG(9,-72,6,-103,g=>horn(g,L2,[[3,-69],[15,-72],[22,-83],[19,-95],[6,-103],[11,-93],[10,-85],[14,-80],[6,-81],[2,-76]]))
part(g,mir([[0,-73],[14,-73],[20,-67],[20,-54],[14,-46],[0,-44]]),K,{shine:.8,deco:(g,w)=>{pits(g,K,R,70,w,-72,-46,.6,.45)
both(s=>ln(g,[[8*s,-70],[7*s,-58]],K.K,2,.8))}})
eye(g,K,19,-59,3)
part(g,mir([[0,-8],[7,-8],[7,12],[0,15]]),K)
part(g,mir([[0,10],[17,10],[26,17],[28,50],[26,90],[17,113],[0,120]]),C,{shine:.8,deco:(g,w,a,b)=>ridges(g,C,w,a,b,5,1.5),top:g=>seam(g,C,10,119)})
part(g,mir([[0,-47],[18,-47],[27,-40],[28,-25],[19,-11],[8,-3],[0,-2]]),C,{shine:.95,deco:(g,w)=>{ln(g,[[0,-45],[0,-4]],C.K,1.4,.8)
pits(g,C,R,60,w,-45,-6,.5,.4)}})}
B.hypo=g=>{const R=BB.rng(99),C=pal(346,34,20,340),K=pal(346,28,14,340)
legs(0,K,[[33,-62,46,-52,52,-86],[36,-4,58,-6,76,24]],6)
legG(24,40,g=>{limb(g,77,46,65,98,5.4,4)
g.fillStyle=K.D
g.fill()
g.strokeStyle=K.K
g.lineWidth=1.3
g.stroke()
for(let i=0;i<6;i++)for(const z of[1,-1])spike(g,K,76-2.1*i+4*z,50+9*i,z>0?.5:Math.PI-.7,6,1.5)
ln(g,[[75,52],[66,92]],C.L,1.3,.6)
ln(g,[[64,99],[60,107],[62,113],[66,118]],K.K,3)
const P=[[22,30],[44,21],[62,20],[78,32],[82,46],[72,54],[48,52],[24,50]]
g.save()
g.shadowColor="rgba(0,0,0,.6)"
g.shadowBlur=20
sm(g,P)
const q=g.createLinearGradient(40,18,52,56);[[0,C.D],[.25,C.L],[.45,C.M],[.75,C.D],[1,C.K]].forEach(v=>q.addColorStop(...v))
g.fillStyle=q
g.fill()
g.restore()
sm(g,P)
g.strokeStyle=K.K
g.lineWidth=1.3
g.stroke()})
feeler(0,K,[[12,-92],[19,-98],[26,-103],[33,-108]],2,2.6,{knob:1})
jaws(0,K,4,-105,.62)
part(g,mir([[0,16],[23,18],[28,32],[27,54],[17,76],[7,87],[0,89]]),C,{shine:.6,deco:(g,w)=>pits(g,C,R,420,w,18,88,.7,.55),top:g=>seam(g,C,18,88)})
part(g,mir([[0,-109],[10,-108],[14,-98],[13,-86],[0,-80]]),K,{shine:.7,deco:(g,w)=>pits(g,K,R,40,w,-108,-84,.5,.5)})
eye(g,K,13,-94,3.2)
part(g,mir([[0,-87],[21,-87],[34,-70],[41,-38],[38,-4],[27,19],[14,24],[0,25]]),C,{shine:.95,deco:(g,w)=>{ln(g,[[0,-85],[0,24]],C.K,1.2,.6)
both(s=>ln(g,[[26*s,-76],[35*s,-40],[32*s,2]],C.K,1.2,.6))
pits(g,C,R,200,w,-86,24,.5,.45)}})}
B.n07=g=>{const R=BB.rng(32),C=pal(268,50,27,310,70,48),K=pal(262,34,19,300)
legs(0,K,[[10,-34,44,-60,58,-98],[16,-4,62,-16,88,14],[18,18,56,44,76,92]],5.6)
feeler(0,K,[[7,-104],[20,-116],[34,-122],[50,-120],[64,-112],[76,-100]],1.7,1.2)
jawG(5,-112,3,-134,g=>horn(g,K,[[2,-110],[8,-114],[9,-126],[3,-134],[5,-122],[1,-112]]))
part(g,mir([[0,-114],[8,-112],[9,-98],[7,-78],[8,-66],[0,-62]]),K,{shine:.7})
eye(g,K,8.5,-96,3.4)
const E=mir([[0,-24],[12,-24],[24,-4],[30,26],[26,54],[14,78],[8,96],[6,124],[2,100],[0,90]])
part(g,E,C,{shine:.7,deco:(g,w,a,b)=>{sheen(g,w,a,b,[C.H,"rgba(0,0,0,0)",C.H],.4)
for(let i=1;i<4;i++)both(s=>{for(let j=0;j<12;j++){const y=8*j-16,v=(y+24)/116,x=s*i/3.7*28*Math.pow(Math.max(0,Math.sin(Math.PI*(.84*v+.1))),.8)
el(g,x+.7,y+1,2,3,0,C.K,.8)
el(g,x,y,1.5,2.4,0,C.M)
el(g,x-.5,y-.8,.6,1.1,0,C.L)}})
sm(g,E)
g.strokeStyle=C.H
g.lineWidth=4
g.globalAlpha=.7
g.stroke()
g.globalAlpha=1},top:g=>seam(g,C,-24,90)})
part(g,mir([[0,-68],[9,-68],[14,-54],[13,-38],[10,-24],[0,-21]]),C,{shine:.8,deco:(g,w)=>pits(g,C,R,80,w,-68,-22,.6,.5)})}
pal(44,52,40,26,60,46),pal(38,46,25,26)
function vzor(g,L,P,C){
const half=P.slice(0,Math.max(...P.map((p,i)=>Math.abs(p[0])<.01&&i<.6*P.length?i:0))+1),H=half.length>2?half:P,a=H[0][1],b=H[H.length-1][1],R=BB.rng(77),yy=P.map(p=>p[1]),t0=Math.min(...yy),t1=Math.max(...yy)
const hw=y=>{let m=0
for(let i=0;i<H.length-1;i++){const p=H[i],q=H[i+1],lo=Math.min(p[1],q[1]),hi=Math.max(p[1],q[1])
if(y>=lo-.01&&y<=hi+.01)m=Math.max(m,hi-lo<.1?Math.max(p[0],q[0]):p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]))}return m}
const W=Math.max(...H.map(p=>p[0])),Y=v=>a+(b-a)*v,X=(u,v)=>u*hw(Y(Math.max(.02,Math.min(.98,v)))),along=(u,v0=0,v1=1)=>Array.from({length:13},(_,i)=>{
const v=v0+(v1-v0)*i/12,k=Math.max(hw(Y(Math.max(.06,Math.min(.94,v)))),.12*W)
return[u*k,Y(v)]})
const blob=(x,y,r,c,al=1)=>{const Q=[],f=6*R()
for(let i=0;i<8;i++){const t=i/8*TAU+f,q=r*(.62+.65*R())
Q.push([x+Math.cos(t)*q*1.1,y+Math.sin(t)*q])}both(s=>{sm(g,Q.map(p=>[p[0]*s,p[1]]))
g.globalAlpha=al
g.fillStyle=c
g.fill()
g.globalAlpha=1})}
const edge=(v,amp,n)=>{const Q=[]
for(let i=0;i<=2*n;i++)Q.push([(i/n-1)*(W+4),Y(v)+(i%2?amp:-amp)])
return Q}
const F={tint:(cs,al=.6)=>sheen(g,W+4,t0,t1,cs,al),irid:(cs,al=.6)=>{const q=g.createLinearGradient(-W,t0,W,t0+.35*(t1-t0))
cs.forEach((c,i)=>q.addColorStop(i/(cs.length-1),c))
g.globalAlpha=al
g.fillStyle=q
g.fillRect(-W-4,t0,2*W+8,t1-t0)
g.globalAlpha=1},bands:(c,L,amp=2.5,n=6,line)=>{for(const[v,h]of L){g.beginPath()
const A=edge(v,amp,n),B=edge(v+h,amp,n).reverse()
sm(g,A.concat(B),true,.15)
g.fillStyle=c
g.fill()
if(line){g.strokeStyle=line
g.lineWidth=1.1
g.stroke()}}},vit:(c,us,lw=3,v0=0,v1=1)=>{for(const u of us)both(s=>ln(g,along(u*s,v0,v1),c,lw,.95))},dash:(c,us,n=6,lw=3)=>{us.forEach((u,j)=>{for(let i=0;i<n;i++){const v=.06+(i+j%2*.4)/n*.88
both(s=>ln(g,along(u*s,v,Math.min(.97,v+.55/n)).filter((_,k)=>k%4===0),c,lw,.95))}})},spots:(c,L,ring)=>{for(const[u,v,rx,ry=rx,r=0]of L)(0===u?f=>f(1):both)(s=>{
if(ring)el(g,X(u,v)*s,Y(v),rx+1.6,ry+1.6,r*s,ring)
el(g,X(u,v)*s,Y(v),rx,ry,r*s,c)})},blot:(c,n=20,r0=2,r1=5,al=.92)=>{for(let i=0;i<n;i++){const v=.03+.94*R(),u=.95*R()
blob(X(u,v),Y(v),r0+R()*(r1-r0),c,al)}},mar:(c,n=60,k=1,al=.85)=>{for(let i=0;i<n;i++){const v=R(),u=R()
let x=X(u,v),y=Y(v)
const Q=[[x,y]]
for(let j=0;j<4;j++){x+=9*(R()-.5)*k
y+=7*(R()-.35)*k
Q.push([x,y])}both(s=>ln(g,Q.map(p=>[p[0]*s,p[1]]),c,(1+2.2*R())*k,al))}},fleck:(c,n=300,r=1,al=.7)=>{for(let i=0;i<n;i++)el(g,(2*R()-1)*W,t0+R()*(t1-t0),r*(.6+.8*R()),r*(.5+.5*R()),3*R(),c,al)},
rim:(c,lw=8,al=.95)=>{sm(g,P)
g.strokeStyle=c
g.globalAlpha=al
g.lineWidth=lw
g.stroke()
g.globalAlpha=1},sut:(c,lw=4,v0=0,v1=1)=>{g.fillStyle=c
const h=lw/2
sm(g,[[.6*-h,Y(v0)],[.6*h,Y(v0)],[h,Y((v0+v1)/2)],[.4*h,Y(v1)],[.4*-h,Y(v1)],[-h,Y((v0+v1)/2)]])
g.fill()},tip:(c,v=.75,amp=3,n=4)=>{const A=edge(v,amp,n)
sm(g,A.concat([[W+4,t1+4],[-W-4,t1+4]]),true,.13)
g.fillStyle=c
g.fill()},base:(c,v=.25,amp=3,n=4)=>{const A=edge(v,amp,n)
sm(g,A.concat([[W+4,t0-4],[-W-4,t0-4]]),true,.13)
g.fillStyle=c
g.fill()},net:(c,n=5,m=16,lw=1.3,al=.8)=>{for(let i=0;i<=n;i++)both(s=>ln(g,along(i/n*.97*s),c,lw,al))
for(let j=1;j<m;j++){const y=Y(j/m)
ln(g,[[-W,y+1.5],[0,y-1],[W,y+1.5]],c,.8*lw,.8*al)}},chev:(c,L,lw=4)=>{for(const[v,d]of L)both(s=>ln(g,[[0,Y(v)],[.5*W*s,Y(v+.55*d)],[1.05*W*s,Y(v+d)]],c,lw,.95))},moon:(c,L,lw=3.4)=>{
for(const[u,v,k]of L)both(s=>{const x=X(u,v),y=Y(v)
ln(g,[[x*s,y-.8*k],[(x-.75*k)*s,y-.35*k],[(x-.75*k)*s,y+.4*k],[(x+.1*k)*s,y+.8*k]],c,lw)})},worm:(c,n=16,lw=2,al=.95)=>{for(let i=0;i<n;i++){const v=.05+.9*(i+.5)/n,u=.15+.618*i%1*.75
let x=X(u,v),y=Y(v),t=6*R()
const Q=[[x,y]]
for(let j=0;j<5;j++){t+=2.6*(R()-.5)
x+=4.2*Math.cos(t)
y+=4.2*Math.sin(t)
Q.push([Math.max(1.5,x),y])}both(s=>ln(g,Q.map(p=>[p[0]*s,p[1]]),c,lw,al))}},feye:(ring="#c4c4ba",c="#0f1113")=>both(s=>{el(g,13*s,-55,7.6,10,.1*s,ring,.85)
el(g,13*s,-55,6.2,8.4,.1*s,c,.95)
glow(g,13*s-2,-58,2.4,3,0,.3)}),knob:(c,n=5,r=2.4,m=9)=>{for(let j=0;j<m;j++)for(let i=0;i<n;i++){const v=.06+(j+i%2*.5)/m*.88,u=(i+.7)/(n+.1)
both(s=>{const x=X(u,v)*s,y=Y(v)
el(g,x+1,y+1.4,r+.7,r+.6,0,"#000",.6)
el(g,x,y,r,r,0,c)
el(g,x-.3*r,y-.35*r,.4*r,.35*r,0,"#fff",.55)})}},rows:(n=7,r=.8)=>rows(g,C,W,a,b,n,r),rid:(n=4,lw=2)=>ridges(g,C,W,a,b,n,lw),pits:(n=220,r=.55)=>pits(g,C,R,n,W,t0,t1,r,.45),
hair:(c,n=500,l=2.6,al=.45)=>hair(g,R,W,t0,t1,n,l,c,al)}
for(const[k,...q]of L)F[k](...q)}
const IDS=["horn","long","weevil","tort","rove","violin","n07","tiger","goliath","scarab","giraffe","m12","click","burying","frog","harle","fog","fan","m19","trilo","darwin","m22","diver","cardinal","oil","check","sabre","hispa","n29","net","iron","fork","fire","tuft","paddle","hammer","ant","hister","gib","brent","spiketail","acromis","scarites","ips","hypo","notox","cucuj","sisy","blaps"]
BB.record=(i,g,v,mask)=>{VAR=v?{...v,id:i,n:0,head:0}:null
REC={legs:[],legG:[],ant:[],jaw:null,ey:null,oy:0,mask:mask}
const r=REC
B[IDS[i-1]](g)
REC=null
VAR=null
if(null==r.ey)r.ey=20===i?-74:-58
return r}
Object.assign(BB,{drawLegs:function(g,C,LL,lw,o={}){if(o.type)return legsT(g,C,LL,lw,o)
for(const p of LL)for(const s of[1,-1]){const[hx,hy,kx,ky,fx,fy]=p.map((v,i)=>i%2?v:v*s)
g.strokeStyle=C.K
g.lineWidth=.9
g.lineCap="round"
limb(g,kx,ky,fx,fy,.44*lw,.22*lw)
g.fillStyle=C.D
g.fill()
g.stroke()
limb(g,hx,hy,kx,ky,lw*(o.thigh||.62),.4*lw)
g.fillStyle=C.D
g.fill()
g.stroke()
g.strokeStyle=C.M
g.lineWidth=.36*lw
g.beginPath()
g.moveTo(hx,hy-1)
g.lineTo(kx,ky-1)
g.stroke()
g.strokeStyle=C.L
g.globalAlpha=.6
g.lineWidth=.13*lw
g.beginPath()
g.moveTo(hx,hy-.22*lw)
g.lineTo(kx,ky-.18*lw)
g.lineTo(fx,fy-1)
g.stroke()
g.globalAlpha=1
if(o.band)for(const u of[.45,.8]){g.strokeStyle=C.H
g.lineWidth=.5*lw
g.lineCap="butt"
g.beginPath()
g.moveTo(kx+(fx-kx)*u,ky+(fy-ky)*u)
g.lineTo(kx+(fx-kx)*(u+.14),ky+(fy-ky)*(u+.14))
g.stroke()}const dx=fx-kx,dy=fy-ky,n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n,ex=fx+10*ux+2*s,ey=fy+10*uy
g.lineCap="round"
g.strokeStyle=C.K
g.lineWidth=Math.max(1.6,.3*lw)
g.beginPath()
g.moveTo(fx,fy)
g.lineTo(ex,ey)
g.stroke()
g.lineWidth=.9
g.beginPath()
for(let j=1;j<7;j++){const x=kx+dx*j/7,y=ky+dy*j/7
for(const z of[1,-1]){g.moveTo(x,y)
g.lineTo(x-uy*z*lw*.75+3*ux,y+ux*z*lw*.75+3*uy)}}for(const z of[1,-1]){g.moveTo(ex,ey)
g.lineTo(ex+4*ux-3*uy*z,ey+4*uy+3*ux*z)}g.stroke()}},drawFeeler:function(g,C,P,w0,w1,o={}){for(const s of[1,-1])for(let i=0;i<P.length-1;i++){const u=i/(P.length-1),a=P[i],b=P[i+1],w=w0+(w1-w0)*u
limb(g,a[0]*s,a[1],b[0]*s,b[1],.75*w,w)
g.fillStyle=o.band&&i%2?C.H:C.D
g.fill()
g.strokeStyle=C.K
g.lineWidth=.7
g.stroke()
g.strokeStyle=C.L
g.globalAlpha=.5
g.lineWidth=.3*w
g.beginPath()
g.moveTo(a[0]*s-.3*w,a[1])
g.lineTo(b[0]*s-.3*w,b[1])
g.stroke()
g.globalAlpha=1
if(o.knob){g.fillStyle=C.K
g.beginPath()
g.arc(b[0]*s,b[1],1.15*w,0,TAU)
g.fill()}}},S:3})})();(()=>{
const{art:art,SPECIES:SPECIES,SHAPES:SHAPES,STATS:STATS,PROFILE:PROFILE,MID:MID,drawLegs:drawLegs,drawFeeler:drawFeeler,S:S}=BB,{look:look,LEGS:LEGS,REFW:REFW,headTop:headTop,headPath:headPath,cv:cv,Q:Q}=art
const OY=140,TAU=2*Math.PI,both=f=>{f(1)
f(-1)},clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(r,x)=>r[0]+(r[1]-r[0])*x
const layer=(s=S)=>{const c=cv(260*s,280*s),g=c.getContext("2d",s<S?{willReadFrequently:true}:void 0)
g.scale(s,s)
g.translate(130,OY)
return[c,g]}
const cache=new Map
function prep(b,flat){const sp=SPECIES[b.sp],old=sp.no>=50,key=b.sp+flat
let m=cache.get(key)
if(m){cache.delete(key)
cache.set(key,m)
return m}art.flat(flat)
try{m=build(sp,b,false,old)}finally{art.flat(false)}cache.set(key,m)
while(cache.size>8)cache.delete(cache.keys().next().value)
return m}function build(sp,b,spk,old){const[body,g]=layer(),masks=[]
let m
if(!old){const small=new DOMMatrix([1/S,0,0,1/S,0,0])
m=BB.record(sp.no,g,sp.col?VARIANTS[sp.no][sp.col-1]:null,(from,path)=>{if(masks.length>7)return
const[c,z]=layer(1)
z.setTransform(small.multiply(from.getTransform()))
path(z)
z.fill()
masks.push(c)})
m.gloss=sp.gloss}else{const fam=sp.fam,st={}
for(const k of STATS)st[k]=MID*PROFILE[fam][k]
const k=look({sp:b.sp,st:st,seed:1,spk:spk})
headPath(cv(1,1).getContext("2d"),k)
const t=headTop(k),sx=k.w/REFW[fam],j=k.jaw,q={dash:26,feel:22,giant:23,dome:18}[fam]
g.drawImage(art.headSprite(k),-30,-112,60,90)
g.drawImage(art.bodySprite(k,0),-70,-60,140,150)
for(const f of[art.elytra,art.pronotum]){const[c,z]=layer(1)
f===art.elytra?f(z,k.w,fam):f(z,k)
z.fill()
masks.push(c)}const tp="jaw"===fam?[14*j,-58*j]:"rare"===fam?[12*j,-46*j]:[0,-q*j],A=46*k.ant,y0=t+7,x0=.62*k.hw,jaw=art.jawSprite(k)
const qp=u=>{const v=1-u
return[v*v*x0+2*v*u*(x0+.55*A)+u*u*(x0+.78*A),v*v*y0+2*v*u*(y0-.42*A)+u*u*(y0-1.02*A)]}
m={legs:[[k.c,LEGS[fam].map(p=>{const h=p[0]*sx*.9
return[h,p[1],h+(p[2]-p[0])*k.leg,p[1]+(p[3]-p[1])*k.leg,h+(p[4]-p[0])*k.leg,p[1]+(p[5]-p[1])*k.leg]}),k.lw]],legG:[],ant:[{t:"c",A:Array.from({length:13},(_,i)=>qp(i/12)),f:(g,P,z)=>both(s=>{
const path=()=>{g.beginPath()
P.forEach((p,i)=>i?g.lineTo(p[0]*s,p[1]):g.moveTo(p[0]*s,p[1]))
g.stroke()}
g.lineCap=g.lineJoin="round"
g.strokeStyle=k.c.K
g.lineWidth=2.5
path()
g.strokeStyle=k.c.M
g.lineWidth=1.3
g.setLineDash([3.4,1.4])
path()
g.setLineDash([])
if("feel"===fam){g.strokeStyle=k.c.D
g.lineWidth=1.5
for(let i=0;i<4;i++){const p=P[8+i]
g.beginPath()
g.moveTo(p[0]*s,p[1])
g.lineTo((p[0]+8*z)*s,p[1]-3*z)
g.stroke()}}else{g.fillStyle=k.c.D
g.beginPath()
g.arc(P[12][0]*s,P[12][1],2.4,0,7)
g.fill()}})}],jaw:{px:.42*k.hw,py:t+3,tx:tp[0],ty:tp[1],base:.083,draw:g=>g.drawImage(jaw,-14,-124,70,130)},ey:t+17,gloss:"metal"===sp.pat?1:0}}m.id=sp.no
m.body=body
m.masks=masks
const[s,sg]=layer(1)
sg.setTransform(1,0,0,1,0,0)
sg.drawImage(body,0,0,260,280)
const D=sg.getImageData(0,0,260,280).data
m.prof=new Float32Array(280)
let a=1e9,z=0
for(let y=0;y<280;y++)for(let x=130;x<260;x++)if(D[4*(260*y+x)+3]>150){a=Math.min(a,y)
z=Math.max(z,y)
m.prof[y]=Math.max(m.prof[y],x-130+1)}m.top=a-OY
m.bot=z-OY+1
m.half=Math.max(...m.prof.subarray(Math.round(m.ey+28+OY)))
const f=m.ant.find(e=>e.P||e.A||"g"===e.t)
m.antP=f?f.P?f.P[0]:f.A?f.A[0]:f.p:[0,0]
const J=m.jaw
J.r=Math.hypot(J.tx,J.ty)
const c=cv(90*S,160*S),q=c.getContext("2d")
q.scale(S,S)
q.translate(35,145)
J.draw(q)
J.img=c
const jd=q.getImageData(0,0,c.width,c.height).data
let x0=1e9,x1=0,y0=1e9,y1=0
for(let y=0;y<c.height;y+=2)for(let x=0;x<c.width;x+=2)if(jd[4*(y*c.width+x)+3]>40){x0=Math.min(x0,x)
x1=Math.max(x1,x)
y0=Math.min(y0,y)
y1=Math.max(y1,y)}J.box=[x0/S-1,y0/S-1,(x1-x0)/S+3,(y1-y0)/S+3]
return m}const closed=(J,px,k)=>Math.max(-.7,-Math.asin(Math.min(1,px/(J.r*k)))-Math.atan2(J.tx,-J.ty))
function mapper(m,v){const a=m.ey,b=a+28,L=v.con,W=v.arm,Lh=L**.4,Wh=W**.4,sm=t=>t*t*(3-2*t),T=y=>clamp((y-a)/(b-a),0,1),I=t=>t**3-t**4/2
const X=y=>Wh+(W-Wh)*sm(T(y)),Y=y=>{if(y>=b)return y*L
const t=T(y),r=b*L-(b-a)*(Lh*(1-t)+(L-Lh)*(.5-I(t)))
return y<a?r+(y-a)*Lh:r}
return{X:X,Y:Y,p:q=>[q[0]*X(q[1]),Y(q[1])]}}const degree=(b,k)=>(b.st[k]-1)/19
const antR=m=>Math.max(...m.ant.flatMap(e=>e.P||e.A||("g"===e.t?[[57,-99]]:[])).map(q=>Math.hypot(q[0]-m.antP[0],q[1]-m.antP[1])))
const spanOf=(m,con)=>{const M=mapper(m,{con:con,arm:1})
return M.Y(m.bot)-M.Y(m.ey-14)},CON_LEN=[8.75,35.75],conLen=c=>CON_LEN[0]+(CON_LEN[1]-CON_LEN[0])*(c-1)/19
function values(b,m){
const[ratio,arm,agi,per,str,depth,open]=SHAPES[SPECIES[b.sp].fam].morph,q=Math.sqrt(ratio),a=degree(b,"str"),g=degree(b,"agi"),base=spanOf(m,q),len=base*conLen(b.st.con)/conLen(10)
let lo=.1,hi=4
for(let i=0;i<30;i++){const c=(lo+hi)/2
spanOf(m,c)<len?lo=c:hi=c}const P=base/(2*m.half*mix(arm,.5)/q),R=3*(1/3)**degree(b,"arm")*(P/2.2481)**.3
return{con:lo,arm:len/R/(2*m.half),agi:mix(agi,g)*(1+.45*g),per:(18+72*degree(b,"per"))*base/130/antR(m),str:Math.max(mix(str,a),(10+27*a)*base/130/m.jaw.r),depth:mix(depth,a),open:open*Math.PI/180,
base:base,P:P,R:R}}const CELL={w:1e3,h:680,body:[0,0,360,380],belly:[364,0,360,380],jaw:[728,0,268,290],ant:[0,384,300,292],thigh:i=>[304,384+99*i,230,95],shin:i=>[538,384+99*i,300,95],
leg:[842,384,156,292]}
function warp(g,A,src,s){const{m:m,M:M}=A,cuts=[-OY]
for(let y=Math.max(-OY,m.ey);y<=m.ey+28;y++)cuts.push(y)
cuts.push(140)
const t=g.getTransform(),k=t.a,py=y=>Math.round(M.Y(y)*k)/k
for(let i=0;i<cuts.length-1;i++){const a=cuts[i],b=cuts[i+1],h=py(b)-py(a)
if(b<=a||h<=0)continue
const w=260*M.X((a+b)/2)
g.drawImage(src,0,(a+OY)*s,260*s,(b-a)*s,-w/2,py(a),w,h)}}const bodySpace=(g,A,r,q=A.bq)=>{const[x,y,w]=A.box
g.translate(r[0],r[1])
g.scale(q,q)
g.translate(-x,-y)}
const srcOf=(A,flat)=>flat===A.flat?A.m:prep(A.b,flat)
function paintBody(g,A,flat,lv,ox=0,oy=0){const r=CELL.body,c=cv(r[2],r[3]),z=c.getContext("2d")
z.imageSmoothingQuality="high"
z.save()
bodySpace(z,A,[0,0])
warp(z,A,srcOf(A,flat).body,S)
if(lv){z.globalCompositeOperation="source-atop"
z.translate(0,A.mid-12/A.N)
z.scale(1/A.N,1/A.N)
art.cracks(z,null,lv,A.m.half*A.v.arm*A.N*.85,BB.rng(8))}z.restore()
g.clearRect(ox+r[0],oy+r[1],r[2],r[3])
g.drawImage(c,ox,oy)
return c}const lighter=C=>({...C,D:C.M})
function paint(g,A,flat,ox=0,oy=0){const{m:m,v:v,N:N}=A,src=srcOf(A,flat)
art.flat(flat)
const inBox=(r,f)=>{g.save()
g.beginPath()
g.rect(ox+r[0],oy+r[1],r[2],r[3])
g.clip()
g.translate(ox+r[0],oy+r[1])
f()
g.restore()}
try{paintBody(g,A,flat,0,ox,oy)
g.imageSmoothingQuality="high"
{const r=CELL.belly,c=cv(r[2],r[3]),z=c.getContext("2d"),[x,y,w,h]=A.box
bodySpace(z,A,[0,0])
warp(z,A,src.body,S)
z.globalCompositeOperation="source-atop"
z.fillStyle="rgba(24,12,6,.62)"
z.fillRect(x,y,w,h)
const a=A.M.Y(m.ey+44),e=A.M.Y(m.bot)
for(let i=0;i<6;i++){const q=a+(e-a)*(i+.5)/6
z.lineWidth=2
z.strokeStyle="rgba(0,0,0,.65)"
z.beginPath()
z.moveTo(-w,q)
z.quadraticCurveTo(0,q+14,w,q)
z.stroke()
z.lineWidth=1
z.strokeStyle="rgba(255,230,190,.16)"
z.beginPath()
z.moveTo(-w,q+2)
z.quadraticCurveTo(0,q+16,w,q+2)
z.stroke()}if(!flat){z.fillStyle="rgba(255,240,215,.13)"
z.beginPath()
z.ellipse(.12*-w,(a+e)/2,.13*w,.4*(e-a),.1,0,TAU)
z.fill()}g.drawImage(c,ox+r[0],oy+r[1])}inBox(CELL.jaw,()=>{const[x,y,w,h]=m.jaw.box,q=A.jaw.q=Math.min(CELL.jaw[2]/w,CELL.jaw[3]/h,3*N*A.jaw.k)
g.drawImage(src.jaw.img,x*S,y*S,w*S,h*S,0,0,w*q,h*q)})
inBox(CELL.ant,()=>{const[x,y,w,h]=A.ant.box,q=A.ant.q=Math.min(CELL.ant[2]/w,CELL.ant[3]/h,3*N),at=A.ant.at,d=Math.sqrt(v.per)
g.beginPath()
g.rect(0,0,w*q,h*q)
g.clip()
g.scale(q,q)
g.translate(-x,-y)
for(const e of src.ant){g.save()
if("f"===e.t)drawFeeler(g,flat?lighter(e.C):e.C,e.P.map(at),e.w0,e.w1,e.o)
if("c"===e.t)e.f(g,e.A.map(at),v.per)
if("d"===e.t)both(s=>{const[x,y]=at(e.p)
g.save()
g.translate(x*s,y)
g.scale(d,d)
g.translate(-e.p[0]*s,-e.p[1])
e.f(g,s)
g.restore()})
if("g"===e.t){g.translate(...at(e.p))
g.scale(v.per,v.per)
g.translate(-e.p[0],-e.p[1])
e.f(g)}g.restore()}})
A.legs.forEach((l,i)=>{const[hx,hy,kx,ky,fx,fy]=l.P,a=Math.hypot(kx-hx,ky-hy)||1,b=Math.hypot(fx-kx,fy-ky)||1
let nx=(kx-hx)/a+(fx-kx)/b,ny=(ky-hy)/a+(fy-ky)/b
const n=Math.hypot(nx,ny)||1
nx/=n
ny/=n
const piece=(r,x,y,x2,y2,len,pre,post,half,side)=>{const q=Math.min(2.8*N,r[2]/(len+pre+post),r[3]/2/half)
inBox(r,()=>{g.translate(pre*q,r[3]/2)
g.rotate(-Math.atan2(y2-y,x2-x))
g.scale(q,q)
g.translate(-x,-y)
g.beginPath()
const c=400,ex=kx+1.4*nx*side,ey=ky+1.4*ny*side
g.moveTo(ex-ny*c,ey+nx*c)
g.lineTo(ex+ny*c,ey-nx*c)
g.lineTo(ex+ny*c-nx*c*side,ey-nx*c-ny*c*side)
g.lineTo(ex-ny*c-nx*c*side,ey+nx*c-ny*c*side)
g.closePath()
g.clip()
g.beginPath()
g.rect(0,-500,900,1e3)
g.clip()
drawLegs(g,flat?lighter(l.C):l.C,[l.P],l.lw,l.o)})
return{q:q,len:len,pre:pre,half:r[3]/2/q,w:r[2]/q}}
const thick=("weevil"===l.o?.type?.9:l.o?.thigh||.7)*l.lw*1.2+2
l.thigh=piece(CELL.thigh(i),hx,hy,kx,ky,a,7,7,thick,1)
l.shin=piece(CELL.shin(i),kx,ky,fx,fy,b,7,34,25,-1)})
if(A.leg)inBox(CELL.leg,()=>{const R=A.leg.R,w=R[2]-R[0],h=R[3]-R[1],q=A.leg.q=Math.min(CELL.leg[2]/w,CELL.leg[3]/h,2.8*N*v.agi)
g.scale(q,q)
g.translate(-R[0],-R[1])
g.translate(0,A.leg.G.oy)
src.legG[0].f(g)})
footTips(g,A,ox,oy)}finally{art.flat(false)}}function footTips(g,A,ox,oy){const X=CELL.shin(0)[0],Y=CELL.shin(0)[1],w=CELL.w-X,h=CELL.h-Y,c=cv(w/2,h/2),z=c.getContext("2d",{willReadFrequently:true})
z.drawImage(g.canvas,ox+X,oy+Y,w,h,0,0,w/2,h/2)
const D=z.getImageData(0,0,w/2,h/2).data
const scan=(r,f)=>{let best=-1,at=[0,0]
for(let y=0;y<r[3];y+=2)for(let x=0;x<r[2];x+=2)if(D[4*((r[1]-Y+y>>1)*(w/2)+(r[0]-X+x>>1))+3]>110){const d=f(x,y)
if(d>best){best=d
at=[x,y]}}return at}
A.legs.forEach((l,i)=>{const q=l.shin.q,tip=scan(CELL.shin(i),x=>x)[0]/q
l.shin.tip=Math.max(tip,l.shin.pre+l.shin.len)})
if(A.leg){const l=A.leg,q=l.q,R=l.R,hx=(l.G.p[0]-R[0])*q,hy=(l.G.p[1]-R[1])*q,[tx,ty]=scan(CELL.leg,(x,y)=>Math.hypot(x-hx,y-hy)),dx=tx-hx,dy=ty-hy,d=dx*dx+dy*dy||1
l.tip=[dx/q,dy/q]
l.fall=[(hx*dx+hy*dy)/d,-(R[2]-R[0])*q*dx/d,-(R[3]-R[1])*q*dy/d]}}const AIR=[1,0,0]
function pose(A,p,quad){const{N:N,v:v}=A,pull=p.pull||0,[holdX,holdY]=p.hold||[0,0],F=A.U,U=q=>{const z=F(q)
z[1]+=pull
return z},c=p.curl??(p.back?.75:0),wide=[A.box[2]*N,A.box[3]*N],o=U([A.box[0],A.box[1]]),t=p.t||0
const body=(r,kind)=>quad([r[0],r[1],A.box[2]*A.bq,A.box[3]*A.bq],o[0],o[1],wide[0],0,0,wide[1],kind)
const turn=(i,s)=>{const t=(p.gait+i%2/2+(s>0?0:.5))%1
return(t+1)%1},phase=(i,s)=>{if(null==p.gait||!p.walk)return 0
const t=turn(i,s),u=(t-.6)/.4
return(t<.6?2*t/.6-1:1-2*u*u*(3-2*u))*A.step*p.walk*(p.amp?p.amp[s>0?0:1]:1)}
const air=(i,s)=>{if(p.back)return 1
let h=0
if(null!=p.gait&&p.walk)h=Math.sin(Math.PI*Math.max(0,turn(i,s)-.6)/.4)*p.walk
return Math.max(h,Math.min(1,8*(p.lift||0)))}
const legs=()=>{for(const s of[1,-1]){A.legs.forEach((l,i)=>{const h=U(l.P),q=U([l.P[2],l.P[3]]),f=F([l.P[4],l.P[5]]),sw=phase(l.i,s),low=1-air(l.i,s)
let kx=q[0],ky=q[1]+.55*sw,fx=f[0],fy=f[1]+sw
if(pull||sw||p.hold){
const g=F([l.P[2],l.P[3]]),e=l.shin,L=Math.hypot(f[0]-g[0],f[1]-g[1]),T=L*(e.tip-e.pre)/e.len,X=g[0]+(f[0]-g[0])*T/L+s*holdX,Y=g[1]+(f[1]-g[1])*T/L+sw+holdY,d=Math.hypot(X-kx,Y-ky),dx=(X-kx)/d,dy=(Y-ky)/d
kx=X-dx*T
ky=Y-dy*T
fx=kx+dx*L
fy=ky+dy*L}if(c){kx=h[0]+(kx-h[0])*(1-.45*c)
ky=h[1]+(ky-h[1])*(1-.3*c)
fx=h[0]+(fx-h[0])*(1-.85*c)
fy=h[1]+(fy-h[1])*(1-.5*c)+6*c}const strip=(r,e,x,y,x2,y2,far)=>{const L=Math.hypot(x2-x,y2-y)||1,dx=(x2-x)/L,dy=(y2-y)/L,z=L/e.len,a=e.pre*z,H=e.half*N,W=e.w*z
quad([r[0],r[1],r[2],r[3]],s*(x-dx*a+dy*H),y-dy*a-dx*H,s*dx*W,dy*W,s*-dy*2*H,2*dx*H,"",far)}
const e=l.shin,u=low/(e.tip-e.pre)
strip(CELL.shin(i),e,kx,ky,fx,fy,[1+e.pre*u,-e.w*u,0])
strip(CELL.thigh(i),l.thigh,h[0],h[1],kx,ky,AIR)})
if(A.leg&&A.leg.k){
const l=A.leg,P=l.G.p,K=l.k,R=l.R,z=N*v.agi,a=U([l.x,l.y]),g=F([l.x,l.y]),low=1-air(l.i,s),kx=K[0]-P[0],ky=K[1]-P[1],tx=l.tip[0]-kx,ty=l.tip[1]-ky,L1=Math.hypot(kx,ky),L2=Math.hypot(tx,ty)
const X=(g[0]+s*holdX-a[0])/z+l.tip[0]*(1-.45*c),Y=(g[1]+phase(l.i,s)+holdY-a[1])/z+l.tip[1]*(1-.45*c),d=clamp(Math.hypot(X,Y),Math.abs(L1-L2)+1,L1+L2-1),e=Math.atan2(Y,X),b=Math.acos((L1*L1+d*d-L2*L2)/(2*L1*d)),q=e-b,x=Math.cos(q)*L1,y=Math.sin(q)*L1,r=Math.atan2(Math.sin(e)*d-y,Math.cos(e)*d-x)
const piece=(x0,y0,x1,y1,o,X,Y,w,far)=>{const C=Math.cos(w)*z,I=Math.sin(w)*z,dx=x0-o[0],dy=y0-o[1],W=x1-x0,H=y1-y0
quad([CELL.leg[0]+(x0-R[0])*l.q,CELL.leg[1]+(y0-R[1])*l.q,W*l.q,H*l.q],s*(a[0]+X*z+dx*C-dy*I),a[1]+Y*z+dx*I+dy*C,s*W*C,W*I,s*-H*I,H*C,"",far)}
const y0=K[1]-.5,D=-low/(L2*L2)
piece(46,y0,R[2],R[3],K,x,y,r-Math.atan2(ty,tx),[1+D*((46-K[0])*tx+(y0-K[1])*ty),D*(R[2]-46)*tx,D*(R[3]-y0)*ty])
piece(R[0],R[1],R[2],K[1]+1.5,P,0,0,q-Math.atan2(ky,kx),AIR)}else if(A.leg){
const l=A.leg,a=U([l.x,l.y]),R=l.R,g=F([l.x,l.y]),rx=l.tip[0]*N*v.agi,ry=l.tip[1]*N*v.agi,fx=g[0]+rx+s*holdX-a[0],fy=g[1]+ry+phase(l.i,s)+holdY-a[1],z=N*v.agi*(1+Math.hypot(fx,fy)/Math.hypot(rx,ry))/2*(1-.35*c),q=Math.atan2(fy,fx)-Math.atan2(ry,rx)-.5*c*Math.sign(R[1]+R[3])*-1,C=Math.cos(q),X=Math.sin(q),low=1-air(l.i,s),dx=(R[0]-l.G.p[0])*z,dy=(R[1]-l.G.p[1])*z,w=(R[2]-R[0])*z,h=(R[3]-R[1])*z
quad([CELL.leg[0],CELL.leg[1],(R[2]-R[0])*l.q,(R[3]-R[1])*l.q],s*(a[0]+dx*C-dy*X),a[1]+dx*X+dy*C,s*w*C,w*X,s*-h*X,h*C,"",[1+l.fall[0]*low,l.fall[1]*low,l.fall[2]*low])}}}
if(p.back){body(CELL.belly,"belly")
legs()
return}legs()
for(const s of[1,-1]){const w=.05*Math.sin(2.3*t+s),C=Math.cos(w),X=Math.sin(w),B=U(A.ant.B),[x,y,W,H]=A.ant.box,dx=(x-A.ant.B[0])*N,dy=(y-A.ant.B[1])*N
quad([CELL.ant[0],CELL.ant[1],W*A.ant.q,H*A.ant.q],s*(B[0]+dx*C-dy*X),B[1]+dx*X+dy*C,s*W*N*C,W*N*X,s*-H*N*X,H*N*C,"")}{
const J=A.jaw,a=J.a+J.open*clamp(.3+.7*(p.jaw||0)+.05*Math.sin(1.3*t),0,1),C=Math.cos(a),X=Math.sin(a),z=N*J.k,[bx,by,W,H]=J.box,o=U([J.x,J.y]),dx=(bx-35)*z,dy=(by-145)*z
for(const s of[1,-1])quad([CELL.jaw[0],CELL.jaw[1],W*J.q,H*J.q],s*(o[0]+dx*C-dy*X),o[1]+dx*X+dy*C,s*W*z*C,W*z*X,s*-H*z*X,H*z*C,"")}body(CELL.body,"body")}Object.assign(art,{
make:function(b,flat=false){const m=prep(b,flat),v=values(b,m),M=mapper(m,v),y0=M.Y(m.ey-14),y1=M.Y(m.bot),N=130/v.base,mid=(y0+y1)/2
const A={b:b,m:m,v:v,M:M,N:N,U:p=>[p[0]*N,(p[1]-mid)*N+12],flat:flat,mid:mid,cells:{},lv:{},legs:[],ant:null,jaw:null,leg:null,gloss:m.gloss}
let hw=0
m.prof.forEach((p,y)=>p&&(hw=Math.max(hw,p*M.X(y-OY))))
const w=hw+4,t=M.Y(m.top)-4,h=M.Y(m.bot)+4-t
A.box=[-w,t,2*w,h]
A.bq=Math.min(3*N,CELL.body[2]/(2*w),CELL.body[3]/h)
const all=[]
m.legs.forEach(([C,LL,lw,o])=>LL.forEach((p,n)=>{const[x,y]=M.p(p),k=v.agi
all.push({C:C,lw:lw,o:o,n:n,y:y,P:[x,y,x+(p[2]-p[0])*k,y+(p[3]-p[1])*k,x+(p[4]-p[0])*k,y+(p[5]-p[1])*k]})}))
m.legG.forEach(q=>{const[x,y]=M.p(q.p)
all.push({G:q,x:x,y:y})})
all.sort((a,b)=>a.y-b.y)
all.forEach((l,i)=>l.i=i)
A.legs=all.filter(l=>!l.G)
const G=all.find(l=>l.G)
if(G){const R={15:[16,20,86,116],43:[18,-72,62,-16],45:[20,18,86,120]}[m.id]
A.leg={...G,R:R,k:{15:[77,55],45:[75,55]}[m.id]}}const l=A.legs[Math.min(1,A.legs.length-1)].P
A.step=8+.17*Math.hypot(l[4]-l[0],l[5]-l[1])*N
const B=M.p(m.antP),at=p=>[B[0]+(p[0]-m.antP[0])*v.per,B[1]+(p[1]-m.antP[1])*v.per]
let ax0=1e9,ax1=0,ay0=1e9,ay1=-1e9
const add=([x,y],r)=>{ax0=Math.min(ax0,x-r)
ax1=Math.max(ax1,x+r)
ay0=Math.min(ay0,y-r)
ay1=Math.max(ay1,y+r)}
for(const e of m.ant){for(const p of e.P||e.A||[])add(at(p),"c"===e.t?6+10*v.per:5)
if("d"===e.t)add(at(e.p),18*Math.max(1,Math.sqrt(v.per)))
if("g"===e.t)add(at([57,-99]),4)}A.ant={at:at,B:B,box:[Math.max(0,ax0),ay0,ax1-Math.max(0,ax0),ay1-ay0]}
const J=m.jaw,[jx,jy]=M.p([J.px,J.py])
A.jaw={x:jx,y:jy+v.depth,a:closed(J,jx,v.str),open:v.open,k:v.str,box:J.box}
return A},draw:function(g,A,p={}){if(!A.cell){A.cell=cv(CELL.w,CELL.h)
paint(A.cell.getContext("2d"),A,false)
A.dark=cv(CELL.w/2,CELL.h/2)
const z=A.dark.getContext("2d")
z.drawImage(A.cell,0,0,CELL.w/2,CELL.h/2)
z.globalCompositeOperation="source-in"
z.fillStyle="#0a0603"
z.fillRect(0,0,CELL.w,CELL.h)
A.lv2=0}const lv=p.crack||0,lift=p.lift||0
if(A.lv2!==lv){paintBody(A.cell.getContext("2d"),A,false,lv)
A.lv2=lv}const put=(img,z,S)=>(r,x,y,ax,ay,bx,by,kind,far=AIR)=>{if(S){x+=S[0]*far[0]
y+=S[1]*far[0]
ax+=S[0]*far[1]
ay+=S[1]*far[1]
bx+=S[0]*far[2]
by+=S[1]*far[2]}g.save()
g.transform(ax/r[2],ay/r[2],bx/r[3],by/r[3],x,y)
g.drawImage(img,r[0]*z,r[1]*z,r[2]*z,r[3]*z,0,0,r[2],r[3])
g.restore()}
if(!p.noShadow){g.save()
g.globalAlpha*=.4*(1-.4*lift)
pose(A,p,put(A.dark,.5,(p.shadow||[8,10]).map(v=>v*(1+5*lift))))
g.restore()}pose(A,p,put(A.cell,1))},paint:paint,paintBody:paintBody,pose:pose,extent:function(A){const{U:U,N:N,v:v}=A
let w=0,t=1e9,b=-1e9
const add=([x,y],r=0)=>{w=Math.max(w,Math.abs(x)+r)
t=Math.min(t,y-r)
b=Math.max(b,y+r)}
add(U([A.box[0],A.box[1]]))
add(U([A.box[0],A.box[1]+A.box[3]]))
for(const l of A.legs){add(U([l.P[2],l.P[3]]),4)
const[,,kx,ky,fx,fy]=l.P,n=Math.hypot(fx-kx,fy-ky)||1
add(U([fx+(fx-kx)/n*25,fy+(fy-ky)/n*25]),7*N)}
if(A.leg)for(const[x,y]of[[A.leg.R[2]-4,(A.leg.R[1]+A.leg.R[3])/2],[A.leg.R[2]-24,Math.abs(A.leg.R[3])>Math.abs(A.leg.R[1])?A.leg.R[3]:A.leg.R[1]]])add(U([A.leg.x+(x-A.leg.G.p[0])*v.agi,A.leg.y+(y-A.leg.G.p[1])*v.agi]))
const q=A.ant.box
add(U([q[0]+q[2],q[1]]),-3*N)
add(U([q[0]+q[2],q[1]+q[3]]),-3*N)
const J=A.jaw,a=J.a+.4*J.open+Math.atan2(A.m.jaw.tx,-A.m.jaw.ty),r=A.m.jaw.r*J.k
add(U([J.x+Math.sin(a)*r,J.y-Math.cos(a)*r]),3)
return{w:w,t:t,b:b}},CELL:CELL,LEN:130,CON_LEN:CON_LEN,STAND:.6,warp:warp,bodySpace:bodySpace})})()
const{make:make,draw:draw,paint:paint,paintBody:paintBody,pose:pose,extent:extent,CELL:CELL,LEN:LEN,STAND:STAND,crackLevel:crackLevel,cracks:cracks,bakeArena:bakeArena,tile:tile,cv:cv,bodySpace:bodySpace,warp:warp}=BB.art
return{make:make,draw:draw,paint:paint,paintBody:paintBody,pose:pose,extent:extent,CELL:CELL,LEN:LEN,STAND:STAND,crackLevel:crackLevel,cracks:cracks,bakeArena:bakeArena,tile:tile,cv:cv,
bodySpace:bodySpace,warp:warp,rng:BB.rng,SHAPES:SHAPES,CON_LEN:BB.art.CON_LEN}})()

