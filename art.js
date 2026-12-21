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
function hgrad(x,w,...colors){let g=c.createLinearGradient(x,0,x+w,0);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function rgrad(x,y,r0,r1,...colors){let g=c.createRadialGradient(x,y,r0,x,y,r1);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function star(x,y,r,f='#fff8a0',n=4,b,a=0){
 c.beginPath();for(let j=0;j<n*2;j++){let v=a+j*Math.PI/n,k=r*(j%2?(n==4?.31:.55):1);c.lineTo(x+sin(v)*k,y-cos(v)*k)}c.closePath();paint(f,b,2)}
function flower(x,y,r,f){
 for(let i=0;i<5;i++){
  let a=i*tau/5,px=x+cos(a)*r*.68,py=y+sin(a)*r*.68
  oval(px,py,r*.56,r*.44,f,'#ffffff44',.8,a)
 }
 oval(x,y,r*.42,r*.42,rgrad(x-r*.12,y-r*.12,0,r*.45,'#fff4a3','#ffb535','#d6771a'))
}
function label(txt,x,y,size,color='#553650',outline=null){
 c.font='900 '+size+'px "Trebuchet MS", Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
 if(outline){c.strokeStyle=outline;c.lineWidth=5;c.strokeText(txt,x,y)}
 c.fillStyle=color;c.fillText(txt,x,y)}
function pine(x,y,h,f,snow=false){
 at(x,y,h/100)
 // Subtle trunk base
 box(-4,-14,8,16,2,'#463449')
 // Layered pine boughs with directional highlight & deep underside shadow
 const layers=[[0,-100,20,30],[-1,-74,29,34],[0,-48,39,38]]
 for(let i=0;i<layers.length;i++){
  let [lx,ly,w,bh]=layers[i]
  path(`M${lx} ${ly}Q${lx-w*.45} ${ly+bh*.58} ${lx-w} ${ly+bh}Q${lx-w*.35} ${ly+bh*.82} ${lx} ${ly+bh+4}Q${lx+w*.35} ${ly+bh*.82} ${lx+w} ${ly+bh}Q${lx+w*.45} ${ly+bh*.58} ${lx} ${ly}Z`,f)
  // Shadow on right half for 3D volume
  path(`M${lx} ${ly}L${lx} ${ly+bh+4}Q${lx+w*.35} ${ly+bh*.82} ${lx+w} ${ly+bh}Q${lx+w*.45} ${ly+bh*.58} ${lx} ${ly}Z`,'#1916322c')
  // Soft sunlit rim on left edge
  path(`M${lx} ${ly+2}Q${lx-w*.42} ${ly+bh*.55} ${lx-w*.92} ${ly+bh*.95}`,null,'#ffffff26',2.2)
  if(snow){
   path(`M${lx} ${ly}Q${lx-w*.45} ${ly+bh*.46} ${lx-w*.86} ${ly+bh*.72}Q${lx-w*.32} ${ly+bh*.62} ${lx} ${ly+bh*.7}Q${lx+w*.3} ${ly+bh*.6} ${lx+w*.82} ${ly+bh*.7}Q${lx+w*.42} ${ly+bh*.44} ${lx} ${ly}Z`,grad(ly,bh*.8,'#ffffff','#dcf2ff','#b7d9f7'))
  }
 }
 end()
}
function bush(x,y,r,f,light){
 oval(x,y+r*.12,r*1.02,r*.74,'#182d382e')
 oval(x,y,r,r*.77,f)
 oval(x-r*.28,y-r*.22,r*.55,r*.42,light?light+'55':'#ffffff1e')
 if(light)for(let i=-2;i<=2;i++)oval(x+i*r*.31,y-r*(.56-.075*i*i),r*.19,r*.1,light,null,0,i*.38)
}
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
 const silk='#f0ecff7a'
 for(let i=0;i<=6;i++){
 let a=i*Math.PI/12
 path('M0 0L'+(156*cos(a))+' '+(156*sin(a)),null,silk,1.3)
 if(i===6)break
 at(0,0,1,1,a)
 for(let r=25;r<154;r+=25)
 path('M'+r+' 0 Q'+r*.8+' '+r*.13+' '+r*.966+' '+r*.259,null,silk,1.2)
 end()}
 end()
}
function cellar(){
 box(0,0,1920,720,0,'#1b1730')
 let rand=seed(392)
 // Weathered ashlar stone courses with beveled highlights, cracks & creeping moss
 for(let j=0;j<13;j++)for(let i=-1;i<16;i++){
  let x=i*120+j%2*60,y=j*54
  let base=['#4a4369','#413b60','#534b74','#3f3e63'][Math.floor(rand()*4)]
  box(x+2,y+2,116,50,6,grad(y,50,base,'#2c2747'))
  // Top chisel bevel & bottom ambient occlusion
  box(x+5,y+3,110,4,2,'#c7bce82b')
  box(x+5,y+47,110,3,1,'#14102655')
  // Subtle stone speckles & micro-cracks
  for(let n=0;n<4;n++)oval(x+12+rand()*94,y+10+rand()*30,2+rand()*6,2+rand()*3,'#1a153038')
  if(rand()<.18)path(`M${x+20+rand()*60} ${y+4}l${rand()*14-7} ${12+rand()*12}l${rand()*12-6} ${8+rand()*10}`,null,'#19142e66',1.3)
  if(rand()<.11)oval(x+16+rand()*80,y+48,14+rand()*14,4,'#2b756b55')
 }
 for(let x=0;x<1920;x+=480){
 at(x,0)
 // Deep vaulted recessed arch with radial shadow depth
 box(133,188,214,380,[107,107,0,0],grad(180,360,'#0e0c21','#201b42','#3d4f7e'),'#221b36',8)
 box(142,197,196,365,[98,98,0,0],null,'#0b091b77',7)
 // Sculpted stone voussoirs with highlights
 for(let i=0;i<11;i++){
  at(240,295,1,1,(i-5)*Math.PI/11)
  path('M-15 -108L-20 -144H20L15 -108Z',grad(-144,36,i%2?'#81789e':'#6f668f','#494169'),'#29223a',2.5)
  path('M-16 -141H16',null,'#d2c8f044',2)
  end()
 }
 for(let i=0;i<7;i++)for(let u of [95,346]){
  box(u,295+i*43,39,42,4,grad(295+i*43,42,'#6c638d','#4a436b'),'#2c2645',2)
  box(u+3,297+i*43,33,3,1,'#c7bde633')
 }
 if(x===480){
  // Luminous amethyst & quartz crystal cavern vein
  glow(240,420,185,'#47f5ff58')
  glow(240,455,120,'#a97dff44')
  for(let j=0;j<13;j++)crystal(148+j*15,518,.85+rand()*2.3,sin(j)*.48)
  for(let j=0;j<36;j++)star(162+rand()*156,242+rand()*168,1.8+rand()*4.2,'#c8f8ff')
 }else if(x===1440){
  // Lead-lined stained-glass rose window with volumetric light shaft
  glow(240,319,185,'#c69cff55')
  oval(240,319,91,91,'#5b4c9e','#dfc6ff',5)
  for(let j=0;j<8;j++){
   at(240,319,1,1,j*tau/8)
   path('M0 0Q-48 -68 0 -84Q48 -68 0 0Z',grad(-84,84,j%2?'#8ef2ff':'#e1b3ff',j%2?'#368cb3':'#824cd1'),'#3c316e',3.5)
   end()}
  star(240,319,44,'#fff4be',8,'#5d4b9c')
  star(240,319,21,'#ffba56')
  oval(240,319,91,91,null,'#2b224a',2)
  path('M162 374L72 640H412L318 374Z',grad(370,270,'#dcbcff2e','#64f2ff14','#64f2ff00'))
 }else{
  // Wrought-iron barred gate with specular edge & riveted crossbar
  for(let i=-2;i<=2;i++){
   let y=295-Math.sqrt(107**2-(i*37)**2)
   box(234+i*37,y,12,370,4,hgrad(234+i*37,12,'#141126','#3e3b5c','#18152e'))
   box(236+i*37,y,2.5,368,1,'#9694ba77')
  }
  box(133,354,214,16,2,grad(354,16,'#3a3254','#1c1630'))
  for(let i=0;i<6;i++){oval(151+i*35,362,4.5,4.5,'#231b38');oval(150+i*35,361,3,3,'#9d8ba8')}
  // Glowing bioluminescent cavern fungi with gills & moss
  for(let m=0;m<3;m++){
   let mx=168+m*68
   glow(mx,514,34,'#4bf9e558')
   box(mx-3,512,6,15,2,'#c7fff9')
   oval(mx,511,13-m*2,7,grad(504,12,'#a4fff6','#36dcc9','#1d7d8a'),'#234a63',1.6)
   oval(mx-3,508,3,1.5,'#ffffffaa')
  }
 }
 // Ceiling crystal stalactites & carved stone cornice
 at(240,106)
 for(let j=-1;j<=1;j++)crystal(j*18,0,j?.52:.78,Math.PI+j*.22)
 end()
 // Fluted masonry pillar with carved capital
 for(let j=0;j<9;j++){
  box(9,88+j*59,68,57,6,hgrad(9,68,'#564c6e','#796d94','#443b5c'),'#2b223d',2.5)
  box(13,90+j*59,60,3,1,'#cabfe633')
 }
 box(-2,101,90,34,6,grad(101,34,'#9e8fb0','#695d7d'),'#282138',3)
 box(4,105,78,5,2,'#e8def744')
 box(0,0,480,104,0,grad(0,104,'#121024','#36304c'),'#201a32',3)
 path('M152 0L193 34L179 56L213 81L209 104M181 56L145 53L121 72M193 34L226 25L241 36',null,'#131126',4)
 path('M345 104L333 68L363 50L346 28L355 0M333 68L312 56',null,'#17132a',3.5)
 box(0,104,480,11,2,grad(104,11,'#a796b3','#6a5e7d'))
 cobweb(x%960?9:77,115,x%960?-1:1)
 // Warm forged-bronze brazier with fire glow
 glow(43,304,205,'#ffb84c96')
 at(43,326)
 box(-6,13,12,50,5,hgrad(-6,12,'#8d4f2c','#dc8b50','#7d4427'),ink,2.5)
 box(-21,51,42,10,4,grad(51,10,'#f7b35b','#a65d35'),ink,2.5)
 path('M-36 0Q0 68 36 0Z',grad(0,38,'#d47a4c','#7c3d34'),ink,2.5)
 box(-38,-5,76,12,4,grad(-5,12,'#ffe17d','#d4823b'),ink,2.5)
 star(0,16,9,'#ffe98c');end();end()
 }
 box(0,0,1920,175,0,grad(0,175,'#0e0a2199','#0e0a2100'))
}
function fire(x){
 let pulse=sin(t*11+x)*.08
 glow(x,294,110+pulse*95,'#ffba4444')
 at(x,320,1+.06*sin(t*9+x),1+.12*sin(t*12+x))
 path('M-20 1Q-35 -15 -19 -45L-13 -27Q4 -44 -4 -77Q22 -58 15 -31L25 -43Q35 -14 19 1Z',grad(-75,78,'#ffdf5e','#ff792f','#d93f29'))
 path('M-14 1Q-21 -12 -7 -28L-6 -15Q6 -29 4 -46Q28 -13 12 1Z',grad(-46,48,'#fff8a8','#ffdb51','#ff952e'))
 oval(1,-8,8,12,'#fffce0')
 oval(1,-3,4,6,'#8ef3ff99')
 for(let j=0;j<6;j++)oval(18*sin(t*3.3+j*1.7),-38-(t*46+j*15)%74,1.8,2.8,'#ffea8a')
 end()
}
function gem(x,y,s=1,big=false){
 at(x,y,s*(big?1.45:1))
 glow(0,0,big?48:24,'#48ffdf44')
 path('M-16 -5L-9 -15H9L16 -5L0 16Z',grad(-15,31,'#7dffe8','#06c8a8','#08707d'),'#105966',2.4)
 path('M-16 -5L-9 -15H9L16 -5Z',grad(-15,10,'#d4fff6','#5cffdc'))
 path('M-7 -5H7L0 16Z',grad(-5,21,'#47ffd4','#00a89a'))
 path('M7 -5H16L0 16Z','#007f85bb')
 path('M-16 -5H-7L0 16Z','#86ffeb55')
 path('M-7 -5L0 -15L7 -5Z','#e8fff9')
 star(-8,-9,big?8:6,'white')
 if(big)star(0,1,8,'#fffca0',4)
 end()
}
function heart(x,y,s=1,empty=false){
 at(x,y,s)
 path('M0 15C-31 -5 -11 -23 0 -11C11 -23 31 -5 0 15Z',empty?'#dfcfc4':grad(-17,32,'#ff9eb0','#ff3d6c','#b81f4d'),empty?'#c1a8ac':'#8f2444',2)
 if(!empty){
  oval(-7,-8,4.6,2.6,'#fff9f0cc',null,0,-.55)
  oval(7,-6,2,1.3,'#ffbfd088',null,0,.4)
 }
 end()
}
const ink='#3d2742',skin='#ffdab2'
function eyes(x,y,s=1,mood='idle'){
 at(x,y,s)
 for(let i of [-1,1]){
  // Soft rosy blush gradient
  oval(11.5*i,5.5,5.6,3.1,rgrad(11.5*i,5.5,0,5.6,'#ff8c8caa','#ff8c8c00'))
  if(mood==='happy'){
   path('M'+(i*8-4.2)+' 1Q'+(i*8)+' -5.5 '+(i*8+4.2)+' 1',null,ink,2.3)
  }else if(t%4<.12){
   oval(i*8,0,3.4,1,ink)
  }else{
   // Expressive storybook eye with iris depth & dual catchlights
   oval(i*8,0,3.8,5.3,'#ffffff','#4a304f',1.1)
   oval(i*8+.3,.3,2.9,4.2,grad(-4,9,'#2c1d38','#593d70','#7d60a3'))
   oval(i*8+.3,.2,1.7,2.4,'#1d1329')
   oval(i*8+1.3,-1.8,1.35,1.55,'#ffffff')
   oval(i*8-.9,2,.8,.8,'#ffeec2')
   // Delicate upper lash curve
   path(`M${i*8-3.8} -3Q${i*8} -6.2 ${i*8+4.2} -2.6`,null,ink,1.6)
  }
 }
 // Subtle cute nose & expression
 oval(0,3.2,1.6,1,'#f2ae8d88')
 if(mood==='wow')oval(0,6.8,3.1,3.7,'#e6567c',ink,1.3)
 else if(mood==='happy')path('M-4.2 4.5Q0 10.5 4.2 4.5',null,ink,1.9)
 else path('M-3.2 5.4Q0 9.2 3.2 5.4',null,ink,1.5)
 end()
}
function wand(x,y,n,a){
 at(x,y,1,1,a)
 glow(0,-37,42,['#ffed67aa','#53ffcebb','#95eeffbb'][n])
 // Sculpted gilded handle with ornamental pommel & grip wrap
 box(-3,-34,6,42,3,hgrad(-3,6,'#d17d45','#ffe285','#b05a3e'),'#7a3758',1.6)
 for(let y=-22;y<-2;y+=6)path(`M-3 ${y}L3 ${y+3}`,null,'#fff2b2aa',1.2)
 oval(0,8,4.8,4.8,rgrad(-1,6,0,5,'#fff7b8','#f0a43c','#94436a'),'#7a3758',1.4)
 if(n==1){
  // Ornate emerald cradle
  path('M-11 -28Q0 -22 11 -28L7 -34H-7Z','#ffcf5e','#8a4636',1.5)
  gem(0,-38,.92)
  star(cos(t*5)*14,-38+sin(t*5)*11,4.5,'#b8ffef')
 }else if(n===2){
  // Faceted crystal frost blade with fuller groove & golden crossguard
  path('M0 -68L11 -28L0 -18L-11 -28Z',grad(-68,50,'#ffffff','#9ef4ff','#4e99e8'),'#3b63a8',2.4)
  path('M0 -68L11 -28L0 -18Z','#5eb0f566')
  path('M0 -64L-5 -28L0 -22Z','#ffffffcc')
  box(-17,-23,34,6,3,grad(-23,6,'#fff19e','#e09338'),ink,1.8)
  gem(0,-20,.36)
  star(0,-54,7.5,'#ffffff',4,null,t*3)
 }else{
  star(0,-38,18,rgrad(-3,-42,0,19,'#fffbe0','#ffd447','#d47a2a'),5,'#994c2c')
  star(0,-38,10,'#fff9b8',5)
  star(cos(t*4)*15,-38+sin(t*4)*11,4.5,'#fff9b5')
 }
 end()
}
function girl(p){
 let run=abs(p.v)>5&&p.floor,step=run?sin(t*16)*8:p.floor?0:7
 let tilt=p.floor?0:max(-.14,min(.14,p.u*-.00018))*p.dir
 at(p.x,p.y,p.dir*1.1,1.1)
 if(p.star>0){
  glow(0,-52,96,'#ffe78a66')
  for(let i=0;i<5;i++){
   let a=t*4+i*tau/5
   star(cos(a)*46,-52+sin(a)*34,6+sin(t*8+i)*2,['#ff86b8','#ffe76b','#6effda','#88d8ff','#d29eff'][i],4,null,a)
  }
 }
 // Iridescent gossamer fairy wings on flutter / Starlight mode
 if(p.flutter>0||p.star>0){
  let wa=p.flutter>0?min(1,p.flutter*3):.78
  let flap=sin(t*28)*.32
  c.save();c.globalAlpha*=wa*.86
  at(-14,-48,1,1,-.22+flap)
  path('M0 0C-36 -38 -60 -8 -26 6C-46 18 -24 36 0 10Z',grad(-28,50,'#ffffff','#aef9ff','#ffaee3'),'#fff8d6',1.8)
  path('M-2 0Q-24 -14 -40 -10M-2 3Q-22 10 -30 18',null,'#ffffffaa',1.3)
  star(-24,-6,5.5,'#fff')
  end();c.restore()
 }
 // Velvet cloak with inner lining, shaded folds & gold trim
 let capeAngle=(run?.26:p.floor?.06:p.u<0?-.18:.42)+sin(t*(run?12:3.5))*.11
 at(-10,-50,1,1,capeAngle)
 path('M-3 -10Q-14 27 -33 34Q-19 46 20 36L18 -9Z',p.star>0?grad(-10,48,'#ff69a8','#ffcf59','#78e8ff'):grad(-10,48,'#e84476','#b82655','#851b42'),ink,2.2)
 path('M-10 4Q-17 24 -26 32Q-12 36 -4 28Z','#5c123044')
 path('M-23 34Q-9 39 14 33',null,'#ffd16b',2.2)
 end()
 // Stockings & buckled Mary-Jane boots with highlights
 for(let i of [-1,1]){
  at(i*7+step*i,-10-abs(step)*.35)
  box(-4,-8,9,16,4,hgrad(-4,9,'#e8d8cc','#fffaf2','#e3cfc2'),ink,1.8)
  box(-6,2,16,8.5,4,grad(2,9,'#c7486a','#802542'),ink,1.8)
  oval(3,4.5,3,1.2,'#ffadc266')
  oval(-1,3.5,2.2,2.2,'#ffd86b')
  end()
 }
 c.translate(0,-abs(step)*.35+sin(t*3))
 if(tilt)c.rotate(tilt*p.dir)
 // Back hand
 oval(-18,-36,5.8,6.5,rgrad(-20,-38,0,8,'#ffebd4','#ffd2a8','#e8a984'),ink,1.8)
 // Multi-layered storybook dress: petticoat lace, shaded velvet skirt, bodice & golden embroidery
 path('M-12 -52Q-9 -40 -27 -17Q-4 -4 26 -16Q11 -34 11 -52Z',grad(-52,42,'#fffbf0','#f5dfc4'),ink,2.4)
 // Delicate scalloped lace trim
 for(let i=-4;i<=4;i++)oval(i*5.6,-15.5-abs(i)*.25,3.5,2.4,'#fffcf5')
 path('M-12 -53Q-11 -37 -25 -22Q0 -10 24 -22L11 -52Z',grad(-53,42,'#ffc2cb','#f25786','#bd2c5c'),'#822548',2)
 // Soft skirt pleats (sunlit highlight + shadow folds)
 path('M-6 -39L-12 -19Q-1 -15 11 -19L5 -39Z',grad(-39,24,'#ffd1d8','#ff93ad'))
 path('M-15 -34L-20 -20M14 -34L19 -20',null,'#85214755',2)
 path('M-21 -22.5Q-4 -13.5 20 -21.5',null,'#ffd670',2)
 for(let i=-1;i<=1;i++)star(i*12,-23.5-abs(i)*3,2.9,'#fff8c4')
 // Golden waist sash & jewel clasp
 oval(0,-39,14.5,3.6,grad(-42,7,'#fff09e','#f0a83c'),'#944f32',1.3)
 star(0,-39.5,6.5,'#fffee0')
 // Soft white lace collar
 path('M-11 -52Q0 -44 11 -52Q13 -56 8 -57Q0 -50 -8 -57Q-13 -56 -11 -52Z','#fffaf0','#ba8d9a',1.4)
 // Richly shaded hair volume & silky curls
 oval(0,-68,34,32,rgrad(-10,-80,4,36,'#544068','#30233d','#1f162b'),ink,2.4)
 oval(-22,-55,16,13,rgrad(-25,-58,2,16,'#523d66','#2e213b'),ink,2)
 oval(23,-55,13,12,rgrad(20,-58,2,14,'#523d66','#2e213b'),ink,2)
 // Porcelain face with warm directional skin shading
 oval(4,-66,26,22,rgrad(-2,-74,3,29,'#fff0de','#ffd8b0','#ebb28c'),ink,2.1)
 oval(-21,-63,6,7,rgrad(-23,-65,1,7,'#ffe8ce','#f5bd96'),ink,1.8)
 // Sculpted bangs with glossy hair sheen
 path('M-28 -65C-35 -110 29 -112 31 -69Q19 -74 11 -85Q5 -72 -17 -70L-16 -60Z',grad(-108,48,'#4f3b63','#2e213c','#22182e'),ink,2.1)
 path('M-24 -77Q-18 -97 5 -93Q-8 -89 -15 -78Z','#8b6f9977')
 path('M4 -93Q18 -92 24 -78Q14 -87 4 -90Z','#8b6f9955')
 let mood=win>0||p.cheer>0?'happy':p.u<-580?'wow':'idle'
 eyes(7,-62,1.17,mood)
 // Satin red hair ribbon bow with folded depth & golden center brooch
 at(-18,-92,1,1,-.38)
 path('M-4 3L-12 20L-3 15Z M4 3L12 19L4 14Z','#c92852',ink,1.6)
 path('M0 0Q-25 -22 -18 6Q-17 16 0 5Q17 18 19 3Q22 -18 0 0Z',grad(-16,28,'#ff7392','#f23863','#b81d46'),ink,2.1)
 path('M-13 -4Q-8 -9 -3 -1M13 -4Q8 -9 3 -1',null,'#ffb3c488',2)
 oval(0,2,6,6,rgrad(-2,0,0,7,'#fff6b0','#ffbe47','#b86928'),ink,1.6);end()
 // Puff sleeve with sunlit highlight
 oval(13,-43,8.4,8.4,rgrad(10,-46,1,10,'#ffe3e8','#ff9eb0','#d95b7e'),ink,1.9)
 wand(22,-35,p.weapon,p.swing>0?1.35:.46+sin(t*4)*.06)
 oval(21,-35,5.8,5.8,rgrad(19,-37,0,7,'#ffebd4','#f2bc96'),ink,1.8)
 end()
}
function buddy(x,y,carrot=false){
 at(x,y+sin(t*5)*2)
 if(carrot){
  // Detailed feathery leafy carrot crown
  for(let i=-1;i<=1;i++){
   at(i*9,-58,1,1,i*.52)
   path('M0 0Q-10 -15 -4 -28Q0 -21 4 -28Q10 -15 0 0Z',grad(-28,28,'#a8eb65','#4ca84a'),ink,1.8)
   path('M0 -2V-22',null,'#d9ff99aa',1.3)
   end()
  }
  // Shaded organic carrot root with horizontal root ridges
  path('M-20 -39Q-20 -60 3 -55Q32 -53 6 -5Q0 7 -6 -5Z',hgrad(-20,44,'#ffbd66','#ff8f33','#d15c1d'),ink,2.5)
  path('M-12 -46Q-11 -26 -3 -10',null,'#ffd89e77',3.5)
  for(let r of [[-12,-42,-2],[-9,-30,4],[-5,-19,3]])path(`M${r[0]} ${r[1]}Q${r[0]+8} ${r[1]+2} ${r[0]+14+r[2]} ${r[1]}`,null,'#b84d1866',1.5)
  for(let i of missingArm?[-1]:[-1,1])oval(i*20,-28,5,8,grad(-36,16,'#ffd082','#f08b3c'),ink,1.8,i)
  eyes(1,-37)
 }else{
  // Translucent veined fairy-dragon wing
  at(-12,-32,1,1,-.25+sin(t*12)*.22)
  path('M0 0Q-24 -26 -29 -2Q-16 10 0 4Z',grad(-24,30,'#e0fff6','#76e8c8','#3ba690'),'#257367',1.8)
  path('M-2 0L-21 -10M-3 2L-22 0',null,'#ffffffaa',1.2)
  end()
  // Golden-amber dorsal spines with highlight
  for(let i=0;i<4;i++)star(-8-i*6,-52+i*12,10,grad(-60+i*12,20,'#ffe78a','#f29e38'),5,ink)
  // Softly shaded emerald dragon body & ribbed cream belly
  path('M-13 -39Q-14 -18 -39 -23Q-32 -6 -15 -7Q-16 3 -4 0L1 -5Q18 3 15 -7L12 -28Z',grad(-40,42,'#73e8ba','#3bb38a','#247a6a'),ink,2.2)
  oval(4,-17,9.5,11.5,grad(-28,22,'#fffbe0','#f5df8c'))
  for(let j=-1;j<=1;j++)path(`M-3 ${-17+j*6}Q4 ${-15+j*6} 11 ${-17+j*6}`,null,'#d6b25c88',1.4)
  for(let j=0;j<3;j++)oval(-11-j*6,-15-j%2*4,2.4,2.4,'#1e7066')
  path('M-20 -38C-22 -66 20 -65 21 -45Q35 -43 27 -30Q19 -22 -5 -26Q-20 -27 -20 -38Z',grad(-65,42,'#96f5cc','#54d4a2','#2f997b'),ink,2.2)
  oval(-5,-54,9,4,'#d9ffef66',null,0,-.25)
  eyes(4,-41,.92);oval(22,-39,1.8,1.8,ink)
 }
 end()
}
function enemy(o){
 at(o.x,o.y,1,1)
 const chilled=o.chill>0
 if(o.kind==='guard'){
  let hop=o.hop>0?abs(sin(o.hop*Math.PI))*42:0
  c.translate(0,-hop)
  if(o.charge>0)glow(0,-38,54*o.charge,'#ff93c7aa')
  // Metallic shaded royal palace armor with beveled plates & rivets
  box(-22,-57,44,56,14,chilled?grad(-57,56,'#a3deff','#5a9ad1'):hgrad(-22,44,'#44396e','#7d6eb8','#3d3163'),ink,2.6)
  box(-17,-47,34,18,8,grad(-47,18,'#1b122b','#3b2754'),'#c4a8ff44',1.2)
  oval(-7,-38,4.2,3.2,o.charge>0?'#fff89a':'#ffbc5f');oval(7,-38,4.2,3.2,o.charge>0?'#fff89a':'#ffbc5f')
  box(-26,-62,52,13,6,grad(-62,13,'#ffe98a','#e89d3a'),ink,2.2)
  star(0,-58,12,'#ff6b8f',4,ink)
  box(-23,-22,46,8,3,grad(-22,8,'#ffea8a','#cf8534'),ink,1.6)
  // Metallic chest sheen
  path('M-13 -27L-13 -4M13 -27L13 -4',null,'#ffffff26',2.2)
  if(o.caster)star(0,-74,9+sin(t*7)*2,'#ffdf76',4)
  if(chilled)star(0,-30,14,'#d9fbff',6)
  end();return
 }
 if(o.kind==='slime'){
  let sq=o.squash||0,sx=1+sq*.24,sy=1-sq*.22
  const frost=o.theme==='frost'
  at(0,0,sx,sy)
  oval(0,1,26,5,'#1f173030')
  // Translucent glossy jelly dome with internal suspended bubbles/leaves
  path('M-28 0Q-33 -38 0 -43Q33 -38 28 0Z',chilled?'#9deaff':frost?rgrad(-8,-28,4,36,'#ffffff','#96e3ff','#4b8ad4'):rgrad(-8,-28,4,36,'#d8ff96','#4fd180','#1a7a5e'),ink,2.4)
  oval(-10,-12,4,3,'#ffffff44');oval(12,-14,3,2.5,'#ffffff38')
  // Wet specular gloss highlight
  path('M-18 -24Q-12 -36 2 -36',null,'#ffffffbb',3.5)
  oval(-14,-28,3,2,'#ffffff')
  if(frost){
   star(0,-45,10,'#e8fcff',6,'#4b83bd')
  }else{
   path('M0 -42Q-11 -57 -2 -60Q7 -55 0 -42ZM0 -42Q13 -55 17 -46Q9 -41 0 -42Z',grad(-60,18,'#b8f76f','#3ea65b'),ink,1.8)
   flower(6,-52,6,'#ff8eb5')
  }
  eyes(0,-19,.95)
  end();end();return
 }
 if(o.kind==='beetle'){
  const dash=o.dash>0,curl=o.charge>0||dash
  at(0,curl?-22:0,1,1,dash?t*11*(o.dir||1):0)
  if(curl){
   glow(0,0,44,'#b873ff88')
   oval(0,0,24,24,rgrad(-6,-8,2,26,'#e8beff','#8044c2','#3b1d6b'),ink,2.6)
   for(let j=0;j<4;j++)path('M-16 '+(-9+j*6)+'Q0 '+(-15+j*6)+' 16 '+(-9+j*6),null,'#ffd67a',2.2)
   star(0,0,10,'#8efaff',4)
  }else{
   oval(0,1,26,5,'#1d143036')
   for(let i of [-1,1])oval(i*15,-4,7.5,4.2,ink)
   // Iridescent segmented amethyst carapace
   path('M-28 -6Q-29 -38 0 -40Q29 -38 28 -6Z',chilled?'#7dc8f0':rgrad(-8,-30,3,34,'#e0adff','#7e44ba','#3d1e69'),ink,2.6)
   path('M-21 -18Q0 -28 21 -18',null,'#ffda7a',2.4)
   path('M-14 -30Q0 -36 14 -30',null,'#ffffff55',2)
   // Faceted crystal horn
   path('M-18 -27L-33 -48L-9 -34Z',grad(-48,21,'#e6ffff','#52f5ff','#4e7ce6'),ink,2)
   eyes(-7,-15,.85)
  }
  end();end();return
 }
 // Segmented scorpion with glossy carapace highlights
 let f=o.good?'#74d8f6':chilled?'#7ecff5':'#b283de'
 let fDark=o.good?'#3a9ec9':'#6f459e'
 oval(0,1,24,5,'#2015302e')
 for(let i=0;i<6;i++){
  let tx=-24-10*sin(i*.88),ty=-19-i*8
  oval(tx,ty,7.2,8.2,rgrad(tx-2,ty-2,1,9,'#ffffff88',f,fDark),ink,1.8)
 }
 for(let i of [-1,1]){
  oval(i*13,-6,10,6,ink)
  oval(i*28,-22+sin(t*5)*3,10,12,rgrad(i*26,-25+sin(t*5)*3,1,13,'#ffffff88',f,fDark),ink,2)
 }
 oval(0,-19,23,17,rgrad(-6,-25,2,25,'#ffffff88',f,fDark),ink,2.5)
 eyes(0,-20)
 if(o.good){heart(0,-54+sin(t*4)*3,.7);oval(10,-16,3,5,'#359cf0')}
 else path('M-14 -28L-4 -24M14 -28L4 -24',null,ink,2.8)
 if(chilled)star(0,-20,12,'#e5ffff',6)
 end()
}
function starlightArt(){
 glow(0,0,64,'#fff08288')
 for(let i=0;i<5;i++){
  let a=t*2.6+i*tau/5
  star(cos(a)*25,sin(a)*21,6.5,['#ff7eb6','#ffdf63','#63ffda','#7ed9ff','#c98cff'][i])
 }
 star(0,0,22,rgrad(-4,-5,0,22,'#ffffff','#fff380','#ff9f59'),5,'#d96c4c',sin(t*2)*.2)
 star(0,0,11,'#ffffff',5)
}
function starRingArt(o){
 let pulse=1+.06*sin(t*5+o.x)
 at(0,0,pulse,pulse)
 glow(0,0,62,'#ffe37666')
 oval(0,0,34,42,null,'#d48a28',10)
 oval(0,0,34,42,null,'#ffe066',6)
 oval(0,0,34,42,null,'#fffce0',2.5)
 for(let i=0;i<4;i++){
  let a=t*3+i*tau/4
  star(cos(a)*34,sin(a)*42,7.5,'#fff9b8',4)
 }
 end()
}
function golemArt(o){
 const charge=o.when===undefined?0:max(0,t-o.when-1.45)
 const bob=sin(t*3.2)*5
 glow(0,-85,130,'#60f1ff3d')
 oval(0,2,58,10,'#17112c55')
 // Carved stone-and-crystal feet
 for(let s of [-1,1]){
  box(s*31-18,-26,36,27,10,grad(-26,27,'#7c68b0','#3e3068'),ink,3.5)
  box(s*31-12,-23,24,4,2,'#c7baf044')
 }
 at(0,bob)
 // Floating faceted quartz crystal shoulders
 for(let s of [-1,1]){
  at(s*58,-92+sin(t*4+s)*6,s,1)
  path('M-16 14L-22 -24L0 -50L22 -20L16 14Z',grad(-50,64,'#e0ffff','#4bdff0','#654cc4'),ink,3.5)
  path('M0 -50L-4 -18L-16 14L-22 -24Z','#ffffff66')
  end()
 }
 // Sculpted amethyst-stone torso with glowing runic fractures & crystal core
 path('M-46 -22L-54 -116L0 -140L54 -116L46 -22Z',grad(-140,118,'#987dd4','#5c4896','#31245e'),ink,4.2)
 path('M-46 -22L-54 -116L0 -140L0 -22Z','#ffffff14')
 path('M-34 -90L-18 -72M34 -90L18 -72M-28 -44L-14 -56M28 -44L14 -56',null,'#73fff588',2.4)
 path('M0 -118L24 -78L0 -40L-24 -78Z',grad(-118,78,'#ffffff','#53f8ef','#6d65eb'),'#2f245e',3)
 path('M0 -118L-4 -78L0 -40L-24 -78Z','#ffffff66')
 star(0,-78,16,'#ffffff',4,null,t*2)
 // Head & crown crystals
 box(-34,-166,68,52,20,grad(-166,52,'#856cc2','#4b3982'),ink,3.8)
 box(-26,-150,52,22,10,'#1e153b','#7efaff44',1.8)
 for(let s of [-1,1]){
  glow(s*12,-139,18,charge>0?'#ffea7577':'#63fff566')
  oval(s*12,-139,6,6,charge>0?'#ffea75':'#78fff8')
 }
 for(let j=-1;j<=1;j++)crystal(j*17,-162,j?.44:.65,j*.25)
 end()
 // HP bar
 box(-56,-212,112,13,6,ink)
 box(-53,-209,106*max(0,o.hp)/7,7,4,grad(-209,7,'#b5fff9','#36decb'))
 if(charge>0){
  glow(-38,-14,74*charge,'#63fff5cc')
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
  glow(a.x,a.y,a.r*2.4,a.f.length===7?a.f+'88':a.f.length===4?a.f+'8':a.f)
  oval(a.x,a.y,a.r*.65*k,a.r*.65*k,'#ffffff')
  c.restore();return
 }
 if(a.kind==='petal'){
  at(a.x,a.y,k,k,a.life*5+a.r)
  oval(0,0,a.r,a.r*.52,a.f,'#ffffff55',.8)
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
 oval(0,-132,24,31,rgrad(-7,-142,2,32,'#ffffffaa',['#ff6192','#ffe076','#75dffa'][j+1],['#c22959','#cf9523','#2e96bd'][j+1]),ink,1.8)
 oval(-8,-142,6,9,'#ffffffbb');end()}
 break
 case 'bats':
 y=-min(163,s*112)+sin(s*9)*7;x=115*sin(s*1.6)
 for(let i of [-1,1]){
 at(x+20*i,y-77,1,1)
 for(let j of [-1,1]){at(0,0,j,1,j*sin(s*20)*.65);path('M0 0Q15 -30 37 -17Q24 -7 32 6Q15 1 11 15Z',grad(-25,40,'#8d72b8','#4e3d70'),ink,1.8);end()}
 oval(0,0,13,13,'#514471',ink);eyes(0,-2,.54);end()}
 break
 case 'shout':
 for(let i=0;i<12;i++){
 let k=min(1,max(0,s*1.6-.6-i*.12))
 if(k)oval(230*(1-k)+i*17-85,-427*(1-k)-12-13*(i%3),26,26,rgrad(230*(1-k)+i*17-91,-427*(1-k)-18-13*(i%3),2,28,'#ffffff','#dcf4ff','#9bc9e6'),'#92bfe0',2)}
 y=-abs(sin(min(s,2)*7))*26;angle=min(1,s)*1.1;break
 case 'snowman':
 x=107;y=-117;angle=Math.PI/2
 oval(81,-54,60,55,rgrad(65,-72,8,65,'#ffffff','#e4f6ff','#b3d7f0'),'#88bddb',3)
 oval(81,-134,43,43,rgrad(70,-148,5,48,'#ffffff','#e4f6ff','#b3d7f0'),'#88bddb',3)
 eyes(84,-147,1.3);box(37,-109,88,15,7,grad(-109,15,'#ff6b91','#c22d55'));break
 case 'rug':
 x=155*sin(s*3);y=-87+sin(s*6)*71;angle=cos(s*3)*.4
 at(x,y,1,1,angle);box(-82,-3,164,16,6,grad(-3,16,'#cf4692','#871f5a'),'#ffcc57',3.5)
 for(let i=-3;i<=3;i++)star(i*22,5,7,'#ffda79');end();break
 case 'crown':
 y=-abs(sin(s*6))*38
 at(0,y-57-225*max(0,1-s*2))
 path('M-28 0L-37 -36L-14 -20L0 -45L14 -20L37 -36L28 0Z',grad(-45,45,'#fff49e','#f2ab38'),ink,2.5)
 gem(0,-15,.56);end();break
 case 'mushroom':
 y=-abs(sin(s*5.5))*115
 angle=sin(s*5.5)*.28
 at(0,0,1+max(0,.22-abs(y)*.004),1-max(0,.18-abs(y)*.003))
 box(-10,-28,20,28,6,hgrad(-10,20,'#e8cfa0','#fff7db','#d4b383'),ink,2.2)
 oval(0,-30,36,18,rgrad(-10,-36,3,38,'#ff96b2','#f2436e','#a62048'),ink,2.6)
 oval(-14,-34,6,4,'#fff8e0');oval(12,-32,5,3.5,'#fff8e0');oval(0,-38,4,3,'#fff8e0')
 end()
 y-=38
 break
 case 'magic':
 angle=sin(s*7)*.14
 at(32,-38,1,1,.3+sin(s*11)*.5)
 box(-2,-24,4,28,2,'#c98344',ink,1.4);star(0,-26,9,'#fff275',5)
 end()
 at(44+sin(s*2)*18,-86-min(40,s*25)+sin(s*4)*8,1,1,sin(s*3)*.18)
 glow(0,0,38,'#ffec8466')
 box(-14,-10,28,20,[4,4,12,12],grad(-10,20,'#ffffff','#f2e0d5'),'#9c577d',2.2)
 oval(16,-1,6,7,null,'#9c577d',2.2)
 star(0,-22,6,'#ffe866')
 end()
 break
 }
 at(x,y,1,1,angle);buddy(0,0,true);end()
}
