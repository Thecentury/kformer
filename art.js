const canvas=document.querySelector('canvas')
let c=canvas.getContext('2d',{alpha:false})
let W,H,t=0,L=0,cam=0
const tau=Math.PI*2, {sin,cos,abs,min,max,round}=Math
function seed(n){return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
function at(x,y,s=1,sy=s,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,sy)}
function end(){c.restore()}
function paint(f,b,w=2){if(f){c.fillStyle=f;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}}
function oval(x,y,r,h,f,b,w,a=0){c.beginPath();c.ellipse(x,y,r,h,a,0,tau);paint(f,b,w)}
function box(x,y,w,h,r,f,b,d){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,b,d)}
function path(p,f,b,w){let q=new Path2D(p);if(f){c.fillStyle=f;c.fill(q)}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke(q)}}
function grad(y,h,...colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function star(x,y,r,f='#fff8a0',n=4,b,a=0){
 c.beginPath();for(let j=0;j<n*2;j++){let v=a+j*Math.PI/n,k=r*(j%2?(n==4?.31:.55):1);c.lineTo(x+sin(v)*k,y-cos(v)*k)}c.closePath();paint(f,b,2)}
function flower(x,y,r,f){for(let i=0;i<5;i++)oval(x+cos(i*tau/5)*r*.68,y+sin(i*tau/5)*r*.68,r*.55,r*.55,f);oval(x,y,r*.45,r*.45,'#ffb535')}
function label(txt,x,y,size,color='#553650',outline=null){
 c.font='900 '+size+'px "Trebuchet MS", Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
 if(outline){c.strokeStyle=outline;c.lineWidth=5;c.strokeText(txt,x,y)}
 c.fillStyle=color;c.fillText(txt,x,y)}
function pine(x,y,h,f){
 at(x,y,h/100);path('M0 -100Q-5 -73 -19 -58L-11 -60Q-17 -43 -28 -32L-17 -35Q-20 -20 -37 -5Q0 5 37 -5Q20 -20 17 -35L28 -32Q17 -43 11 -60L19 -58Q5 -73 0 -100',f);end()}
function bush(x,y,r,f,light){
 oval(x,y,r,r*.77,f)
 if(light)for(let i=-2;i<=2;i++)oval(x+i*r*.31,y-r*(.58-.075*i*i),r*.17,r*.088,light,null,0,i*.38)}
// Fixed-size scenery tiles keep memory independent of level length.
let scenery
function sprite(w,h,paintSprite){
 const out=document.createElement('canvas'), main=c
 out.width=w;out.height=h
 c=out.getContext('2d');c.lineJoin=c.lineCap='round'
 try{paintSprite()}finally{c=main}
 return out
}
function cobweb(x,y,flip){
 at(x,y,flip,1)
 const silk='#f0ecff91'
 for(let i=0;i<=6;i++){
 let a=i*Math.PI/12
 path('M0 0L'+(156*cos(a))+' '+(156*sin(a)),null,silk,1.5)
 if(i===6)break
 at(0,0,1,1,a)
 for(let r=25;r<154;r+=27)
 path('M'+r+' 0 Q'+r*.8+' '+r*.12+' '+r*.966+' '+r*.259,null,silk,1.6)
 end()}
 end()
}
function cellar(){
 box(0,0,1920,720,0,'#211d3a')
 let rand=seed(392)
 for(let j=0;j<12;j++)for(let i=-1;i<16;i++){
 let x=i*120+j%2*60,y=j*54
 box(x+1,y+1,117,51,7,['#4a426a','#423c62','#534b75','#414166'][Math.floor(rand()*4)])
 box(x+6,y+2,106,4,2,'#b7ace02e')
 for(let n=0;n<3;n++)oval(x+12+rand()*90,y+11+rand()*27,3+rand()*6,3,'#1b16332e')
 }
 for(let x=0;x<1920;x+=480){
 at(x,0)
 // Recessed barred arches and voussoirs
 box(133,188,214,380,[107,107,0,0],grad(180,354,'#14112b','#26204c','#475688'),'#28213d',9)
 for(let i=0;i<11;i++){
 at(240,295,1,1,(i-5)*Math.PI/11)
 path('M-15 -108L-20 -144H20L15 -108Z',i%2?'#766d91':'#685f86','#302940',3)
 end()}
 for(let i=0;i<7;i++)for(let u of [95,346])box(u,295+i*43,39,42,4,'#615981','#332e4e')
 if(x===480){
  // The shattered grille reveals a luminous vein of crystals.
  glow(240,420,165,'#47f5ff55')
  for(let j=0;j<12;j++)crystal(152+j*16,518,.9+rand()*2.2,sin(j)*.48)
  for(let j=0;j<32;j++)star(165+rand()*150,248+rand()*156,2+rand()*4.5,'#b5f5ff')
 }else if(x===1440){
  // Enchanted stained-glass moon & star rose window
  glow(240,319,170,'#c69cff52')
  oval(240,319,89,89,'#6757ac','#d7baff',5)
  for(let j=0;j<8;j++){
   at(240,319,1,1,j*tau/8)
   path('M0 0Q-48 -68 0 -84Q48 -68 0 0Z',j%2?'#52d4e8':'#c584ff','#4e408a',4)
   end()}
  star(240,319,44,'#fff2b8',8,'#6855ac')
  star(240,319,22,'#ffb550')
  // Soft light cone from stained glass
  path('M170 375L95 620H395L310 375Z',grad(370,250,'#d4b2ff28','#5eeeff10','#5eeeff00'))
 }else{
  for(let i=-2;i<=2;i++){let y=295-Math.sqrt(107**2-(i*37)**2)
  box(234+i*37,y,12,370,4,'#191630');box(236+i*37,y,3,368,1,'#615f84')}
  box(133,354,214,15,2,'#201934')
  for(let i=0;i<6;i++)oval(151+i*35,361,4,4,'#77627b')
  // Bioluminescent mini-mushrooms peeking along the ledge
  for(let m=0;m<3;m++){
   let mx=168+m*68
   glow(mx,514,28,'#4bf9e555')
   box(mx-3,512,6,14,2,'#b8fff8')
   oval(mx,510,12-m*2,7,'#47efda','#27526c',2)
  }
 }
 // Hanging crystal stalactite cluster on ceiling
 at(240,106)
 for(let j=-1;j<=1;j++)crystal(j*18,0,j?.5:.75,Math.PI+j*.22)
 end()
 for(let j=0;j<9;j++)box(9,88+j*59,68,57,6,'#665b7d','#332844',3)
 box(-1,103,88,31,5,'#887895','#2d263e',4)
 box(0,0,480,104,0,grad(0,104,'#14132b','#39334d'),'#241d37',3)
 path('M152 0L193 34L179 56L213 81L209 104M181 56L145 53L121 72M193 34L226 25L241 36',null,'#16152b',5)
 path('M345 104L333 68L363 50L346 28L355 0M333 68L312 56',null,'#1b162d',4)
 box(0,104,480,10,2,'#93829b')
 cobweb(x%960?9:77,114,x%960?-1:1)
 glow(43,304,190,'#ffb84c99')
 at(43,326)
 box(-6,13,12,50,5,'#bd7440',ink,3)
 box(-21,51,42,10,4,'#e49949',ink,3)
 path('M-36 0Q0 68 36 0Z','#b3603e',ink,3)
 box(-38,-5,76,12,4,'#ffbf57',ink,3)
 star(0,16,9,'#ffdf75');end();end()
 }
 box(0,0,1920,170,0,grad(0,170,'#120d2888','#120d2800'))
}
function fire(x){
 let pulse=sin(t*11+x)*.08
 glow(x,294,95+pulse*90,'#ffba4440')
 at(x,320,1+.06*sin(t*9+x),1+.12*sin(t*12+x))
 path('M-20 1Q-35 -15 -19 -45L-13 -27Q4 -44 -4 -77Q22 -58 15 -31L25 -43Q35 -14 19 1Z','#ff792f')
 path('M-14 1Q-21 -12 -7 -28L-6 -15Q6 -29 4 -46Q28 -13 12 1Z','#ffdb51')
 oval(1,-8,8,12,'#fff9a4')
 oval(1,-3,4,6,'#8ef3ff88')
 for(let j=0;j<5;j++)oval(18*sin(t*3.3+j*1.7),-38-(t*44+j*15)%66,2,3,'#ffde76')
 end()
}
function gem(x,y,s=1,big=false){
 at(x,y,s*(big?1.45:1))
 if(big){
  glow(0,0,46,'#5bffeb66')
  path('M-18 -6L-10 -17H10L18 -6L0 18Z','#18f2c8','#0f6d79',3)
  path('M-18 -6L-10 -17H10L18 -6Z','#9dffec')
  path('M-8 -6H8L0 18Z','#42ffd6')
  path('M8 -6H18L0 18Z','#00a8a3')
  star(0,-3,10,'#fffca0',4)
  star(-11,-11,7,'white')
 }else{
  path('M-16 -5L-9 -14H9L16 -5L0 15Z','#01c3a2','#146a75',3)
  path('M-16 -5L-9 -14H9L16 -5Z','#6affde');path('M-7 -5H7L0 15Z','#20f5bf');path('M7 -5H16L0 15Z','#009e9b')
  path('M-7 -5L0 -14L7 -5Z','#caffed');star(-9,-9,6,'white')
 }
 end()}
function heart(x,y,s=1,empty=false){
 at(x,y,s);path('M0 15C-31 -5 -11 -23 0 -11C11 -23 31 -5 0 15Z',empty?'#dfcfc4':grad(-15,30,'#ff8697','#ff3965','#db295c'),empty?'#c1a8ac':'#b83858',2)
 oval(-7,-8,4,2.4,'#fff9ec',null,0,-.55);end()}
const ink='#442d48',skin='#ffdab2'
function eyes(x,y,s=1,mood='idle'){
 at(x,y,s);for(let i of [-1,1]){
 oval(11*i,5,5,2.7,'#ff9390')
 if(mood==='happy'){
  path('M'+(i*8-4)+' 1Q'+(i*8)+' -5 '+(i*8+4)+' 1',null,ink,2.4)
 }else if(t%4<.12)oval(i*8,0,3,1,ink)
 else {
  oval(i*8,0,3.4,5.1,ink);oval(i*8+1,-2,1.35,1.65,'white')
  oval(i*8-1,2,.8,.8,'#fff8c4')
 }}
 if(mood==='wow')oval(0,6.5,3,3.6,'#eb5d82',ink,1.4)
 else if(mood==='happy')path('M-4 4Q0 10 4 4',null,ink,1.9)
 else path('M-3 5Q0 9 3 5',null,ink,1.6)
 end()}
function wand(x,y,n,a){
 at(x,y,1,1,a)
 glow(0,-37,38,['#ffed67aa','#53ffcebb','#95eeffbb'][n])
 box(-3,-34,6,41,3,'#fec15b','#94436a')
 if(n==1){
  gem(0,-37,.88)
  star(cos(t*5)*13,-37+sin(t*5)*10,4,'#a8ffea')
 }else if(n===2){
  path('M0 -65L10 -28L0 -19L-10 -28Z',grad(-65,46,'#ffffff','#adfaff','#69b4ff'),'#4e77bc',3)
  path('M0 -62L0 -22',null,'#ffffffcc',2)
  box(-16,-23,32,6,3,'#ffcc57',ink)
  star(0,-54,7,'#ffffff',4,null,t*3)
 }else{
  star(0,-37,17,'#ffcf35',5,'#ac5934');star(0,-38,11,'#fff48c',5)
  star(cos(t*4)*14,-37+sin(t*4)*10,4,'#fff9b5')
 }
 end()}
function girl(p){
 let run=abs(p.v)>5&&p.floor,step=run?sin(t*16)*8:p.floor?0:7
 let tilt=p.floor?0:max(-.14,min(.14,p.u*-.00018))*p.dir
 at(p.x,p.y,p.dir*1.1,1.1)
 if(p.star>0){
  glow(0,-52,92,'#ffe78a66')
  for(let i=0;i<5;i++){
   let a=t*4+i*tau/5
   star(cos(a)*46,-52+sin(a)*34,6+sin(t*8+i)*2,['#ff86b8','#ffe76b','#6effda','#88d8ff','#d29eff'][i],4,null,a)
  }
 }
 // Iridescent fairy star-wings briefly appear on double-jump flutter or Starlight mode!
 if(p.flutter>0||p.star>0){
  let wa=p.flutter>0?min(1,p.flutter*3):.75
  let flap=sin(t*28)*.32
  c.save();c.globalAlpha*=wa*.82
  at(-14,-48,1,1,-.22+flap)
  path('M0 0C-34 -34 -56 -8 -26 6C-44 16 -24 34 0 10Z',grad(-25,45,'#ffffff','#aef9ff','#ffaee3'),'#fff8d6',2)
  star(-24,-6,5,'#fff')
  end()
  c.restore()
 }
 // Flowing cape with aerial lift
 let capeAngle=(run?.26:p.floor?.06:p.u<0?-.18:.42)+sin(t*(run?12:3.5))*.11
 at(-10,-50,1,1,capeAngle)
 path('M-3 -10Q-14 27 -32 33Q-20 45 19 36L18 -9Z',p.star>0?grad(-10,48,'#ff69a8','#ffcf59','#78e8ff'):'#d63667',ink,2.5)
 path('M-21 34Q-10 38 12 33',null,'#ffb85b',2)
 end()
 for(let i of [-1,1]){at(i*7+step*i,-10-abs(step)*.35);box(-4,-8,9,16,4,'#fff8ed',ink);box(-6,2,15,8,4,'#a23855',ink);end()}
 c.translate(0,-abs(step)*.35+sin(t*3))
 if(tilt)c.rotate(tilt*p.dir)
 oval(-18,-36,6,7,skin,ink)
 path('M-12 -52Q-9 -40 -26 -18Q-4 -5 25 -17Q11 -34 11 -52Z','#fff2da',ink,3)
 path('M-12 -53Q-11 -37 -25 -22Q0 -11 24 -22L11 -52Z',grad(-53,40,'#ffabb5','#f45382'),'#973458')
 path('M-5 -39L-10 -19Q-1 -16 10 -19L5 -39Z','#ffb3bb')
 path('M-21 -23Q-4 -14 20 -22',null,'#ffcd64',1.8)
 for(let i=-1;i<=1;i++)star(i*12,-24-abs(i)*3,2.8,'#fff6b8')
 oval(0,-39,14,3,'#ffcd58');star(0,-40,6,'#fffdb1')
 oval(0,-68,34,32,'#332840',ink,3)
 oval(-22,-55,16,13,'#392c49',ink);oval(23,-55,13,12,'#392c49',ink)
 oval(4,-66,26,22,skin,ink)
 oval(-21,-63,6,7,skin,ink)
 path('M-28 -65C-35 -110 29 -112 31 -69Q19 -74 11 -85Q5 -72 -17 -70L-16 -60Z','#362943',ink)
 path('M-24 -77Q-19 -95 3 -92Q-10 -89 -15 -79Z','#624966')
 let mood=win>0||p.cheer>0?'happy':p.u<-580?'wow':'idle'
 eyes(7,-62,1.17,mood)
 at(-18,-92,1,1,-.38)
 path('M0 0Q-25 -22 -18 6Q-17 16 0 5Q17 18 19 3Q22 -18 0 0Z','#fa4970',ink,2.5);oval(0,2,6,6,'#ffcc5d',ink);end()
 oval(13,-43,8,8,'#ffb3ba',ink)
 wand(22,-35,p.weapon,p.swing>0?1.35:.46+sin(t*4)*.06);oval(21,-35,6,6,skin,ink)
 end()}
function buddy(x,y,carrot=false){
 at(x,y+sin(t*5)*2)
 if(carrot){
 for(let i=-1;i<=1;i++)oval(i*11,-66,7,17,'#8bd553',ink,2,i*.62)
 path('M-20 -39Q-20 -60 3 -55Q32 -53 6 -5Q0 7 -6 -5Z','#ff993d',ink,3)
 for(let i of missingArm?[-1]:[-1,1])oval(i*20,-28,5,8,'#ffb45c',ink,2,i)
 eyes(1,-37)
 }else{
 // Cute tiny fairy-dragon wing flutter on Dino!
 at(-12,-32,1,1,-.25+sin(t*12)*.22)
 path('M0 0Q-22 -24 -27 -2Q-15 8 0 4Z','#9ff7dc','#2d8a7b',2)
 end()
 for(let i=0;i<4;i++)star(-8-i*6,-52+i*12,10,'#ffc460',5,ink)
 path('M-13 -39Q-14 -18 -39 -23Q-32 -6 -15 -7Q-16 3 -4 0L1 -5Q18 3 15 -7L12 -28Z','#52cfa1',ink,2.5)
 oval(4,-17,9,11,'#fcf3af')
 for(let j=0;j<3;j++)oval(-11-j*6,-15-j%2*4,2,2,'#288b7e')
 path('M-20 -38C-22 -66 20 -65 21 -45Q35 -43 27 -30Q19 -22 -5 -26Q-20 -27 -20 -38Z','#66e4af',ink,2.5)
 eyes(4,-41,.92);oval(22,-39,1.7,1.7,ink)}
 end()}
function enemy(o){
 at(o.x,o.y,1,1)
 const chilled=o.chill>0
 if(o.kind==='guard'){
  let hop=o.hop>0?abs(sin(o.hop*Math.PI))*42:0
  c.translate(0,-hop)
  if(o.charge>0)glow(0,-38,52*o.charge,'#ff93c7aa')
  box(-21,-56,42,55,14,chilled?'#73b5e6':'#5e518e',ink,3)
  box(-17,-46,34,17,8,ink);oval(-7,-38,4,3,o.charge>0?'#fff89a':'#ffbc5f');oval(7,-38,4,3,o.charge>0?'#fff89a':'#ffbc5f')
  box(-25,-60,50,12,6,'#ffc15a',ink);star(0,-57,12,'#fa6584',4,ink);box(-22,-21,44,7,3,'#faca63')
  if(o.caster)star(0,-72,9+sin(t*7)*2,'#ffdf76',4)
  if(chilled)star(0,-30,14,'#d9fbff',6)
  end();return}
 if(o.kind==='slime'){
  let sq=o.squash||0,sx=1+sq*.24,sy=1-sq*.22
  const frost=o.theme==='frost'
  at(0,0,sx,sy)
  path('M-27 0Q-32 -36 0 -41Q32 -36 27 0Z',chilled?'#9deaff':frost?grad(-42,42,'#e5fbff','#7ed3f7','#5398da'):grad(-42,42,'#a4f46e','#42c27a','#20896b'),ink,3)
  oval(-10,-28,7,4,'#ffffff88',null,0,-.45)
  if(frost){
   star(0,-44,10,'#d7f7ff',6,'#528ac4')
  }else{
   path('M0 -41Q-11 -56 -2 -59Q7 -54 0 -41ZM0 -41Q13 -54 17 -45Q9 -40 0 -41Z','#8ae655',ink,2)
   flower(6,-51,6,'#ff8eb5')
  }
  eyes(0,-19,.95)
  end();end();return}
 if(o.kind==='beetle'){
  const dash=o.dash>0,curl=o.charge>0||dash
  at(0,curl?-22:0,1,1,dash?t*11*(o.dir||1):0)
  if(curl){
   glow(0,0,40,'#b873ff88')
   oval(0,0,24,24,grad(-24,48,'#d495ff','#7d44be','#47277c'),ink,3)
   for(let j=0;j<4;j++)path('M-16 '+(-9+j*6)+'Q0 '+(-15+j*6)+' 16 '+(-9+j*6),null,'#ffc76b',2.2)
   star(0,0,10,'#7cf8ff',4)
  }else{
   for(let i of [-1,1])oval(i*15,-4,7,4,ink)
   path('M-27 -6Q-28 -36 0 -38Q28 -36 27 -6Z',chilled?'#7dc8f0':grad(-38,34,'#c27dff','#7541b0','#462773'),ink,3)
   path('M-20 -18Q0 -28 20 -18',null,'#ffd16e',2.4)
   // Glowing crystal horn
   path('M-18 -27L-31 -46L-9 -34Z','#6af7ff',ink,2)
   eyes(-7,-15,.85)
  }
  end();end();return}
 let f=o.good?'#74d8f6':chilled?'#7ecff5':'#b283de'
 for(let i=0;i<6;i++)oval(-24-10*sin(i*.88),-19-i*8,7,8,f,ink)
 for(let i of [-1,1]){
 oval(i*13,-6,10,6,ink)
 oval(i*28,-22+sin(t*5)*3,10,12,f,ink)
 }
 oval(0,-19,23,17,f,ink,3);eyes(0,-20)
 if(o.good){heart(0,-54+sin(t*4)*3,.7);oval(10,-16,3,5,'#278cdc')}
 else path('M-14 -28L-4 -24M14 -28L4 -24',null,ink,3)
 if(chilled)star(0,-20,12,'#e5ffff',6)
 end()}
function starlightArt(){
 glow(0,0,58,'#fff08288')
 for(let i=0;i<5;i++){
  let a=t*2.6+i*tau/5
  star(cos(a)*24,sin(a)*20,6,['#ff7eb6','#ffdf63','#63ffda','#7ed9ff','#c98cff'][i])
 }
 star(0,0,22,'#fff380',5,'#ff8c66',sin(t*2)*.2)
 star(0,0,12,'#ffffff',5)
}
function starRingArt(o){
 let pulse=1+.06*sin(t*5+o.x)
 at(0,0,pulse,pulse)
 glow(0,0,58,'#ffe37666')
 oval(0,0,34,42,null,'#ffd355',7)
 oval(0,0,34,42,null,'#fffad4',3)
 for(let i=0;i<4;i++){
  let a=t*3+i*tau/4
  star(cos(a)*34,sin(a)*42,7,'#fff9b8',4)
 }
 end()
}
function golemArt(o){
 const charge=o.when===undefined?0:max(0,t-o.when-1.45)
 const bob=sin(t*3.2)*5
 glow(0,-85,118,'#60f1ff38')
 // Heavy crystal feet
 for(let s of [-1,1])box(s*31-18,-26,36,27,10,'#5d4a8e',ink,4)
 at(0,bob)
 // Floating crystal shoulders
 for(let s of [-1,1]){
  at(s*58,-92+sin(t*4+s)*6,s,1)
  path('M-16 14L-22 -24L0 -48L22 -20L16 14Z',grad(-48,62,'#b8ffff','#4bdff0','#7459d6'),ink,4)
  end()
 }
 // Torso & carved crystal core
 path('M-46 -22L-54 -116L0 -138L54 -116L46 -22Z',grad(-138,116,'#866bc2','#584691','#392d69'),ink,5)
 path('M0 -116L22 -78L0 -42L-22 -78Z',grad(-116,74,'#e8ffff','#53f8ef','#7a73f5'),'#362a68',3)
 star(0,-78,15,'#ffffff',4,null,t*2)
 // Head & crown crystals
 box(-34,-166,68,52,20,'#6d56a8',ink,4)
 box(-26,-150,52,22,10,'#251b45',ink,2)
 for(let s of [-1,1])oval(s*12,-139,6,6,charge>0?'#ffea75':'#63fff5')
 for(let j=-1;j<=1;j++)crystal(j*17,-162,j?.42:.62,j*.25)
 end()
 // HP bar
 box(-56,-212,112,13,6,ink)
 box(-53,-209,106*max(0,o.hp)/7,7,4,'#5cf5e6')
 if(charge>0){
  glow(-38,-14,68*charge,'#63fff5cc')
  star(-38,-14,22*charge,'#ffffff',6,null,t*7)
 }
}
function drawParticle(a){
 let k=min(1,a.life*2.6)
 if(a.kind==='ring'){
  c.save();c.globalAlpha=max(0,a.life*1.6)
  oval(a.x,a.y,a.r*(1.8-a.life*1.4),a.r*(1.8-a.life*1.4),null,a.f,3)
  c.restore();return
 }
 if(a.kind==='heart'){heart(a.x,a.y,a.r*.075*k);return}
 if(a.kind==='orb'){
  c.save();c.globalAlpha=k*.9
  glow(a.x,a.y,a.r*2.2,a.f.length===7?a.f+'88':a.f)
  oval(a.x,a.y,a.r*.65*k,a.r*.65*k,'#ffffff')
  c.restore();return
 }
 if(a.kind==='petal'){
  at(a.x,a.y,k,k,a.life*5+a.r)
  oval(0,0,a.r,a.r*.52,a.f)
  end();return
 }
 if(a.kind==='flake'){star(a.x,a.y,a.r*k,a.f,6,null,a.life*3);return}
 if(a.kind==='text'){
  c.save();c.globalAlpha=min(1,a.life*2)
  label(a.txt,a.x,a.y,a.r,a.f,'#4a284e')
  c.restore();return
 }
 star(a.x,a.y,a.r*k,a.f,4,null,a.life*4)
}
function carrotScene(o){
 const a=o.act,s=o.when===undefined?0:t-o.when
 let x=0,y=0,angle=0
 if(s>0)switch(a){
 case 'arm':{
 let k=min(1,s/1.35)
 at(20+218*k,-30+23*k-134*sin(k*Math.PI),1,1,k*14)
 oval(0,0,6,10,'#ffb45c',ink,2);end()
 angle=.15*sin(s*10);break}
 case 'swim':
 x=min(1,s)*202;y=(593-o.y)*min(1,s)-66*sin(min(1,s)*Math.PI)+6*sin(s*7)
 if(s>1)for(let i=0;i<5;i++)oval(x+sin(i*13)*36,y-29-(s*48+i*17)%65,4,5,'#bcfaff')
 break
 case 'balloon':
 x=min(164,s*56);y=-min(202,s*91)+sin(s*5)*8
 for(let j=-1;j<=1;j++){
 at(x,y,1,1,j*.42);path('M0 -43V-126',null,'white')
 oval(0,-132,24,31,['#ff6192','#ffe076','#75dffa'][j+1],ink)
 oval(-8,-142,6,9,'#ffffffaa');end()}
 break
 case 'bats':
 y=-min(163,s*112)+sin(s*9)*7;x=115*sin(s*1.6)
 for(let i of [-1,1]){
 at(x+20*i,y-77,1,1)
 for(let j of [-1,1]){at(0,0,j,1,j*sin(s*20)*.65);path('M0 0Q15 -30 37 -17Q24 -7 32 6Q15 1 11 15Z','#705a97',ink);end()}
 oval(0,0,13,13,'#514471',ink);eyes(0,-2,.54);end()}
 break
 case 'shout':
 for(let i=0;i<12;i++){
 let k=min(1,max(0,s*1.6-.6-i*.12))
 if(k)oval(230*(1-k)+i*17-85,-427*(1-k)-12-13*(i%3),26,26,'#f9ffff','#b3def4')}
 y=-abs(sin(min(s,2)*7))*26;angle=min(1,s)*1.1;break
 case 'snowman':
 x=107;y=-117;angle=Math.PI/2
 oval(81,-54,60,55,'white','#9ed3ec',4);oval(81,-134,43,43,'white','#9ed3ec',4)
 eyes(84,-147,1.3);box(37,-109,88,15,7,'#eb4978');break
 case 'rug':
 x=155*sin(s*3);y=-87+sin(s*6)*71;angle=cos(s*3)*.4
 at(x,y,1,1,angle);box(-82,-3,164,16,6,'#ad3378','#ffcc57',4)
 for(let i=-3;i<=3;i++)star(i*22,5,7,'#ffda79');end();break
 case 'crown':
 y=-abs(sin(s*6))*38
 at(0,y-57-225*max(0,1-s*2))
 path('M-28 0L-37 -36L-14 -20L0 -45L14 -20L37 -36L28 0Z','#ffd252',ink,3)
 gem(0,-15,.56);end();break
 case 'mushroom':
 // Carrot joyfully bouncing on a polka-dot forest mushroom!
 y=-abs(sin(s*5.5))*115
 angle=sin(s*5.5)*.28
 at(0,0,1+max(0,.22-abs(y)*.004),1-max(0,.18-abs(y)*.003))
 box(-10,-28,20,28,6,'#fff1c9',ink,2.5)
 oval(0,-30,36,18,'#ff5e7e',ink,3)
 oval(-14,-34,6,4,'#fff8e0');oval(12,-32,5,3.5,'#fff8e0');oval(0,-38,4,3,'#fff8e0')
 end()
 y-=38
 break
 case 'magic':
 // Carrot waving a tiny wand and summoning floating stars & a teacup!
 angle=sin(s*7)*.14
 at(32,-38,1,1,.3+sin(s*11)*.5)
 box(-2,-24,4,28,2,'#d99550',ink,1.5);star(0,-26,9,'#fff275',5)
 end()
 at(44+sin(s*2)*18,-86-min(40,s*25)+sin(s*4)*8,1,1,sin(s*3)*.18)
 glow(0,0,34,'#ffec8466')
 box(-14,-10,28,20,[4,4,12,12],'#fff7ea','#b86996',2.5)
 oval(16,-1,6,7,null,'#b86996',2.5)
 star(0,-22,6,'#ffe866')
 end()
 break
 }
 at(x,y,1,1,angle);buddy(0,0,true);end()
}
