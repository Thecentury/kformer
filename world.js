// Fixed-width layers scroll independently. Only the current world's art is cached.
function glow(x,y,r,f){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 const edge=/^#[0-9a-f]{6}/i.test(f)?f.slice(0,7)+'00':/^#[0-9a-f]{3}/i.test(f)?f.slice(0,4)+'0':'transparent'
 g.addColorStop(0,f);g.addColorStop(1,edge)
 oval(x,y,r,r,g)
}
function cloud(x,y,s){
 at(x,y,s)
 // Volumetric layered cumulus cloud: soft lavender/peach underside + warm sunlit billows
 path('M-156 4Q-146 -12 -96 -12Q-92 -40 -58 -33C-44 -102 40 -86 50 -38Q92 -52 102 -12Q138 -12 158 4Q92 14 0 12Q-92 14 -156 4Z',grad(-84,96,'#ffffff','#fff7e8','#e7d7ea99'))
 // Fluffy sunlit upper puffs
 oval(-64,-18,46,24,grad(-42,40,'#ffffff','#fff8ec88'))
 oval(-4,-42,56,36,grad(-78,66,'#ffffff','#fff9ed99'))
 oval(62,-16,44,24,grad(-38,38,'#ffffff','#fff5e488'))
 // Soft shaded cloud belly for atmospheric volume
 path('M-128 4Q-64 -6 0 -2Q64 -6 130 4Q64 13 0 11Q-64 13 -128 4Z','#c7b2d438')
 // Rim highlight crest
 path('M-54 -34Q-48 -78 -2 -75Q35 -74 45 -38',null,'#ffffffcc',3)
 end()
}
function castle(x,y,s){
 at(x,y,s)
 function tower(x,y,r,h,flag=true){
 at(x,y)
 // Cylindrical shaded limestone masonry tower with stone course lines
 box(-r,0,r*2,h,3,hgrad(-r,r*2,'#fff3e3','#f2d1c4','#b985a8'),'#9c6588',1.4)
 for(let ry=12;ry<h;ry+=14)path(`M${-r+1} ${ry}H${r-1}`,null,'#9c658826',1)
 box(-r+2,1,5,h,0,'#fff9e088')
 // Recessed mullioned Gothic windows with warm glowing interiors
 for(let j=-1;j<2;j++){
  let wx=j*r*.56
  box(wx-3.5,13,7,18,[3.5,3.5,1,1],'#734273')
  box(wx-2.5,15,5,14,[2.5,2.5,0,0],grad(15,14,'#fff2a6','#ffad66'))
  path(`M${wx} 15V29M${wx-2.5} 21H${wx+2.5}`,null,'#734273',1)
 }
 // Molded corbelled stone cornices
 for(let a of [0,36]){
  box(-r-4,a,r*2+8,8,2,grad(a,8,'#fff5ce','#c77d96'),'#8c4f74',1)
  for(let cx=-r-1;cx<=r-3;cx+=7)box(cx,a+7,4,4,1,'#b36e8d')
 }
 // Shingled slate spire roof with sunlit ridge & gilded finial
 at(0,0,r/20)
 path('M-27 0Q-8 -22 0 -64Q8 -22 27 0Z',hgrad(-27,54,'#ffc5a8','#ec5a82','#7a3b8c'),'#8c4578',1.4)
 path('M-20 -2Q-8 -20 0 -57L-8 -2Z','#ffe4c788')
 for(let i=1;i<=4;i++)path('M-'+(25-4.8*i)+' '+(-11*i)+' q'+(25-4.8*i)+' 4.5 '+(50-9.6*i)+' 0',null,'#ffd89c99',1.3)
 if(flag){
  path('M0 -61V-89',null,'#85486b',1.8)
  path('M0 -89Q16 -100 36 -85Q18 -90 0 -76Z',grad(-94,20,'#ff7094','#c72a5e'))
  oval(0,-89,2.4,2.4,'#fff094')
 }
 oval(0,-63,3.2,3.2,'#ffdf6e');end();end()
 }
 tower(-55,-113,16,120);tower(49,-137,16,148);tower(-7,-173,22,182)
 box(-71,-80,142,85,5,grad(-80,85,'#ffe1cc','#d9a0b8'),'#9c6588',1.4)
 for(let ry=-68;ry<0;ry+=14)path(`M-70 ${ry}H70`,null,'#9c658822',1)
 for(let i=-68;i<=61;i+=15)box(i,-88,9,14,1,grad(-88,14,'#fff7d9','#e8bcbe'),'#9c6588',1)
 tower(-83,-77,20,90,false);tower(83,-82,20,95,false);tower(0,-91,30,110,false)
 // Grand arched castle portcullis gate
 box(-15,-44,30,62,[15,15,0,0],grad(-44,62,'#5e3463','#96548c'),'#fff4c9',3.5)
 for(let gx=-9;gx<=9;gx+=6)path(`M${gx} -41V16`,null,'#3b1e4288',1.5)
 star(0,-42,6,'#ffec7a',5)
 end()
}
function hills(rand){
 const winter=L===2
 // Three atmospheric depth tiers of faceted alpine mountains with mist between layers
 for(let layer=0;layer<2;layer++){
  for(let i=-2;i<12;i++){
   let k=(i+10)%10,x=i*192+layer*90,y=(winter?104:212)+layer*68+53*sin(13.45*k+layer)
   at(x,y,1,winter?1.42:1)
   path('M-220 225L-106 90L-78 78L-19 10Q-4 -9 11 5L61 48L78 53L202 225Z',grad(0,220,layer?(winter?'#8696c9':'#8c97cb'):(winter?'#b8c2e3':'#bfaede'),winter?'#e8edf9':'#92d4c8'))
   // Shadowed eastern mountain face with rock ridge facets
   path('M0 0L61 48L78 53L202 225H74L29 90L8 76L22 74Z',layer?'#4e539944':'#634e9430')
   path('M28 90L74 225L108 160L61 48Z','#363c7522')
   // Sunlit snowpack & sunlit ridge snow highlights
   path('M-78 78L-19 10Q-4 -9 11 5L61 48L78 53L108 94L57 62L60 79L11 39L-2 62L-12 42L-55 94L-42 61Z',winter?grad(0,100,'#ffffff','#dff0ff'):'#fff5e2b5')
   end()
  }
  // Soft atmospheric valley mist band separating mountain planes
  box(0,260+layer*78,1920,145,0,grad(260+layer*78,145,'#ffffff00',winter?'#e8f3ff55':'#fff7e044','#ffffff00'))
 }
 if(L===0){
  for(let i=-1;i<=12;i++){
   let hx=i*160,hy=430+sin(i%12*5)*32
   oval(hx,hy,204,116,grad(hy-112,175,'#9be0ae','#52a89a','#2d7882'))
   oval(hx-38,hy-42,110,45,'#c7f2a833')
  }
  // Weathered Romanesque stone aqueduct with arches & shadow depth
  for(let x=550;x<1250;x+=88){
   at(x,334)
   path('M0 121V0H89V121H76V54C76 4 12 4 12 54V121Z',grad(0,121,'#d4a6ba','#9e7396'))
   path('M12 54C12 4 76 4 76 54',null,'#734c7066',4)
   box(0,-4,89,9,2,grad(-4,9,'#ffe8cf','#cc96a8'))
   end()
  }
  // Rocky cliff promontory under the castle
  path('M670 506L706 322Q762 278 844 296L918 320L958 506Z',grad(296,210,'#9e77ab','#6d8ea6','#4f6b8a'))
  path('M780 295L844 296L918 320L958 506H840Z','#46376633')
  castle(800,302,.8)
  for(let j=0;j<2;j++)for(let i=-6;i<=6;i++){
   let x=800+i*(16+j*4),y=306+j*32+i*i*.49
   bush(x,y,13+rand()*15,j?'#3b8f8c':'#58ad8c','#b5e685')
  }
  // Cascading waterfall with foaming highlights & mist plume
  for(let i=0;i<5;i++){
   let x=814+i*9
   box(x,332+sin(i*4)*4,10,208,6,grad(332,208,i%2?'#e0fffb':'#96f0f5','#5bc9db'))
  }
  glow(834,505,58,'#e8ffff88')
 }else{
  for(let i=-2;i<26;i++){
   const x=i*80,y=395+sin(i%24)*40
   oval(x,y+94,164,138,grad(y-40,180,'#e8f1ff','#b7cde8'))
   pine(x,y,110+rand()*109,'#6a88bd',true)
  }
  for(let i=0;i<5;i++)cottage(543+i*151,380+sin(i)*28,.6+rand()*.36)
 }
}
function cottage(x,y,s){
 at(x,y,s)
 // Timber-framed alpine cottage with stone foundation, shutters & frosted glowing panes
 box(-44,-79,88,88,4,grad(-79,88,'#cfa0ad','#9e627e'),'#704160',2)
 box(-44,-14,88,22,2,'#7c6c8a')
 box(-38,-112,17,52,2,grad(-112,52,'#9c6b8c','#6b4363'),'#54334f',1.5)
 // Half-timber wooden beams
 path('M-42 -56H42M-42 -16H42M-14 -79V-16M14 -79V-16',null,'#73405c',3.5)
 // Steep snow-laden gable roof with icicle fringe
 path('M-60 -63L0 -130L60 -63Z',grad(-130,68,'#ba5d80','#783254'),'#5c2745',2)
 path('M-57 -68L0 -128L57 -68',null,'#ffffff',15)
 path('M-57 -64L0 -124L57 -64',null,'#cbe5f7',4)
 for(let i of [-24,0,24]){
  glow(i,-38,28,'#ffdf7b66')
  box(i-7,-52,14,27,6,grad(-52,27,'#fff6b8','#ffb84d'),'#754266',2.5)
  path(`M${i} -52V-25M${i-7} -39H${i+7}`,null,'#754266',1.6)
 }
 star(0,-84,9,'#fff2ba');end()
}
function palace(x,y,s,far){
 at(x,y,s)
 for(let i=-2;i<=2;i++){
  let h=i===0?166:abs(i)===1?116:198,r=i===0?49:abs(i)===1?34:17
  at(i*71,-h)
  box(-r,0,r*2,h+165,1,hgrad(-r,r*2,far?'#d987a6':'#a65e99',far?'#ba658a':'#80427a',far?'#914b70':'#592b61'))
  box(-r-3,0,r*2+6,8,2,grad(0,8,'#ffea9e','#d98e48'))
  // Glowing pointed horseshoe palace windows
  for(let j=-1;j<2;j++){
   let wx=j*r*.59
   box(wx-4.5,17,9,22,[5,5,1,1],grad(17,22,'#fff3b0','#ff9b5e'))
   if(!far)glow(wx,28,18,'#ffcf7738')
  }
  // Ornate fluted golden-rose onion dome with specular highlight & crescent spire
  at(0,0,r/30)
  path('M-30 0Q-54 -30 0 -64Q54 -30 30 0Z',grad(-62,62,'#fff4b3','#f59153','#b54383'),'#873468',1.3)
  path('M-22 -5Q-36 -25 0 -58Q-18 -26 -11 -5Z','#fff7c7aa')
  path('M0 -62Q12 -32 8 0M0 -62Q-12 -32 -8 0',null,'#ffdf9e44',1.4)
  box(-1,-84,2,28,1,'#fff4b8');star(0,-85,6.5,'#fffde0')
  end();end()
 }
 end()
}
function vista(){
 let rand=seed(131)
 box(0,0,1920,720,0,grad(0,450,...[
 ['#3ca8f2','#8be9f0','#fff1b8','#ffd6b0'],[],
 ['#2f4ca3','#6b92e6','#c6d4ff','#ffe0d4'],
 ['#211152','#692f8f','#e36b99','#ffbf70']][L]))
 if(L===3){
  // Layered starry cosmos with nebula haze & constellations
  glow(420,160,340,'#a652d428');glow(1450,180,320,'#ff8ab424')
  for(let i=0;i<220;i++)star(rand()*1920,rand()*285,.9+rand()*3.1,i%4?'#fff6c4':'#cceeff')
  c.save();c.strokeStyle='#fff3ba44';c.lineWidth=1.4
  path('M210 112L264 88L326 118L372 78M1240 130L1298 92L1354 114L1410 74L1462 108',null,'#fff3ba44',1.4)
  c.restore()
  glow(819,150,255,'#ffd18778')
  glow(819,150,130,'#fff9c499')
  path('M844 81A66 66 0 1 0 883 180A73 73 0 0 1 844 81',grad(80,120,'#fffde0','#ffe285'))
  box(0,426,1920,300,0,grad(426,280,'#cf789c','#7a3975'))
  for(let i=0;i<9;i++)palace(i*240,465+sin(i%8*7)*44,.59+seed(i%8*1277)()*.38,true)
  box(0,450,1920,120,0,grad(450,120,'#ffbe9e00','#ffbe9e33','#ffbe9e00'))
  for(let i=0;i<6;i++)palace(i*384,546+sin(i%5*7)*23,.83,false)
  return
 }
 if(L===2){
  for(let i=0;i<115;i++)star(rand()*1920,rand()*200,.9+rand()*2.5,'#fffef2cc')
 }
 glow(523,177,250,'#fffab6ec')
 glow(523,177,90,'#ffffffcc')
 oval(523,177,46,46,rgrad(515,168,4,48,'#ffffff','#fff9c9','#ffe696'))
 for(let i=0;i<8;i++)cloud(130+i*232,120+rand()*112,.54+rand()*.54)
 hills(rand)
 for(let i=0;i<8;i++){
  at(982+i*28,152+sin(i*4)*15,.5+rand()*.68)
  path('M-10 -4Q-4 -5 0 1Q4 -6 11 -7',null,'#6371a8',2);end()
 }
}
function leaves(x,y,s,a,f,light){
 at(x,y,s,s,a)
 path('M0 0Q-16 -23 1 -42Q18 -21 0 0Z',f)
 path('M0 0Q-16 -23 1 -42Z',light)
 path('M0 -2L1 -36',null,'#ffffff38',1.2)
 end()
}
function rosette(x,y,s,rand,pink=false){
 at(x,y,s)
 for(let i=-4;i<=4;i++)leaves(0,0,.62+rand()*.63,i*.38,
 pink?'#cc5490':'#0f6d70',pink?'#ffa6a8':'#56c478')
 end()
}
function thicket(x,y,r,rand,pink=false){
 let colors=pink?['#963e7c','#eb6e96','#ffc49e']:['#0e576e','#1e8772','#78d46e']
 at(x,y,r/70)
 oval(0,6,75,60,'#13223633')
 oval(0,0,73,62,grad(-60,120,colors[1],colors[0]))
 for(let i=-3;i<=3;i++){
  let X=i*19,Y=-54+i*i*4
  oval(X,Y,25,24,rgrad(X-6,Y-8,2,26,colors[2],colors[1],colors[0]))
  for(let j=0;j<6;j++)oval(X+rand()*29-14,Y-23+rand()*17,3+rand()*5.5,2.5+rand()*3,colors[2],null,0,rand()*3)
 }
 for(let i=0;i<6;i++)rosette(rand()*113-55,rand()*44-9,.55+rand()*.45,rand,pink)
 end()
}
function woodland(pink){
 let rand=seed(367)
 box(0,482,1920,190,0,['#0d546b','','#9bc7f0','#572f6b'][L])
 for(let i=-2;i<26;i++){
  const k=(i+24)%24,x=i*80,y=468+sin(k*5)*27
  if(L===2){
   let h=84+rand()*162
   pine(x,y+47,h,'#476ca3',true)
   oval(x,y+100,138,124,grad(y-20,140,'#e8f9ff','#a3c7e8'))
  }else if(L===0){
   if(k<7||k>11)pine(x,y+34,114+rand()*125,pink?'#876391':'#34948f')
   thicket(x,y+42,56+rand()*44,rand,pink)
  }else{
   at(x,y)
   box(-42,-53,85,200,2,hgrad(-42,85,'#4f2963','#734287','#4a255c'))
   for(let j=-1;j<2;j++)box(j*25-5,-38,10,26,[5,5,1,1],grad(-38,26,'#ffe899','#ff9f5e'))
   box(-42,-58,85,7,2,grad(-58,7,'#f2b3a0','#b86985'))
   end()
  }
 }
 // Soft ground-level depth mist
 box(0,440,1920,90,0,grad(440,90,'#ffffff00',L===2?'#dff4ff38':L===3?'#ffaad422':'#d9ffe022','#ffffff00'))
}
function lantern(x,y,s=1){
 at(x,y,s)
 glow(0,0,82,'#ffdc72a6')
 // Wrought-iron lantern frame with warm glass panes
 path('M-16 -17H16L11 16H-11Z',grad(-16,32,'#ffaa2b','#fffcc4','#ffbd52'),'#69314b',2.6)
 path('M0 -17V16M-8 -17L-6 16M8 -17L6 16',null,'#8c425288',1.4)
 path('M-19 -16L0 -30L19 -16ZM-14 17H14L0 27Z',grad(-30,57,'#cf6a5b','#78344b'),'#5c2942',2.5)
 star(0,0,12,'#fffef0')
 oval(0,30,3.2,5.2,'#ffcb59');end()
}
function oak(pink){
 let rand=seed(97)
 at(395,552)
 const bark=hgrad(-160,310,'#3b2552','#78445c','#b86a5c','#4a294d')
 path('M-161 5Q-63 -56 -86 -267Q-89 -359 -215 -420L-85 -389L-109 -466H48L21 -393Q96 -445 258 -471Q82 -399 45 -346C-9 -261 -22 -59 64 -21L117 8Z',bark,'#3e2447',4.2)
 // Detailed bark grain highlights & deep wood fissures
 path('M-26 -45C-6 -124 -75 -297 38 -386C-46 -273 -8 -71 38 -29L2 -38L14 -19Z M-42 -354Q-93 -246 -50 -125Q-63 -264 -42 -354 M-24 -332Q13 -425 194 -448Q35 -419 -24 -332','#f5a67362')
 path('M-70 -393C-137 -223 -21 -176 -101 -38M-55 -96Q-82 -268 -19 -329M-34 -267Q-57 -129 19 -29M-36 -344L-64 -422M-95 -310Q-80 -210 -110 -110',null,'#3b2045',4.2)
 // Tree hollow with bark lip
 oval(-42,-210,21,44,'#572e52','#de8464',4.5,.13);oval(-42,-210,10,25,'#2a1836')
 // Storybook timber door & leaded-glass cottage window nestled into the oak trunk
 box(-80,-124,90,126,[45,45,4,4],grad(-124,126,'#6e405e','#422442'),'#de8e68',5)
 box(-68,-112,68,113,[34,34,0,0],grad(-112,113,'#b5655c','#783847'),'#3d213b',3.5)
 for(let x=-55;x<0;x+=13)box(x,-81,2.5,81,1,'#5c263e')
 // Stone threshold step
 box(-74,-4,80,10,4,grad(-4,10,'#c9b8c7','#85738c'),'#47354d',2)
 glow(-34,-73,74,'#ffc5549c')
 oval(-34,-73,21,21,rgrad(-38,-77,2,23,'#fffce0','#ffd85e','#e6943c'),'#612e45',4.5)
 path('M-54 -73H-14M-34 -93V-53',null,'#8f463d',3.5)
 oval(-12,-37,6,6,rgrad(-14,-39,0,6,'#fff8b8','#e89f3c'),'#632b45',2)
 // Mossy roots & ferns around the trunk base
 for(let j=0;j<14;j++)rosette(rand()*240-120,-10,1+rand(),rand)
 for(let i=0;i<40;i++){
  let x=rand()*576-276,y=-478+rand()*80-abs(x)*.13
  thicket(x,y,56+rand()*74,rand,pink)
 }
 // Hanging ivy vines with sunlit leaves & blossoms
 for(let a of [-99,78,129,244,303]){
  let h=84+rand()*165
  for(let j=0;j<h;j+=5){
   let X=a+sin(j*.034+a)*10,Y=j-480
   oval(X,Y,2,4,'#226b56')
   if(j%20===0)leaves(X,Y,.64,j%40?2.45:-2.45,'#1f7d52','#8dd455')
   if(j>70&&j%55===0)flower(X,Y,9,'#ff9da7')
  }
 }
 for(let a of [171,339]){
  let y=a===171?-268:-335
  box(a-1,-480,3,y+458,1,'#5c3857')
  lantern(a,y,a===171?1:.74)
 }
 for(let i=0;i<34;i++){
  let x=rand()*540-226,y=-428+rand()*48-abs(x)*.17
  flower(x,y,5+rand()*7,i%3?'#ffc8c2':'#ff739b')
 }
 end()
}
function crystal(x,y,s,a=0){
 at(x,y,s,s,a)
 // Faceted quartz/amethyst prism with internal refraction highlight
 path('M-12 0L-15 -38L0 -62L14 -38L10 0Z',grad(-62,62,'#ffffff','#4cfaf0','#6d5be6'),'#3e2d70',2)
 path('M0 -62L-4 -32L-2 0H10L14 -38L-4 -32Z','#9e8aff99')
 path('M-15 -38L0 -62L-4 -32Z','#ffffffcc')
 path('M-12 0L-15 -38L-4 -32L-2 0Z','#52e3f555')
 star(-4,-42,5,'#ffffff')
 end()
}
function arch(){
 at(183,0)
 for(let i of [-1,1]){
  at(i*158,0)
  // Fluted marble palace columns with gold-leaf capitals & moldings
  box(-40,0,80,600,0,hgrad(-40,80,'#3d1b52','#7a3b82','#b5437c','#4a2159'),'#3b1b4f',4.5)
  for(let fx of [-26,-10,10,26])box(fx,0,3.5,585,0,fx<0?'#f5ab8a88':'#2c103b55')
  for(let y of [145,425]){
   box(-50,y,100,40,6,grad(y,40,'#f28b74','#b84b68'),'#471d52',3.5)
   box(-52,y+26,104,10,4,grad(y+26,10,'#fff099','#e09343'))
   for(let j=-1;j<=1;j++)star(30*j,y+13,11,'#ffea8a')
  }
  end()
 }
 path('M-160 0H160V160Q126 156 99 72Q0 161 -99 72Q-126 156 -160 160Z',grad(0,160,'#3c1952','#692d7a'),'#ffb875',5.5)
 // Delicate golden arabesque arch trim
 path('M-150 144Q-120 138 -98 62Q0 145 98 62Q120 138 150 144',null,'#ffe89988',2)
 box(-2,115,4,97,2,'#ffc766');lantern(0,218,1.42)
 end()
}
function butterfly(x,y,s,i){
 const pal=[['#ff839b','#ffbc58'],['#76dfff','#b595ff'],['#ffe066','#ff8da8'],['#a3f7b5','#74e3ff']][i%4]
 at(x,y,s,s,.4*sin(t*4+i))
 for(let a of [-1,1]){
  at(0,0,a*(.58+.39*sin(t*13+i)),1)
  oval(7,-4,9.5,6.5,pal[0],'#6e2c52',1.6,-.7)
  oval(5,5,6.5,5,pal[1],'#6e2c52',1.6,.4)
  oval(10,-6,3.2,2.2,'#fff9eb')
  oval(7,5,2,1.5,'#fff5e0aa')
  end()
 }
 oval(0,0,2,6,'#592b42');end()
}
function drawAurora(){
 c.save()
 for(let b=0;b<3;b++){
  c.beginPath()
  let baseY=70+b*40
  c.moveTo(0,baseY+160)
  for(let x=0;x<=W+60;x+=55){
   let y=baseY+sin(x*.0045+t*(.5+b*.18)+b*2)*26+cos(x*.009-t*.4)*14
   c.lineTo(x,y)
  }
  c.lineTo(W+60,baseY+175);c.lineTo(0,baseY+175);c.closePath()
  let cols=[['#42ffca48','#78f0ff26','#78f0ff00'],['#a787ff3e','#65ffd422','#65ffd400'],['#ff88d434','#8ce8ff1e','#8ce8ff00']][b]
  c.fillStyle=grad(baseY-30,200,...cols);c.fill()
 }
 c.restore()
}
function drawRainbow(alpha){
 if(alpha<=.02)return
 c.save();c.globalAlpha=alpha*.48
 let cx=W*.58,cy=455,cols=['#ff7799','#ffb866','#fff27a','#7eeea8','#78dcff','#b995ff']
 for(let i=0;i<cols.length;i++){
  c.beginPath();c.arc(cx,cy,322-i*13,Math.PI,0)
  c.strokeStyle=cols[i];c.lineWidth=13;c.stroke()
 }
 c.restore()
}
function drawSunbeams(){
 c.save()
 for(let i=0;i<4;i++){
  let x=(140+i*420-cam*.28)%1760
  if(x<-220)x+=1760
  c.beginPath();c.moveTo(x,-40);c.lineTo(x+115,-40);c.lineTo(x+285,560);c.lineTo(x+115,560);c.closePath()
  c.fillStyle=grad(-40,600,'#fff8c42b','#fff6c20c','#fff6c200');c.fill()
 }
 c.restore()
}
function sky(offset){
 if(!scenery)scenery={far:sprite(1920,720,L===1?cellar:vista)}
 if(offset>0){
  box(0,-offset,W,offset+1,0,grad(-offset,offset,['#2a6ad4','#0e0d24','#1e3682','#140a36'][L],['#3ca8f2','#1b1730','#2f4ca3','#211152'][L]))
  if(H>920||L>=2)for(let i=0;i<36;i++)star(i*149%W,-i*57%offset,2+i%3,'#ffffff8e')
  if((L===0||L===2)&&offset>260){
   cloud(W*.27,-76,.75);cloud(W*.84,-125,.52)
  }
 }
 if(H>720)box(0,719,W,H,0,['#332647','#1b1730','#2e4480','#3d1d52'][L])
 for(let x=-round(cam*(L===1?.56:.19))%1920;x<W;x+=1920){
  c.drawImage(scenery.far,x,0)
  if(L===1)for(let i=43;i<1920;i+=480)if(x+i>-50&&x+i<W+50)fire(x+i)
  if(L===2){
   for(let i=0;i<5;i++){
    let cx=x+543+i*151-22*(.6+seed(i+9)()*.36),cy=380+sin(i)*28-76
    if(cx>-40&&cx<W+40)for(let k=0;k<3;k++){
     let p=(t*16+k*14+i*7)%44
     oval(cx+sin(t*2+k+i)*7,cy-p,5+p*.18,4+p*.12,'#ffffff44')
    }
   }
  }
 }
 if(L===2)drawAurora()
 if(L===3){
  let cycle=t%7.5
  if(cycle<1.1){
   let k=cycle/1.1,sx=W*.85-k*480,sy=42+k*145
   path('M'+sx+' '+sy+'L'+(sx+95)+' '+(sy-28),null,grad(sy-28,28,'#fff8c400','#fffde4cc'),3)
   star(sx,sy,8,'#fffee0',4,null,t*6)
  }
  for(let i=0;i<9;i++){
   let lx=(i*213+sin(t*.45+i)*26+W-cam*.24%W)%W
   let ly=440-(t*15+i*58)%440
   glow(lx,ly,28,'#ffcf6a48')
   box(lx-5,ly-7,10,14,4,'#ffe99e','#c66b56',1.4)
  }
 }
 if(L===1){
  for(let i=0;i<22;i++){
   let wx=(i*137+sin(t*.8+i)*28+W-cam*.42%W)%W
   let wy=560-(t*24+i*47)%470
   glow(wx,wy,22,i%2?'#4ff6ff44':'#c88aff44')
   oval(wx,wy,2.6,2.6,'#ffffffcc')
  }
  return
 }
 const bloom=L===0?min(1,max(0,(cam-finish*.35)/620,orchardTime===null?0:(t-orchardTime)/3)):0
 if(L===0)drawRainbow(.22+bloom*.78)
 for(let i=0;i<2;i++){
  if(i===1&&!bloom||i===0&&bloom===1)continue
  if(!scenery[i]){
   const middle=sprite(1920,672,()=>woodland(i))
   const near=L===0?sprite(880,820,()=>{c.translate(30,190);oak(i)}):
    L===3?sprite(410,620,()=>{c.translate(22,0);arch()}):null
   scenery[i]={middle,near}
  }
  const {middle,near}=scenery[i]
  c.globalAlpha=i?bloom:1
  for(let x=-round(cam*.39)%1920;x<W;x+=1920)c.drawImage(middle,x,0)
  if(near){
   const interval=L===3?1100:1580
   for(let x=(L===3?-110:-322)-round(cam*.69)%interval;x<W;x+=interval){
    if(x+near.width<=0)continue
    if(L===3&&offset>0)c.drawImage(near,0,0,near.width,1,x,-offset,near.width,offset+1)
    c.drawImage(near,x,L===3?0:-190)
   }
  }
 }
 c.globalAlpha=1
 if(L===0)drawSunbeams()
 if(L===2)for(let i=0;i<115;i++){
  let sx=(i*149+sin(i+t*1.1)*18+W-cam*.14%W)%W,sy=(i*67+t*(38+i%3*12))%580
  if(i%9===0)star(sx,sy,4.2,'#ffffffcc',6,null,t+i)
  else oval(sx,sy,1.2+i%3,1.2+i%3,'#ffffffaa')
 }
 if(!L){
  if(orchardTime!==null&&t-orchardTime<5){
   const age=t-orchardTime
   for(let i=0;i<16;i++){
    butterfly(orchardX-cam+age*(80+i*15)+43*sin(i+age*2),487-age*(70+i*11)+sin(i*4+age*4)*25,.84,i)
   }
  }
  for(let i=0;i<7;i++)butterfly((340+i*331+sin(t*.72+i)*68+W-cam*.83%W)%W,305+sin(t*2+i*21)*44,.72+i%3*.16,i)
  for(let i=0;i<30;i++)oval((i*173+t*26+sin(t+i)*28+W-cam*.61%W)%W,(i*67+t*29)%558,5,2.4,bloom>.5?'#ffacc2':'#fff1a6',null,0,t+i)
  for(let i=0;i<12;i++){
   let fx=(i*197+sin(t*.9+i*2)*42+W-cam*.75%W)%W,fy=280+(i*83)%230+cos(t*1.4+i)*20
   glow(fx,fy,19+sin(t*4+i)*5,'#ffe86f58')
   oval(fx,fy,2.5,2.5,'#fffee0')
  }
 }
 for(let i=0;i<38;i++)star((i*157+t*12)%W,180+(i*59)%368+sin(t*3+i)*13,3+sin(t*3+i)*2,'#fffdd1')
}
function foreground(){
 for(let i=0;i<6;i++){
  let fx=(i*311+sin(t*.6+i*3)*38+W*2-cam*1.18%W)%W
  if(L===0){
   let fy=545+sin(t*1.2+i)*18
   glow(fx,fy,24,'#ffef8a2c');oval(fx,fy,3,3,'#fffed688')
  }else if(L===1){
   let fy=555-(t*18+i*90)%180
   glow(fx,fy,26,'#57f6ff24');oval(fx,fy,2.5,2.5,'#c7ffff77')
  }else if(L===2){
   let fy=(i*119+t*78)%640
   oval(fx,fy,5.5,5.5,'#ffffff38')
  }else{
   let fy=550-(t*14+i*85)%240
   glow(fx,fy,28,'#ffcf7728');star(fx,fy,4,'#fff4b877',4)
  }
 }
}
function mushroom(x,y,s){
 at(x,y,s,s,.13)
 box(-7,-23,14,24,5,hgrad(-7,14,'#e3c494','#fff4cf','#cfa87a'),'#783c52',1.8)
 // Detailed gills underneath cap
 oval(0,-22,22,5,'#f0d6b4','#8f5b58',1)
 path('M-25 -22C-24 -52 17 -59 25 -25Q23 -14 -25 -22',rgrad(-6,-40,3,32,'#ffc97d','#ff4e5e','#9e2144'),'#7d2f44',1.9)
 oval(-10,-36,6,4,'#fffada',null,0,-.7);oval(8,-30,5,4,'#fff2dc')
 oval(5,-40,3,2,'white');end()
}
function meadow(w,air,rand){
 // Lush swaying grass blades, ferns, wildflowers & toadstools
 if(!air)for(let i=12;i<w-10;i+=17){
  let r=rand(),v=rand()
  if(r>.68)rosette(i,2,.75+v*.78,rand)
  else for(let j=-1;j<2;j++)leaves(i+j*6,2,.32+v*.44,j*.63,'#2f9c54','#92e34d')
  if(v>.54){
   let h=14+r*20
   path(`M${i} 2Q${i+sin(i)*5} ${-h/2} ${i} ${-h}`,null,'#2f8f4e',3)
   flower(i,-h,5+v*5,['#fffef5','#ff8fb5','#ffd44a'][Math.floor(r*3)])
  }
  if(r<.05){mushroom(i,-1,.76+v*.64);mushroom(i-23,0,.58)}
 }
 let h=air?64:340
 // Rich layered earth strata with embedded mossy pebbles & roots
 box(0,5,w,h,air?26:14,grad(0,210,'#9e5256','#6b3c50','#412845','#332647'),air?'#422447':null,2.5)
 // Subsoil ambient occlusion shadow directly beneath the turf overhang
 box(2,18,w-4,16,4,'#26142e48')
 // Embedded river pebbles with top highlight & shadow rim
 for(let i=0;i<w/13;i++){
  let x=14+rand()*(w-28),y=air?42:40+rand()*145,r=3.5+rand()*11.5
  oval(x,y+1.5,r,r*.56,'#24142e66',null,0,rand()-.5)
  oval(x,y,r*.92,r*.5,grad(y-r*.5,r,'#a8706e','#57364f'),null,0,rand()-.5)
  oval(x-r*.2,y-r*.16,r*.45,r*.2,'#ffd1a838')
 }
 // Textured twisting tree roots in the soil bank
 for(let i=36;i<w-45;i+=63+rand()*117){
  at(i,26,.6+rand()*.5,air?.38:.66+rand()*.58)
  path('M-19 0Q12 33 -21 61Q3 45 4 34Q8 62 44 87Q21 61 19 42L50 57Q13 34 22 0',grad(0,85,'#c77258','#753f4b'))
  path('M-7 0Q20 41 36 42L13 34L14 56Q2 36 -7 0','#f2ac7955')
  end()
 }
 // Multi-tiered organic mossy turf overhang with sunlit grass blades
 for(let l=0;l<3;l++){
  let Y=24-l*9.5,col=['#125946','#2f9e4c','#8ed93b'][l]
  box(-3,0,w+6,Y+4,10,col)
  for(let i=12;i<w;i+=22)oval(min(i,w-10),Y,17,7+rand()*10,col)
 }
 box(-4,-3,w+8,10,6,grad(-3,10,'#ecff8a','#9ce043'))
 for(let i=8;i<w;i+=16){
  oval(i,5,9,2+rand()*4,'#d9fa6e')
  if(rand()<.45)oval(i,0,5,1.8,'#ffffd6')
 }
 // Hanging ivy tendrils along the bank edge
 for(let i=22;i<w-25;i+=90+rand()*155){
  let n=air?3:3+rand()*6
  for(let j=0;j<n;j++){
   let a=i+9*sin(j*.7),y=15+j*11
   leaves(a,y,.58,j%2?-2.5:2.5,'#126652',j%3?'#5cc254':'#a9e34d')
   if(j===2&&!air)flower(a-9,y,6,'#ff9b94')
  }
 }
}
function masonry(w,air,rand){
 let rows=air?2:11
 box(0,0,w,rows*30,8,'#211b36')
 if(!air)for(let i=36;i<w-23;i+=115+rand()*220){
  glow(i,-14,95,'#27ebed6e')
  for(let j=-1;j<=1;j++)crystal(i+j*9,2,j?.42+rand()*.46:.9+rand()*.52,j*.52)
 }
 for(let j=0;j<rows;j++)for(let i=j%2?-42:0;i<w;i+=84){
  let x=max(0,i),width=min(i+82,w)-x
  if(width<=0)continue
  let topCol=j?(rand()<.4?'#524b70':'#413e61'):'#9b92b8'
  let botCol=j?'#2b2645':'#6d658a'
  box(x,j*30,width,28,5,grad(j*30,28,topCol,botCol))
  // Chiseled top specular bevel & bottom mortar shadow
  box(x+2,j*30+1,width-4,4,2,j?'#847ca366':'#e6e3f788')
  box(x+2,j*30+25,width-4,2,1,'#14102488')
  if(!j&&width>40)star(x+width/2,14,9,'#9effec')
  else if(rand()<.34)oval(x+width*.5,15+j*30,6,3,'#1b163044')
  if(j===0&&rand()<.25)oval(x+width*.4,28,16,3.5,'#35968a66')
 }
}
function frost(w,air,rand){
 if(!air)for(let i=29;i<w-28;i+=96+rand()*135){
  oval(i,-2,34,14,grad(-16,18,'#ffffff','#c7e5fa'))
  for(let j=0;j<4;j++)leaves(i-9,-3,.42+rand()*.74,j*.56-1,'#4792c4','#94eeff')
 }
 // Layered translucent glacial ice strata with internal crystalline cracks
 box(0,4,w,air?48:340,9,grad(0,210,'#8ad4fa','#506cb3','#2a3f7d'))
 for(let i=24;i<w-24;i+=68){
  path(`M${i} 22L${i+16} ${air?42:88}L${i+6} ${air?46:138}`,null,'#d9f9ff33',2)
  path(`M${i+28} 18L${i+14} ${air?36:64}`,null,'#ffffff26',1.4)
 }
 // Faceted hanging frost icicles with bright specular edges
 for(let i=0;i<w-28;i+=28){
  at(i,18,1,air?.48:rand()*.8+.6)
  path('M0 0H29L9 79Z',grad(0,79,'#bdf1ff','#66b5e8'))
  path('M0 0L16 0L9 79Z','#e8fcff')
  path('M1 0L9 76',null,'#ffffffaa',1.3)
  end()
 }
 // Sunlit snowdrifts with soft blue ambient underside shadow
 for(let i=17;i<w;i+=31){
  oval(min(i,w-10),15,21,8+rand()*12,'#a4d0f088')
  oval(min(i,w-10),11,20,7+rand()*11,grad(2,20,'#ffffff','#dcf6ff'))
 }
 box(-4,-5,w+8,20,10,grad(-5,20,'#ffffff','#e0f5ff'))
 box(2,-4,w-4,4,2,'#ffffff')
}
function mosaic(w,air){
 // Polished royal plum marble & gilded arabesque tiles
 box(0,0,w,air?55:340,9,grad(0,200,'#bf487f','#69226e','#3d1c52'))
 // Subtle diagonal marble veins
 for(let i=16;i<w-16;i+=74)path(`M${i} 48Q${i+22} 85 ${i-8} 135`,null,'#ffffff16',1.8)
 for(let i=24;i<w-21;i+=48){
  at(i,23)
  path('M-24 0L0 -18L24 0L0 19Z',grad(-18,37,'#7d4ca3','#492469'),'#ffd073',2)
  star(0,0,11,'#ffb45e');star(0,0,6,'#fffed4')
  if(!air)path('M-19 26L0 11L19 26V99L0 63L-19 99Z',grad(11,88,'#632c70','#3f194d'),'#d96b8c',1.6)
  end()
 }
 box(-4,-3,w+8,12,6,grad(-3,12,'#fff4a6','#f2b046'),'#b56b38',1.4)
 box(0,-2,w,3.5,2,'#fffce0')
 box(0,41,w,7,3,grad(41,7,'#ffcf6e','#d4773d'))
}
function cloudLedge(g){
 at(g.x,g.y+(g.crumble?g.crumble.sink:0))
 let w=g.w
 glow(w/2,12,w*.55,'#d4f7ff48')
 box(0,2,w,28,16,grad(2,28,'#ffffff','#d9f2ff','#a6cceb'),'#80afd9',2.4)
 for(let x=18;x<w-12;x+=28)oval(x,4,22,13,grad(-8,20,'#ffffff','#edfaff'))
 for(let i=0;i<3;i++)star(22+i*(w-44)/2,14,5+sin(t*4+i)*1.5,'#ffefa0')
 end()
}
function ground(g){
 if(g.ride)return ride(g)
 if(g.key)return lightBridge(g)
 if(g.style==='cloud')return cloudLedge(g)
 let dy=g.crumble?g.crumble.sink:0
 if(!g.image)g.image=sprite(g.w+100,104+(g.air?97:360),()=>{
  at(50,104)
  ;[meadow,masonry,frost,mosaic][L](g.w,g.air,seed(g.x+31))
  end()
 })
 c.save()
 if(g.crumble&&g.crumble.gone)c.globalAlpha=.25
 c.drawImage(g.image,g.x-50,g.y-104+dy)
 if(g.ice){
  box(g.x,g.y-4+dy,g.w,12,6,grad(g.y-4,12,'#ffffff','#a6f5ff','#4fbdf5'),'#e0ffff',2)
  for(let i=20;i<g.w-20;i+=54){
   let sh=(t*42+i)%(g.w-24)
   star(g.x+12+sh,g.y+1+dy,4.5,'#ffffff',4,null,t*2)
  }
 }
 if(g.crumble&&!g.crumble.gone){
  let shake=g.crumble.timer>0?sin(t*36)*2.5:0
  box(g.x+6+shake,g.y+4+dy,g.w-12,8,4,'#7df8ff66')
  for(let i=24;i<g.w-16;i+=36)star(g.x+i+shake,g.y+8+dy,5,'#fffab8',4)
 }
 c.restore()
}
function ride(g){
 at(g.x,g.y)
 const w=g.w
 glow(w*.5,4,102,'#fffba466')
 if(L===0){
  path('M-8 0Q91 76 190 0Z',grad(0,48,'#2ba898','#13525c'),'#144454',3.5)
  oval(91,1,98,12,grad(-10,24,'#a8eb54','#5fb83b'),'#225c54',2.5)
  for(let i=0;i<5;i++)oval(26+i*32,-1,13,4,'#e8ff85')
  for(let x of [6,175])for(let i=-1;i<=1;i++)oval(x+i*7,-10,7,16,i?'#ff8baf':'#ffd9d1','#a63868',1.8,i*.69)
 }else if(L===1){
  for(let x of [21,160]){
   box(x-3,-640,6,642,2,'#2c1f3d')
   for(let i=0;i<24;i++)box(x-5,-i*25,10,16,5,null,'#a895a8',2.8)
  }
  box(-5,0,w+10,34,8,grad(0,34,'#a8566d','#662d47'),ink,3.5)
  for(let x=14;x<w;x+=37)star(x,17,10,'#76fff5')
  box(-7,-3,w+14,10,4,grad(-3,10,'#fff099','#d48d44'),ink,2)
 }else if(L===2){
  frost(w,true,seed(144))
  for(let i=0;i<6;i++)star(i*33,18,8,'#78c5f7',6)
 }else{
  for(let x of [4,178])for(let j=0;j<4;j++)box(x-6+j*4,4,3,28+sin(t*4+j)*5,1,'#ffe08a')
  path('M-5 -7Q42 3 91 0T187 -7L182 13Q91 32 0 13Z',grad(-7,32,'#eb3f88','#961f5e'),'#ffcf66',3.5)
  for(let x=21;x<179;x+=28)star(x,10,7,'#fff6bd')
 }
 for(let j=0;j<5;j++)star((j*37+t*32)%w,43+sin(t*4+j)*8,4,'#ffffcd')
 end()
}
function lightBridge(g){
 at(g.x,g.y)
 glow(g.w/2,8,g.w*.68,'#fff59d4a')
 box(-3,-2,g.w+6,21,11,grad(0,20,'#ffffe0','#ffd166','#fa7e83'),'#fffee0',2.8)
 for(let j=0;j<5;j++)star(14+j*25,10,8,'#fffdd9',5)
 for(let j=0;j<6;j++)star(7+j*21,30+sin(t*4+j)*8,4,'#ffec93')
 end()
}
function pond(x,b){
 let w=b-x
 at(x,568)
 // Translucent depth-graded water with shimmering sunlit caustics & sky reflections
 box(0,0,w,H,0,grad(0,175,...[
 ['#9cfff2','#24b8d6','#1c4a9c'],['#85e8ff','#545ed4','#211b36'],
 ['#d4fcff','#44b8e8','#2b4280'],['#ffbddf','#a358d9','#3d1d52']][L]))
 // Animated shimmering light caustics below surface
 for(let i=0;i<w/26;i++){
  let cx=18+(i*67+sin(t*1.8+i)*18)%(max(30,w-36))
  let cy=26+i*29%95
  oval(cx,cy,18+sin(t*3+i)*5,3,'#e6ffff38')
 }
 // Specular surface ripples & shore foam
 for(let i=6;i<w;i+=14){
  let wy=1+sin(t*4+(x+i)*.06)*3
  oval(i,wy+2,11,4,'#ffffff55')
  oval(i,wy,9,3.5,'#e8ffff')
 }
 for(let i=0;i<w/19;i++)oval(21+i*79%(max(45,w-44)),12+i*41%103+sin(t*3+i)*4,8+i%6,2,'#d9ffff85')
 // Detailed swimming koi fish with translucent fins & shadows
 for(let j=0;j<2;j++){
  let a=t*.98+j*2+x
  at(w*.5+(w*.5-29)*sin(a),36+j*33+sin(a*4)*6,cos(a)>0?1:-1,1)
  oval(0,6,15,6,'#0e244233')
  path('M-8 0L-25 -10Q-19 0 -25 10Z',grad(-10,20,'#ffcf6b','#ff8b47'))
  oval(0,0,15.5,9,grad(-9,18,'#ffb870','#f5764c','#c94b3a'))
  oval(3,3,9,4,'#ffe8a6')
  oval(8,-2,2.2,2.2,ink);oval(8.6,-2.6,.7,.7,'white')
  oval(20,-10-(t*15+j*7)%27,3,3,null,'#d9ffff',1)
  end()
 }
 // Detailed water lilies with shaded pads & layered lotus petals
 if(!L||L===3)for(let a of [28,w-32]){
  if(a>w-15||a<15)continue
  at(a,sin(t*3+a)*2)
  oval(0,2,27,7,'#122e4238')
  oval(0,0,26,6,L===3?'#6e3478':'#349664');oval(0,-2,24,4,L===3?'#d684cc':'#b8f05b')
  for(let i=-2;i<=2;i++)oval(i*5,-9,4.2,12,i%2?'#ff7ba8':'#ffcce0','#ffffff55',.7,i*.55)
  oval(0,-7,7,4,'#ffe478')
  if(L===3)glow(0,-10,26,'#ffdf7566')
  end()
 }
 end()
}
function bubble(x,y){
 let r=65+sin(t*4)*2
 oval(x,y,r,r,rgrad(x-18,y-22,4,r,'#ffffff38','#78f8ff22','#c98cff33'),'#b8ffff',2.6)
 at(x,y,r/65)
 path('M-53 -24Q-45 -44 -24 -52M25 51Q45 43 51 24',null,'#ffffffd8',4)
 oval(-30,-34,11,5,'#ffffff99',null,0,-.65)
 for(let i=0;i<3;i++)star(65*cos(t+i*2.1),65*sin(t+i*2.1),7,'#fff')
 end()
}
function beacon(){
 glow(0,-8,92,'#ffde34dc')
 box(-10,10,20,40,4,hgrad(-10,20,'#5e2c42','#99506b','#54273b'),ink,2.6)
 box(-18,37,36,13,3,grad(37,13,'#ffe885','#cf823a'),ink,2.6)
 oval(0,-3,31,31,rgrad(-8,-10,2,32,'#b363a8','#783370','#4f2152'),'#ffdf85',4.5)
 star(0,-5,24+sin(t*5)*3,grad(-28,48,'#fff8a8','#ffa836'),5,'#fff7b2')
 star(0,-6,11,'#fff9c4',5)
}
function treasure(){
 glow(0,-27,88,'#ffd754ab')
 oval(0,1,36,7,'#1d112944')
 // Wood-planked reinforced storybook treasure chest with brass straps & sapphire lock
 box(-33,-56,66,55,[17,17,6,6],grad(-56,56,'#c4683b','#8f333a','#4f213d'),ink,3.4)
 for(let py of [-44,-24,-12])path(`M-31 ${py}H31`,null,'#4a1d3266',1.8)
 for(let x of [-25,16]){
  box(x,-54,9,52,4,hgrad(x,9,'#d48535','#ffea85','#ba6d2c'),ink,1.8)
  for(let ry of [-46,-14])oval(x+4.5,ry,2,2,'#fff8c4')
 }
 box(-35,-34,70,10,3,grad(-34,10,'#fff094','#d98e3b'),ink,1.8)
 path('M-13 -35Q0 -43 13 -35L11 -19L0 -12L-11 -19Z',grad(-42,30,'#d4ffff','#54f0ff','#2f9ed4'),ink,2.4)
 star(0,-28,8,'#fff')
 for(let i=0;i<4;i++)star(sin(i*42)*29,-70+sin(t*4+i)*8,4+sin(t*4+i)*3)
}
function mushroomPadArt(o){
 let b=o.boing||0,sx=1+sin(b*Math.PI*3)*b*.32,sy=1-sin(b*Math.PI*3)*b*.26
 at(0,0,sx,sy)
 glow(0,-28,72,L===1?'#4dfaff66':'#ff8cb666')
 oval(0,1,34,6,'#1f142e38')
 box(-14,-28,28,28,8,hgrad(-14,28,'#dec095','#fff7dc','#c9a279'),ink,2.6)
 // Detailed pleated mushroom gills beneath cap
 oval(0,-24,42,10,L===1?'#80c9e0':'#f0d4b8',ink,2)
 path('M-46 -24C-46 -65 46 -65 46 -24Q0 -10 -46 -24Z',L===1?rgrad(-12,-46,4,52,'#c9ffff','#5eb8ff','#4c37a3'):rgrad(-12,-46,4,52,'#ffb8d0','#ff4775','#a61e4d'),ink,3)
 oval(-19,-42,8.5,5,'#fff9eb',null,0,-.45);oval(18,-40,7.5,4.5,'#fff9eb',null,0,.35);oval(0,-50,6.5,3.5,'#ffffff')
 path('M-11 -31L0 -41L11 -31',null,'#fffbe6',3.8)
 end()
}
function updraftArt(o){
 let w=o.w||92,h=o.h||260
 const cols=[['#9effa844','#fff6a088','#ffffff'],['#54f7ff44','#b58cff88','#e2ffff'],['#4effca48','#8ee4ff88','#ffffff'],['#ffd77844','#ff9be488','#fffad6']][L]
 box(-w/2,-h,w,h,w/2,grad(-h,h,cols[0].slice(0,7)+'00',cols[0],cols[0].slice(0,7)+'18'))
 for(let i=0;i<4;i++){
  let p=(t*1.2+i*.25)%1,yy=-p*h,xx=sin(p*8+i*2)*(w*.26)
  c.save();c.globalAlpha=sin(p*Math.PI)*.85
  path('M'+(xx-12)+' '+(yy+26)+'Q'+(xx+10)+' '+yy+' '+(xx-6)+' '+(yy-26),null,cols[1],3.5)
  star(xx+sin(i*3)*14,yy,5,cols[2],4)
  c.restore()
 }
 oval(0,-2,w*.42,8,cols[1],cols[2],2)
}
function blossomArt(o){
 let open=o.open?min(1,(t-o.open)*2.8):0
 glow(0,-30,56+open*38,'#ff9ed477')
 box(-5,-26,10,26,4,hgrad(-5,10,'#21784a','#50c778','#1f6e44'),ink,2.2)
 leaves(-4,-10,.72,-1.1,'#228252','#86e35c')
 leaves(4,-10,.72,1.1,'#228252','#86e35c')
 at(0,-28)
 for(let i=-2;i<=2;i++){
  let spread=i*(.18+open*.52)
  at(0,0,1,1,spread)
  path('M0 0Q-14 -18 0 -39Q14 -18 0 0Z',grad(-39,39,'#ffe0ed',i%2?'#ff6ea4':'#ffa3c7','#b83770'),'#8f2e5d',2)
  path('M0 -3V-31',null,'#ffffff55',1.3)
  end()
 }
 if(open>.3)star(0,-16,12*open,'#fff799',5)
 else oval(0,-20,6,6,rgrad(-2,-22,0,7,'#fffce0','#ffcf4d'))
 end()
}
function icicleArt(o){
 let shake=o.state==='shake'?sin(t*48)*4:0
 at(shake,0)
 glow(0,22,46,'#8fe8ff55')
 path('M-18 0H18L6 48L0 68L-7 46Z',grad(0,68,'#ffffff','#96e8ff','#4b92db'),'#345f99',2.2)
 path('M-8 0H4L0 58Z','#edfeff')
 path('M-18 0H-8L-7 46Z','#70c7f588')
 star(-2,18,5,'#ffffff',4)
 if(o.state==='shake'){
  star(sin(t*20)*16,28,6,'#ffffff',6)
  oval(0,-16,13,13,'#ea335a',ink,2);label('!',0,-15,18,'white')
 }
 end()
}
function wingedFoe(o){
 at(0,-31)
 let swoop=o&&o.swoop>0
 if(swoop)glow(0,0,48,'#d88cff66')
 for(let j of [-1,1]){
  at(0,0,j,1)
  at(12,0,1,1,sin(t*(swoop?24:16))*.55)
  path('M0 0Q13 -34 40 -27Q27 -17 38 1Q22 -3 19 13Q9 5 0 15Z',o?.chill>0?'#7ed9f5':grad(-30,45,'#bd84ff','#6d40a8'),ink,2.5)
  path('M2 -1Q10 -17 28 -21M2 2Q12 -6 29 0M2 5Q10 2 18 11',null,'#492b78aa',1.6)
  end();end()
 }
 path('M-20 -7L-24 -32L-5 -20H5L24 -32L20 -7Q29 19 0 20Q-29 19 -20 -7Z',o?.chill>0?'#5997bf':rgrad(-5,-10,3,28,'#8c66b0','#563775','#372152'),ink,2.6)
 for(let a of [-1,1]){oval(a*9,-3,5,6,swoop?'#ff759b':'#ffdd5f');oval(a*8,-3,2,4,ink);oval(a*9.5,-5,1.2,1.2,'white')}
 path('M-10 6L-5 14L-2 6H2L5 14L10 6Z','white')
 end()
}
function vent(phase){
 const color=['#6ff5a8','#ff7031','#60d8ff','#ff66ad'][L]
 const active=phase>2.73,warn=phase>1.8
 if(warn){
  glow(0,-19,98,color+'bc')
  for(let j=0;j<6;j++)star(24*sin(9*j+t),-8-(t*84+j*51)%(active?137:50),5,'#fff4bf')
  if(active){
   at(0,0,1,1+.07*sin(t*19))
   path('M-28 0Q-43 -36 -21 -78L-17 -50Q6 -67 -5 -120Q24 -93 20 -53L30 -72Q44 -27 28 0Z',grad(-120,120,'#fff5a8',color,'#9e2a4a'),ink,2)
   path('M-15 0Q-24 -26 -7 -53L-5 -28Q13 -45 11 -77Q26 -29 14 0','#fffce0')
   end()
  }else{
   oval(0,-67,16,16,'#ea335a',ink,2);label('!',0,-66,23,'white')
  }
 }
 box(-39,-9,78,17,6,grad(-9,17,'#6e587a','#3d2e47'),ink,2.6)
 for(let j=-2;j<=2;j++)box(j*14-4,-6,8,11,3,warn?color:'#c98f81')
}
function snowBoulder(){
 at(0,-54,1,1,t*4.2)
 oval(0,0,56,56,rgrad(-16,-18,6,60,'#ffffff','#dcf6ff','#6bb4e6'),'#476aa3',3.5)
 for(let j=0;j<7;j++){
  at(0,0,1,1,j*tau/7)
  oval(0,-46,16,8,'#ffffff')
  oval(0,-31,6,3,'#92c5ee');end()
 }
 star(0,0,24,'#a6e2ff',6)
 end()
}
function moonKnight(o){
 const phase2=o.hp<=7
 const charge=o.when===undefined?0:max(0,t-o.when-(phase2?1.3:1.6))
 const hover=phase2?-18-sin(t*4)*14:0
 oval(0,3,62,10,'#1b0e3055')
 if(phase2){
  glow(0,-95+hover,155,'#ff90e048')
  for(let i=0;i<4;i++){
   let a=t*2.4+i*tau/4
   star(cos(a)*82,-95+hover+sin(a)*54,10,'#fff095',4,null,a)
  }
 }
 at(0,hover)
 // Layered velvet starlight cape behind armor
 path('M-52 -115Q-72 -40 -66 10Q0 28 66 10Q72 -40 52 -115Z',grad(-115,140,'#692980','#33144d'),'#ffb86c88',2.5)
 for(let s of [-1,1]){
  at(s*39,-42,s,1)
  path('M-25 -60Q6 -50 39 -66L23 -42L34 -39L16 -23L28 -20L-12 -2Z',grad(-66,64,phase2?'#ecc2ff':'#c499f2','#754db8'),ink,3.5)
  box(-31,11,45,30,11,grad(11,30,'#7e6bb5','#443575'),ink,3.5)
  box(-33,25,48,13,5,grad(25,13,'#ffe385','#cc7a2e'),ink,2.5)
  end()
 }
 at(0,-15+sin(t*3)*4)
 box(-45,-93,90,90,26,hgrad(-45,90,'#4f3d85',phase2?'#d694ff':'#b085e6','#403070'),ink,4.2)
 box(-48,-34,96,12,4,grad(-34,12,'#fff099','#cf8234'),ink,2.6)
 box(-55,-147,110,101,41,hgrad(-55,110,'#4a397d',phase2?'#c788f5':'#9f74d1','#3d2e6b'),ink,4.2)
 box(-45,-116,90,43,20,grad(-116,43,'#1e1336','#3d2961'),'#b89cff55',2.2)
 for(let j of [-1,1]){
  glow(j*19,-95,18,'#ffcf5966')
  oval(j*19,-95,7,10,phase2?'#ff76b2':'#ffd659')
  box(j*52-14,-61,32,39,12,grad(-61,39,'#ffeb8a','#cf7e32'),ink,3.4)
 }
 path('M-54 -118L-68 -165L-28 -146L0 -179L29 -146L68 -165L54 -118Z',grad(-179,61,'#fff39e','#e08d38'),ink,3.5)
 star(0,-141,17,'#ff5199',4,ink)
 path('M-6 -15A24 24 0 1 1 14 -56A21 21 0 0 0 -6 -15',grad(-56,42,'#fffce0','#ffd86b'))
 end()
 end()
 box(-60,-224+hover,120,14,7,ink)
 box(-57,-221+hover,114*max(0,o.hp)/14,8,4,phase2?grad(-221,8,'#ffea85','#ff8b3d'):grad(-221,8,'#ffa8c4','#f24b82'))
 if(charge>0){glow(-65,-42+hover,78*charge,'#ff5252ee');star(-65,-42+hover,24*charge,'#ffec75',8,null,t*5)}
}
