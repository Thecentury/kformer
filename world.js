// Fixed-width layers scroll independently. Only the current world's art is cached.
function glow(x,y,r,f){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 const edge=/^#[0-9a-f]{6}/i.test(f)?f.slice(0,7)+'00':/^#[0-9a-f]{3}/i.test(f)?f.slice(0,4)+'0':'transparent'
 g.addColorStop(0,f);g.addColorStop(1,edge)
 oval(x,y,r,r,g)
}
function leaves(x,y,s,a,f,light){
 at(x,y,s,s,a)
 path('M0 0Q-16 -23 1 -42Q18 -21 0 0Z',f)
 path('M0 0Q-16 -23 1 -42Z',light)
 path('M0 -2L1 -36',null,'#ffffff38',1.2)
 end()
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
// Feather the left edge over the preceding panorama. Keep only the current
// world's one or two tiles, regardless of the length of the route.
let scenery
function panorama(offset){
 const w=1680,h=690,overlap=190,span=w-overlap
 const scroll=round(cam*.19)+overlap
 const names=['forest','cavern','peaks','palace']
 if(!scenery)scenery={}
 const extra=(H-720)*.58
 const y=-offset-45+min(42,(offset-extra)*.23)
 for(let i=Math.floor((scroll-overlap)/span);i*span-scroll<W+12;i++){
  const name=!L&&i%2?'glade':names[L]
  if(!scenery[name]){
   const img=document.images[name]
   if(!img.complete||!img.naturalWidth)continue
   scenery[name]=sprite(w,h,()=>{
    c.drawImage(img,0,0,w,h)
    c.globalCompositeOperation='destination-in'
    c.fillStyle=hgrad(0,overlap,'#0000','#000')
    c.fillRect(0,0,w,h)
   })
  }
  c.drawImage(scenery[name],i*span-scroll,y,w,h+extra)
 }
}

function canopy(offset){
 const img=document.images.canopy
 if(!img.naturalWidth)return
 // Pair asymmetric boughs at the trunk so neither cut edge is exposed.
 for(let x=-30-round(cam*.65)%1350;x<W+410;x+=1350){
  if(x<-580)continue
  at(x,-offset-39+min(25,offset*.12))
  c.drawImage(img,-3,0,580,267)
  c.scale(-1,1)
  c.drawImage(img,-4,-1,415,218)
  end()
 }
}

function orchardBloom(amount){
 if(!amount)return
 c.save()
 c.globalAlpha=amount
 box(0,0,W,540,0,grad(0,540,'#ffb1b533','#ffaf7800'))
 for(let i=0;i<26;i++){
  const x=(i*173+t*26+sin(t+i)*28+W-cam*.61%W)%W
  const y=(i*67+t*29)%558
  oval(x,y,5,2.4,'#ffb9cf',null,0,t+i)
 }
 c.restore()
}

function atmosphere(offset){
 // Independent depth bands of drifting pollen, sparks, snow or stardust.
 const color=['#fff488','#ff952b','#e2faff','#ffdf89'][L]
 const count=L===2?98:48
 for(let i=0;i<count;i++){
  const depth=.27+i%5*.13
  const x=(i*283+sin(t*.72+i)*25+W-cam*depth%W)%W
  const speed=L===2?52:L===1?-55:-13
  const y=(i*173+t*speed*depth%610+610)%610-offset*.65
  const size=depth*(2.6+sin(t*2+i))
  if(i%3===0)glow(x,y,size*6,color+'66')
  if(L===3&&i%4===0)star(x,y,size*2,color)
  else oval(x,y,size*.8,size,L===1?color:'#fffde3bb',null,0,sin(i))
 }
}

function sky(offset){
 const shade=['#081f21','#100d20','#16284c','#101028'][L]
 box(-12,-offset-12,W+24,H+24,0,shade)
 panorama(offset)
 // Keep the play area in half shadow below the bright distant light.
 const haze=['#0038328c','#55081865','#20296355','#17133c66'][L]
 const fade=502+(H-720)*.58
 box(-12,140-offset,W+24,fade+50,0,grad(140-offset,fade,'#00142400',haze,shade))
 if(!L){
  canopy(offset)
  const bloom=orchardTime===null?0:min(1,(t-orchardTime)/3)
  orchardBloom(bloom)
  drawRainbow(bloom*.56)
  if(orchardTime!==null&&t-orchardTime<5){
   const age=t-orchardTime
   for(let i=0;i<16;i++)
    butterfly(orchardX-cam+age*(80+i*15)+43*sin(i+age*2),487-age*(70+i*11)+sin(i*4+age*4)*25,.84,i)
  }
  for(let i=0;i<4;i++){
   const x=(170+i*347+sin(t*.72+i)*65+W-cam*.75%W)%W
   butterfly(x,298+sin(t*1.6+i*21)*48,.5+i*.08,i)
  }
 }else if(L===1){
  for(let x=360-round(cam*.52)%1020;x<W+75;x+=1020){
   at(x,-offset-10,1,1,.05*sin(t*.8))
   for(let i=0;i<11;i++)oval(0,i*13,4,8,null,'#291528',3)
   lantern(0,159,.94)
   end()
  }
 }else if(L===3&&t%7.5<1.1){
  const k=t%7.5/1.1,sx=W*.85-k*480,sy=42+k*145-offset
  path('M'+sx+' '+sy+'l95 -28',null,grad(sy-28,28,'#fff8c400','#fffde4cc'),3)
  star(sx,sy,8,'#fffee0',4,null,t*6)
 }
 atmosphere(offset)
}

function foreground(offset){
 at(0,-offset)
 const shade=['#041e1e','#150c19','#132448','#0d0e25'][L]
 if(!L&&document.images.canopy.naturalWidth){
  // Close leaves move past the camera faster than the player.
  for(let x=45-round(cam*1.14)%1160;x<W+350;x+=1160){
   at(x,H+56,1,-1)
   c.drawImage(document.images.canopy,-3,0,446,184)
   c.scale(-1,1)
   c.drawImage(document.images.canopy,-3,18,324,128)
   end()
  }
 }
 box(0,0,W,H,0,grad(0,H,shade+'8a',shade+'00',shade+'00',shade+'bc'))
 for(let i=0;i<9;i++){
  const x=(i*311+sin(t*.6+i*3)*38+W*2-cam*1.18%W)%W
  const y=L===2?(i*119+t*78)%H:600-(t*19+i*85)%246
  const color=['#ffef8a','#ff6f29','#ffffff','#ffcf77'][L]
  glow(x,y,18,color+'42')
  oval(x,y,3,3,color+'99')
 }
 end()
}

// Source rows in terrain.webp, measured relative to the walkable surface.
// The transparent tufts and rounded corners can overhang the hit box.
const strata=[
 {surface:110,bottom:318,shadow:'#061d1b'},
 {surface:393,bottom:608,shadow:'#120f1f'},
 {surface:688,bottom:918,shadow:'#142749'},
 {surface:991,bottom:1207,shadow:'#111329'}
]
function bankArt(g){
 const {w}=g
 const {surface,bottom,shadow}=strata[L]
 const sheet=document.images.terrain
 const height=180,above=42
 const width=928
 box(0,30,w,340,0,shadow)
 // Anchor the texture to world coordinates, so adjacent banks join seamlessly.
 c.save()
 c.beginPath()
 c.roundRect(-2,-above,w+4,height+above,52)
 c.clip()
 const sy=surface-round(above*(bottom-surface)/height)
 for(let j=Math.floor((g.x-2)/width);j*width<g.x+w+2;j++){
  const flip=j%2!==0
  at(j*width-g.x+(flip?width:0),0,flip?-1:1,1)
  c.drawImage(sheet,32,sy,1190,bottom-sy,0,-above,width,height+above)
  end()
 }
 c.restore()
 box(-2,20,w+4,height,0,grad(20,height-26,shadow+'00',shadow+'45',shadow))
}

// Ledge crops include the vines or crystals below the collision surface.
const ledgeBounds=[
 [0,227,625,306],[630,227,624,306],
 [0,809,625,310],[630,809,624,310]
]
function ledgeArt(w){
 const img=document.images.ledges
 if(img.naturalWidth)c.drawImage(img,...ledgeBounds[L],-4,-17,w+8,L===2?64:84)
 else box(0,0,w,48,8,strata[L].shadow,'#ffda80',3)
}
function ground(g){
 if(g.ride)return ride(g)
 if(g.key)return lightBridge(g)
 const dy=g.crumble?g.crumble.sink:0
 at(g.x,g.y+dy)
 if(g.air){
  if(g.crumble&&g.crumble.gone)c.globalAlpha=.25
  ledgeArt(g.w)
  if(g.style==='cloud'){
   for(let i=0;i<3;i++)star(22+i*(g.w-44)/2,11,5+sin(t*4+i)*1.5,'#ffefa0')
  }
 }else if(document.images.terrain.complete&&document.images.terrain.naturalWidth){
  if(!g.image)g.image=sprite(g.w+16,426,()=>{
   at(8,46)
   bankArt(g)
   end()
  })
  c.drawImage(g.image,-8,-46)
 }else box(0,0,g.w,360,6,strata[L].shadow,'#ffda80',3)
 if(g.ice){
  box(0,-4,g.w,12,6,grad(-4,12,'#ffffff','#a6f5ff','#4fbdf5'),'#e0ffff',2)
  for(let i=20;i<g.w-20;i+=54){
   let sh=(t*42+i)%(g.w-24)
   star(12+sh,1,4.5,'#ffffff',4,null,t*2)
  }
 }
 if(g.crumble&&!g.crumble.gone){
  let shake=g.crumble.timer>0?sin(t*36)*2.5:0
  box(6+shake,4,g.w-12,8,4,'#7df8ff66')
  for(let i=24;i<g.w-16;i+=36)star(i+shake,8,5,'#fffab8',4)
 }
 end()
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
  ledgeArt(w)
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
 ['#7debd4','#147988','#052532'],['#8beefa','#473c81','#161126'],
 ['#d4fcff','#44b8e8','#2b4280'],['#bde8ff','#5262bd','#201940']][L]))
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
 prop('chest',-39,-62,78,64)
 for(let i=0;i<4;i++)star(sin(i*42)*29,-70+sin(t*4+i)*8,4+sin(t*4+i)*3)
}
function mushroomPadArt(o){
 let b=o.boing||0,sx=1+sin(b*Math.PI*3)*b*.32,sy=1-sin(b*Math.PI*3)*b*.26
 at(0,0,sx,sy)
 glow(0,-28,72,L===1?'#4dfaff66':'#ff8cb666')
 oval(0,1,34,6,'#1f142e38')
 prop('mushroom',-48,-58,96,60)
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
function vent(phase){
 const color=['#6ff5a8','#ff7031','#60d8ff','#ff66ad'][L]
 const active=phase>2.73,warn=phase>1.8
 if(warn){
  glow(0,-19,98,color+'bc')
  for(let j=0;j<6;j++)star(24*sin(9*j+t),-8-(t*84+j*51)%(active?137:50),5,'#fff4bf')
  if(active&&L===1){
   // Streams of molten rock twist together above the vent.
   glow(0,-62,114,'#ff5607ae')
   for(let j=0;j<3;j++){
    const bend=sin(t*12+j*2)*22
    c.beginPath()
    c.moveTo((j-1)*18,0)
    c.bezierCurveTo(bend*2,-48,-bend*1.6,-72,bend,-103+j*8)
    for(const [width,col] of [[26,'#ff4006aa'],[17,'#ff9400'],[8,'#fff23d'],[3,'#ffffcd']]){
     c.lineWidth=width;c.strokeStyle=col;c.stroke()
    }
   }
   for(let j=0;j<18;j++){
    const age=(t*2.7+j*.39)%1
    oval(32*sin(19*j+age),-age*134,1.5,4*(1-age),'#ffe737',null,0,cos(j)*.7)
   }
  }else if(active){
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
