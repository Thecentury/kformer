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
  for(let i=0;i<n;i++)add('gem',x+i*dx,y-rise*sin(Math.PI*i/(n-1)))
 }
 function bank(w,height=y){
  y=height
  land(x,y,w)
  x+=w
 }
 function ledge(a,b,w,n=0){
  land(a,b,w,true)
  if(n)gems(a+29,b-54,n,(w-58)/(n-1),15)
 }
 function lake(w){water.push([x,x+w]);x+=w}
 function friend(act){add('friend',x-158,y,{act})}
 function foe(a,solo=false,hp=2){
  add(level===3?'guard':'scorpion',a,y,{hp,solo})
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
   bank(261,i%2?485:545)
   add('scorpion',x-137,y,{good:true})
   gems(x-227,y-121,3,78,40)
  }
 }
 function stairs(reverse=false){
  const steps=reverse?[455,345,250,362]:[421,306,363]
  for(let i=0;i<steps.length;i++){
   ledge(x+189*i+28,steps[i],151,3)
  }
  lake(189*steps.length)
  bank(347,505)
  add('chest',x-182,y)
 }
 function cruise(rise=0){
  // The deck overlaps each shore at the ends of its run.
  const start=x-19,travel=356,top=min(475,y-46)
  land(start,top,182,true,{ride:{start,top,travel,rise}})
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
  // A spring launches the upper route. The lower route has its own encounter.
  bank(320,540)
  add('spring',x-125,y)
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
  foe(x-256,pair)
  if(pair){foe(x-582);ledge(x-480,377,183,3)}
  else gems(x-369,y-130,4,73,35)
 }
 function bats(n){
  bank(320*n+120,540)
  for(let i=0;i<n;i++){
   let a=x-210-i*320
   add('bat',a,y,{base:y,hp:1})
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
  bank(653,523)
  add('snow',x-330,y-22)
  ledge(x-478,402,165,3)
  ledge(x-257,297,159,3)
 }
 function story(act){
  bank(443,525)
  gems(x-376,y-64,3,57,12)
  friend(act)
 }
 land(-400,540,1120)
 x=720
 add('sign',641,540)
 gems(403,456,3,75)
 if(level===0){
  ledge(781,418,180,3)
  lake(265)
  bank(511,505)
  gems(x-412,423,3)
  add('friend',x-60,y,{act:'swim'})
  lake(246)
  rescue()
  weapon(1)
  patrol()
  grove()
  bank(300,505)
  orchardX=x-171
  add('apple',orchardX,y-28)
  bridge()
  patrol()
  door()
  stairs()
  weapon(2)
  story('balloon')
  cruise()
  patrol(true)
  grove(true)
 }else if(level===1){
  bank(432)
  add('scorpion',x-310,y,{good:true})
  ledge(x-175,408,171,3)
  story('arm')
  rescue(3)
  weapon(1)
  bats(2)
  cruise(124)
  door()
  vents(2)
  patrol()
  bridge()
  story('bats')
  weapon(2)
  grove(true)
  bats(3)
  vents(3)
  door()
  patrol(true)
 }else if(level===2){
  grove()
  story('shout')
  // An avalanche follows the shout. The high path clears the rolling snow.
  add('avalanche',x,y)
  ledge(x+211,395,179,3)
  ledge(x+430,294,194,3)
  ledge(x+682,380,155,3)
  bank(978)
  add('chest',x-72,y)
  weapon(1)
  stairs(true)
  rescue()
  vents(2)
  cruise(153)
  snowballs()
  patrol()
  weapon(2)
  door()
  story('snowman')
  stairs()
  vents(3)
  snowballs()
  patrol(true)
 }else{
  story('rug')
  cruise(145)
  patrol(true)
  weapon(1)
  bridge()
  bank(285,497)
  add('apple',x-160,y-28)
  vents(2)
  door()
  rescue(2)
  grove(true)
  weapon(2)
  patrol(true)
  story('crown')
  stairs(true)
  bats(2)
  cruise(90)
  vents(3)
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
 items.sort((a,b)=>a.x-b.x)
}
