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
 box(0,0,1920,720,0,'#26233f')
 let rand=seed(392)
 for(let j=0;j<12;j++)for(let i=-1;i<16;i++){
 let x=i*120+j%2*60,y=j*54
 box(x+1,y+1,117,51,7,['#514a70','#494368','#595378','#494769'][Math.floor(rand()*4)])
 box(x+6,y+2,106,4,2,'#aea5d22e')
 for(let n=0;n<3;n++)oval(x+12+rand()*90,y+11+rand()*27,3+rand()*6,3,'#211d392c')
 }
 for(let x=0;x<1920;x+=480){
 at(x,0)
 // Recessed barred arches and voussoirs
 box(133,188,214,380,[107,107,0,0],grad(180,354,'#17152e','#2a2650','#4c5681'),'#28213d',9)
 for(let i=0;i<11;i++){
 at(240,295,1,1,(i-5)*Math.PI/11)
 path('M-15 -108L-20 -144H20L15 -108Z',i%2?'#766d91':'#685f86','#302940',3)
 end()}
 for(let i=0;i<7;i++)for(let u of [95,346])box(u,295+i*43,39,42,4,'#615981','#332e4e')
 if(x===480){
  // The shattered grille reveals a vein of crystals.
  for(let j=0;j<12;j++)crystal(152+j*16,518,.9+rand()*2.2,sin(j)*.48)
  for(let j=0;j<27;j++)star(167+rand()*145,253+rand()*146,2+rand()*4,'#a5eaff')
 }else if(x===1440){
  oval(240,319,87,87,'#6757ac','#bf9efd',5)
  for(let j=0;j<8;j++){
   at(240,319,1,1,j*tau/8)
   path('M0 0Q-48 -68 0 -84Q48 -68 0 0Z',j%2?'#51afce':'#ae79ec','#4e408a',4)
   end()}
  star(240,319,43,'#ffeeb1',8,'#6855ac')
  star(240,319,22,'#ffb150')
 }else{
 for(let i=-2;i<=2;i++){let y=295-Math.sqrt(107**2-(i*37)**2)
 box(234+i*37,y,12,370,4,'#191630');box(236+i*37,y,3,368,1,'#615f84')}
 box(133,354,214,15,2,'#201934')
 for(let i=0;i<6;i++)oval(151+i*35,361,4,4,'#77627b')
 }
 for(let j=0;j<9;j++)box(9,88+j*59,68,57,6,'#665b7d','#332844',3)
 box(-1,103,88,31,5,'#887895','#2d263e',4)
 box(0,0,480,104,0,grad(0,104,'#14132b','#39334d'),'#241d37',3)
 path('M152 0L193 34L179 56L213 81L209 104M181 56L145 53L121 72M193 34L226 25L241 36',null,'#16152b',5)
 path('M345 104L333 68L363 50L346 28L355 0M333 68L312 56',null,'#1b162d',4)
 box(0,104,480,10,2,'#93829b')
 cobweb(x%960?9:77,114,x%960?-1:1)
 let glow=c.createRadialGradient(43,304,8,43,304,185)
 glow.addColorStop(0,'#ffb84cbb');glow.addColorStop(1,'#ff692000')
 oval(43,304,185,185,glow)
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
 at(x,320,1+.06*sin(t*9+x),1+.12*sin(t*12+x))
 path('M-20 1Q-35 -15 -19 -45L-13 -27Q4 -44 -4 -77Q22 -58 15 -31L25 -43Q35 -14 19 1Z','#ff792f')
 path('M-14 1Q-21 -12 -7 -28L-6 -15Q6 -29 4 -46Q28 -13 12 1Z','#ffdb51')
 oval(1,-8,8,12,'#fff9a4')
 for(let j=0;j<4;j++)oval(17*sin(t*3+j),-40-(t*40+j*15)%56,2,3,'#ffde76')
 end()
}
function gem(x,y,s=1){
 at(x,y,s);path('M-16 -5L-9 -14H9L16 -5L0 15Z','#01c3a2','#146a75',3)
 path('M-16 -5L-9 -14H9L16 -5Z','#6affde');path('M-7 -5H7L0 15Z','#20f5bf');path('M7 -5H16L0 15Z','#009e9b')
 path('M-7 -5L0 -14L7 -5Z','#caffed');star(-9,-9,6,'white');end()}
function heart(x,y,s=1,empty=false){
 at(x,y,s);path('M0 15C-31 -5 -11 -23 0 -11C11 -23 31 -5 0 15Z',empty?'#dfcfc4':grad(-15,30,'#ff8697','#ff3965','#db295c'),empty?'#c1a8ac':'#b83858',2)
 oval(-7,-8,4,2.4,'#fff9ec',null,0,-.55);end()}
const ink='#442d48',skin='#ffdab2'
function eyes(x,y,s=1){
 at(x,y,s);for(let i of [-1,1]){
 oval(11*i,5,5,2.7,'#ff9390')
 if(t%4<.12)oval(i*8,0,3,1,ink)
 else {oval(i*8,0,3.4,5.1,ink);oval(i*8+1,-2,1.35,1.65,'white')}}
 path('M-3 5Q0 9 3 5',null,ink,1.6);end()}
function wand(x,y,n,a){
 at(x,y,1,1,a)
 glow(0,-37,32,['#ffed6799','#53ffceaa','#95eeff99'][n])
 box(-3,-34,6,41,3,'#fec15b','#94436a')
 if(n==1)gem(0,-37,.88)
 else if(n===2){path('M0 -63L9 -28L0 -19L-9 -28Z','#adfaff','#557fc2',3);box(-15,-23,30,6,3,'#ffcc57',ink)}
 else {star(0,-37,17,'#ffcf35',5,'#ac5934');star(0,-38,11,'#fff48c',5)}
 end()}
function girl(p){
 let run=abs(p.v)>5&&p.floor,step=run?sin(t*16)*8:p.floor?0:7
 at(p.x,p.y,p.dir*1.1,1.1)
 at(-10,-50,1,1,(run?.23:.06)+sin(t*(run?12:3))*.11)
 path('M-3 -10Q-14 27 -30 33Q-20 44 19 36L18 -9Z','#d63667',ink,2.5)
 path('M-21 34Q-10 38 12 33',null,'#ffb85b',2)
 end()
 for(let i of [-1,1]){at(i*7+step*i,-10-abs(step)*.35);box(-4,-8,9,16,4,'#fff8ed',ink);box(-6,2,15,8,4,'#a23855',ink);end()}
 c.translate(0,-abs(step)*.35+sin(t*3))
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
 eyes(7,-62,1.17)
 at(-18,-92,1,1,-.38)
 path('M0 0Q-25 -22 -18 6Q-17 16 0 5Q17 18 19 3Q22 -18 0 0Z','#fa4970',ink,2.5);oval(0,2,6,6,'#ffcc5d',ink);end()
 oval(13,-43,8,8,'#ffb3ba',ink)
 wand(22,-35,p.weapon,p.swing>0?1.32:.46+sin(t*4)*.06);oval(21,-35,6,6,skin,ink)
 end()}
function buddy(x,y,carrot=false){
 at(x,y+sin(t*5)*2)
 if(carrot){
 for(let i=-1;i<=1;i++)oval(i*11,-66,7,17,'#8bd553',ink,2,i*.62)
 path('M-20 -39Q-20 -60 3 -55Q32 -53 6 -5Q0 7 -6 -5Z','#ff993d',ink,3)
 for(let i of missingArm?[-1]:[-1,1])oval(i*20,-28,5,8,'#ffb45c',ink,2,i)
 eyes(1,-37)
 }else{
 for(let i=0;i<4;i++)star(-8-i*6,-52+i*12,10,'#ffc460',5,ink)
 path('M-13 -39Q-14 -18 -39 -23Q-32 -6 -15 -7Q-16 3 -4 0L1 -5Q18 3 15 -7L12 -28Z','#52cfa1',ink,2.5)
 oval(4,-17,9,11,'#fcf3af')
 for(let j=0;j<3;j++)oval(-11-j*6,-15-j%2*4,2,2,'#288b7e')
 path('M-20 -38C-22 -66 20 -65 21 -45Q35 -43 27 -30Q19 -22 -5 -26Q-20 -27 -20 -38Z','#66e4af',ink,2.5)
 eyes(4,-41,.92);oval(22,-39,1.7,1.7,ink)}
 end()}
function enemy(o){
 at(o.x,o.y,1,1)
 if(o.kind==='guard'){
 box(-21,-56,42,55,14,'#5e518e',ink,3);box(-17,-46,34,17,8,ink);oval(-7,-38,4,3,'#ffbc5f');oval(7,-38,4,3,'#ffbc5f')
 box(-25,-60,50,12,6,'#ffc15a',ink);star(0,-57,12,'#fa6584',4,ink);box(-22,-21,44,7,3,'#faca63');end();return}
 let f=o.good?'#74d8f6':'#b283de'
 for(let i=0;i<6;i++)oval(-24-10*sin(i*.88),-19-i*8,7,8,f,ink)
 for(let i of [-1,1]){
 oval(i*13,-6,10,6,ink)
 oval(i*28,-22+sin(t*5)*3,10,12,f,ink)
 }
 oval(0,-19,23,17,f,ink,3);eyes(0,-20)
 if(o.good){heart(0,-54+sin(t*4)*3,.7);oval(10,-16,3,5,'#278cdc')}
 else path('M-14 -28L-4 -24M14 -28L4 -24',null,ink,3)
 end()}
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
 }
 at(x,y,1,1,angle);buddy(0,0,true);end()
}
