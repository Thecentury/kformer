// Sections advance a shared cursor. Each starts and ends on a safe bank.
// The water below aerial routes is a slower, forgiving way back to solid ground.
function buildLevel(level){
 let x=0,y=540
 function add(kind,x,y,extra={}){
  const o={kind,x,y,start:x,...extra}
  items.push(o)
  return o
 }
 function land(x,y,w,air=false,extra={}){
  const g={x,y,w,air,...extra}
  lands.push(g)
  return g
 }
 function gems(x,y,n,dx=58,rise=30){
  for(let i=0;i<n;i++)add('gem',x+i*dx,y-rise*sin(Math.PI*i/(max(1,n-1))))
 }
 function bank(w,height=y,extra={}){
  y=height
  land(x,y,w,false,extra)
  x+=w
 }
 function ledge(a,b,w,n=0,extra={}){
  land(a,b,w,true,extra)
  if(n)gems(a+29,b-54,n,(w-58)/max(1,n-1),15)
 }
 function lake(w){water.push([x,x+w]);x+=w}
 function friend(act){add('friend',x-158,y,{act})}
 function foe(a,solo=false,hp=2,extra={}){
  add(level===3?'guard':'scorpion',a,y,{hp,solo,...extra})
 }
 function weapon(id){
  bank(370,510)
  add('weapon',x-218,y-52,{id})
  gems(x-112,y-71,2)
 }
 function door(){
  bank(485,510)
  add('door',x-224,y,{hp:3})
  add('potion',x-79,y-56)
 }
 function rescue(count=1){
  for(let i=0;i<count;i++){
   bank(270,i%2?485:540)
   add('scorpion',x-137,y,{good:true})
   gems(x-227,y-121,3,78,40)
  }
 }
 function stairs(reverse=false,style){
  const steps=reverse?[455,345,258,362]:[421,306,363]
  for(let i=0;i<steps.length;i++){
   ledge(x+189*i+28,steps[i],151,3,style?{style}:{})
  }
  add('starRing',x+189*(reverse?2:1)+103,steps[reverse?2:1]-74)
  lake(189*steps.length)
  bank(347,505)
  add('chest',x-182,y)
 }
 function cruise(rise=0,mode='arc'){
  const start=x-19,travel=356,top=min(475,y-46)
  land(start,top,182,true,{ride:{start,top,travel,rise,mode}})
  gems(x+70,top-66,7,60,rise+18)
  lake(500)
  bank(369,490)
  if(rise)ledge(x-358,316,185,3)
  add('potion',x-99,y-55)
 }
 function bridge(){
  bank(358,525)
  const key=add('switch',x-88,y-50)
  for(let i=0;i<4;i++){
   let height=454-(i===1||i===2?85:0)
   land(x+155*i+14,height,127,true,{key})
   gems(x+155*i+42,height-56,2,70)
  }
  lake(620)
  bank(338,525)
  ledge(x-323,389,191)
  add('chest',x-228,389)
 }
 function grove(high=false){
  bank(320,540)
  add(level<=1?'mushroomPad':'spring',x-125,y)
  ledge(x-37,316,194,3)
  bank(385,540)
  add('spikes',x-196,y)
  ledge(x-159,high?232:302,173)
  add('chest',x-70,high?232:302)
  bank(339,495)
  ledge(x-241,365,170,3)
  gems(x-272,y-49,3)
 }
 function patrol(pair=false){
  bank(pair?781:497,515)
  foe(x-256,pair,2,level===3?{caster:true}:{})
  if(pair){foe(x-582,false,2,level===3?{jumper:true}:{});ledge(x-480,377,183,3)}
  else gems(x-369,y-130,4,73,35)
 }
 function bats(n){
  bank(320*n+120,540)
  for(let i=0;i<n;i++){
   let a=x-210-i*320
   add('bat',a,y-100,{base:y-40,hp:1})
   gems(a-88,y-56,4,57,0)
  }
 }
 function vents(n){
  for(let i=0;i<n;i++){
   bank(295,i%2?485:535)
   add('vent',x-154,y,{phase:i*1.27})
   gems(x-225,y-123,3,71,35)
  }
 }
 function snowballs(){
  bank(653,523,{ice:true})
  add('snow',x-330,y-22)
  ledge(x-478,402,165,3,{style:'cloud'})
  ledge(x-257,297,159,3,{style:'cloud'})
 }
 function story(act){
  bank(443,525)
  gems(x-376,y-64,3,57,12)
  friend(act)
 }
 // --- New varied world sections ---
 function mushroomGlade(){
  bank(360,540)
  add('mushroomPad',x-115,y)
  ledge(x-20,295,180,3)
  add('starRing',x+70,222)
  bank(460,540)
  add('slime',x-245,y,{hp:2,theme:'forest'})
  add('blossom',x-95,y)
  ledge(x-250,255,165,0)
  add('gem',x-168,200,{big:true})
 }
 function updraftCanyon(withStarlight=false){
  bank(280,520)
  add('updraft',x-80,y,{w:98,h:280})
  ledge(x+40,260,185,3,level===2?{style:'cloud'}:{})
  if(withStarlight)add('starlight',x+132,202)
  else add('starRing',x+132,195)
  ledge(x+275,335,175,3,level===2?{style:'cloud'}:{})
  lake(470)
  bank(340,510)
  if(level===0)add('blossom',x-160,y)
 }
 function runeCross(){
  bank(280,520)
  for(let i=0;i<3;i++){
   let cy=445-i*48
   ledge(x+i*185+22,cy,145,2,{crumble:{baseY:cy,sink:0,timer:0,gone:false}})
  }
  add('starRing',x+280,290)
  lake(565)
  bank(480,510)
  add('beetle',x-320,y,{hp:2})
  add('chest',x-80,y)
 }
 function beetleHall(){
  bank(620,525)
  add('beetle',x-380,y,{hp:2})
  add('beetle',x-150,y,{hp:2})
  ledge(x-440,378,170,3)
  add('mushroomPad',x-555,y)
  ledge(x-210,300,155,0)
  add('gem',x-132,244,{big:true})
 }
 function iciclePass(){
  bank(680,525,{ice:true})
  ledge(x-560,312,175,3,{style:'cloud'})
  ledge(x-310,275,185,3,{style:'cloud'})
  add('icicle',x-470,340,{baseY:340,state:'wait'})
  add('icicle',x-220,303,{baseY:303,state:'wait'})
  add('slime',x-360,y,{hp:2,theme:'frost'})
  add('gem',x-360,y-65,{big:true})
 }
 function iceRink(){
  bank(720,530,{ice:true})
  add('slime',x-480,y,{hp:2,theme:'frost'})
  add('slime',x-210,y,{hp:2,theme:'frost'})
  gems(x-620,y-58,5,80,35)
  ledge(x-440,375,175,0,{style:'cloud'})
  add('starRing',x-352,306)
 }
 function orbitGallery(){
  bank(280,520)
  for(let i=0;i<2;i++){
   let sx=x+85+i*250
   land(sx,390-i*45,154,true,{ride:{start:sx,top:390-i*45,travel:70,rise:52,mode:'orbit',phase:i*Math.PI}})
  }
  add('starRing',x+295,255)
  lake(560)
  bank(380,505)
  add('blossom',x-245,y)
  add('guard',x-115,y,{hp:2,caster:true})
 }

 // Starting meadow/entrance
 land(-400,540,1120)
 x=720
 add('sign',641,540)
 gems(403,456,3,75)

 if(level===0){
  // WORLD 1: Enchanted Forest — Bouncy mushrooms, pollen updrafts, blooming blossoms, forest slimes
  ledge(781,418,180,3)
  lake(265)
  bank(511,505)
  gems(x-412,423,3)
  add('friend',x-60,y,{act:'swim'})
  lake(246)
  rescue()
  mushroomGlade()
  weapon(1)
  patrol()
  updraftCanyon(true)
  bank(320,505)
  orchardX=x-171
  add('apple',orchardX,y-28)
  bridge()
  story('mushroom')
  grove()
  door()
  stairs()
  weapon(2)
  story('balloon')
  cruise()
  patrol(true)
  grove(true)
 }else if(level===1){
  // WORLD 2: Secret Dungeon — Bioluminescent mushrooms, rune ledges, crystal beetles, swooping bats, Crystal Golem!
  bank(432)
  add('scorpion',x-310,y,{good:true})
  ledge(x-175,408,171,3)
  story('arm')
  runeCross()
  weapon(1)
  bats(2)
  cruise(124)
  door()
  vents(2)
  beetleHall()
  bridge()
  story('bats')
  weapon(2)
  updraftCanyon(true)
  bats(2)
  vents(2)
  rescue(2)
  // Dungeon Climax: Crystal Golem mini-boss!
  bank(860,520)
  add('potion',x-730,y-54)
  ledge(x-520,385,170,3)
  add('golem',x-220,y,{hp:7})
 }else if(level===2){
  // WORLD 3: Snowy Peaks — Aurora updrafts, slippery ice, fluffy snow clouds, icicles, frost slimes, avalanche!
  grove()
  story('shout')
  // An avalanche follows the shout. The high cloud path clears the rolling snow.
  add('avalanche',x,y)
  ledge(x+211,395,179,3,{style:'cloud'})
  ledge(x+430,294,194,3,{style:'cloud'})
  ledge(x+682,380,155,3,{style:'cloud'})
  bank(978)
  add('chest',x-72,y)
  weapon(1)
  iceRink()
  stairs(true,'cloud')
  rescue()
  iciclePass()
  updraftCanyon(true)
  vents(2)
  cruise(153)
  snowballs()
  weapon(2)
  door()
  story('snowman')
  iciclePass()
  vents(2)
  patrol(true)
 }else{
  // WORLD 4: Crescent Moon Palace — Flying carpets, star orbits, moonbeam updrafts, casting guards, 2-phase Moon Guardian!
  story('rug')
  cruise(145)
  orbitGallery()
  weapon(1)
  bridge()
  bank(285,497)
  add('apple',x-160,y-28)
  vents(2)
  door()
  rescue(2)
  updraftCanyon(true)
  story('magic')
  weapon(2)
  patrol(true)
  story('crown')
  stairs(true)
  bats(2)
  orbitGallery()
  vents(2)
  bank(988,510)
  add('potion',x-856,y-50)
  add('guardian',x-275,y,{hp:14})
  ledge(x-617,380,173,3)
 }
 land(x,520,1150)
 land(x+1150,520,1450)
 finish=x+656
 add('gate',finish,520)
 gems(x+90,440,6,78)
 add('starRing',x+320,390)
 items.sort((a,b)=>a.x-b.x)
}
