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
// The same gust travels across the canopy, plants and grass. Coordinates
// are in the layer's own space so moving the camera doesn't restart motion.
function breeze(x){
 return .62*sin(t*1.85-x*.009)+.28*sin(t*3.1-x*.016)+.22*cos(t*.77+x*.004)
}
function band(speed,spacing,origin,margin,draw){
 const left=cam*speed-origin
 for(let i=Math.ceil((left-margin)/spacing);i*spacing-left<W+margin;i++)
  draw(i*spacing-left,i)
}

function waterfall(x,y,w,h){
 at(x,y,w,h)
 for(let i=0;i<18;i++){
  const u=(t*(.86+.15*(i%4))+.381*i)%1
  const side=(i*.618)%1-.5
  const bend=u*(1.9-u)*.47
  oval(side-bend,u,.014+.013*(i%3),.045+.058*u,'#e1fffeb0',null,0,.4*(1-u))
 }
 for(let i=0;i<6;i++){
  const u=(t*.62+i/6)%1
  oval(.67*sin(i*7)-.45,1-u*.13,.26+u*.36,.08+u*.09,'#dbffff26')
 }
 end()
}

// Keep moving highlights registered to features in the painted panorama.
// Measurements are in a 740 by 302 reference frame for each tile.
function distantLight(name,x,y,w,h){
 at(x,y,w/740,h/302)
 const flicker=.5+.3*sin(t*3)+.2*sin(t*6.7)
 if(name==='forest'){
  waterfall(622,146,34,76)
  glow(540+12*sin(t*.4),64,155,'#fff89442')
 }else if(name==='glade'){
  glow(296,76,108+flicker*19,'#acfbe960')
 }else if(L===1){
  for(let i=0;i<6;i++){
   const k=sin(i*37+t*2.35)
   glow(143+i*78,218+4*k,76+18*k,'#ff630844')
   oval(159+i*76+19*k,220+i*6,33+12*k,1.3,'#ffca6966')
  }
 }else if(L===2){
  waterfall(549,135,18,42)
  waterfall(515,186,25,46)
  // Two slowly traveling curtains of northern lights.
  for(let j=0;j<2;j++){
   c.beginPath()
   for(let u=0;u<=1.01;u+=.02){
    const v=54+18*sin(7*u+t*.63+j)+11*sin(12*u-t*.46)+j*9
    c.lineTo(115+u*350,v)
   }
   c.lineTo(486,-10);c.lineTo(130,-10);c.closePath()
   paint(grad(0,83,'#91fbff00',j?'#4cffbb30':'#76cdff40','#8effd900'))
  }
 }else{
  glow(493,91,81+9*sin(t*1.3),'#89caff67')
  for(const [a,b] of [[101,55],[150,35],[350,93],[368,48],[399,76],[697,54]])
   glow(a,b,24+6*sin(t*3+a)+5*flicker,'#ffb74fa0')
 }
 end()
}

const middleCrops=[[8,0,618,622],[630,0,624,616],[10,630,608,624],[628,640,626,608]]
function middleDistance(offset){
 const img=document.images.midground
 if(!img.naturalWidth)return
 if(!scenery.middle){
  scenery.middle=sprite(578,578,()=>{
   c.drawImage(img,...middleCrops[L],0,0,578,578)
   c.globalCompositeOperation='source-atop'
   box(0,0,578,578,0,['#084d4699','#4d163957','#233d7d61','#100f4170'][L])
   if(L!==3){
    c.globalCompositeOperation='destination-in'
    box(0,0,578,578,0,grad(386,190,'#fff','#ffffffbb','#fff0'))
   }
  })
 }
 at(0,-offset*.54)
 c.globalAlpha=.88
 band(.42,[1710,1170,870,1160][L],[-156,64,76,113][L],365,(x,i)=>{
  const h=[526,573,455,356][L]+sin(i*7)*53
  const top=L===3?-113:605-h
  at(x,top,i%2?-1:1,1)
  if(L===3)c.transform(1,0,breeze(i*1160)*.036,1,0,0)
  c.drawImage(scenery.middle,-h*.54,0,h*1.08,h)
  if(L===1)glow(84,h*.68,126+20*sin(t*3+i),'#ff432655')
  end()
 })
 end()
}

const skyLight=['#ffef9a','#ff853f','#8de9ff','#a2c6ff']
function shafts(offset){
 // Feather in both directions once. The rays sweep at different angles
 // while the near mist moves in front of the middle-distance silhouettes.
 const rgb=skyLight[L]
 if(!scenery.ray)scenery.ray=sprite(96,384,()=>{
  box(0,0,96,384,0,hgrad(0,96,rgb+'00',rgb+'32',rgb+'c0',rgb+'76',rgb+'00'))
  c.globalCompositeOperation='destination-in'
  box(0,0,96,384,0,grad(0,384,'#fff','#ffffffbe','#ffffff00'))
 })
 at(0,-offset*.7)
 band(.29,955,825,620,(x,i)=>{
  for(let j=0;j<4;j++){
   const a=t*.55+i*4+j*.7
   const width=[188,47,94,23][j]
   at(x+j*66+sin(a)*14,-110)
   c.transform(1,0,-.61+.077*sin(a*.74),1,0,0)
   c.globalAlpha=(L===2?.12:.31)+.115*cos(a)
   c.drawImage(scenery.ray,-width*.5,0,width,746)
   end()
  }
 })
 end()
 band(.54,610,204,455,(x,i)=>{
  at(x+59*sin(t*.28+i),447+25*sin(i*12+t*.51)-offset*.29,1,.21)
  glow(0,0,382,['#afffd82e','#ff875b37','#dceaff4c','#b9ceff37'][L])
  end()
 })
}

// Feather the left edge over the preceding panorama. Keep only the current
// world's one or two tiles, regardless of the length of the route.
let scenery
function panorama(offset){
 const w=1680,h=690,overlap=190,span=w-overlap
 const scroll=cam*.19+overlap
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
  distantLight(name,i*span-scroll,y,w,h+extra)
 }
}

const plantCrops=[
 [18,20,222,208],[253,16,254,214],[576,0,114,252],
 [25,271,173,214],[236,289,269,190],[518,260,239,231]
]
function plant(id,x,y,h,sway,flip=1){
 const img=document.images.plants
 if(!img.naturalWidth)return
 const crop=plantCrops[id],w=h*crop[2]/crop[3]
 at(x,y,flip,1,sway)
 c.drawImage(img,...crop,-w/2,id===2?0:-h,w,h)
 end()
}

function canopy(offset){
 const img=document.images.canopy
 if(!img.naturalWidth)return
 band(.65,1350,-30,610,(x,i)=>{
  const phase=i*1350
  at(x,-offset-39+min(25,offset*.12),1,1,.014*breeze(phase))
  c.drawImage(img,-3,0,580,267)
  at(0,0,-1,1)
  c.drawImage(img,-4,-1,415,218)
  end()
  for(const [u,v,h] of [[-272,68,124],[103,81,192],[332,62,116],[379,56,86]])
   plant(2,u,v,h,.16*breeze(phase+u),u<0?-1:1)
  end()
 })
}

// Each clump is fixed to a bank. Nearby stems bend away as a runner passes.
function undergrowth(g){
 const spacing=L===0?119:225
 const count=Math.floor(g.w/spacing)
 for(let i=0;i<count;i++){
  const seed=g.x+131*i
  const x=(i+.5+.18*sin(seed*7))*g.w/count
  const worldX=g.x+x
  if(worldX<cam-90||worldX>cam+W+90)continue
  const wind=breeze(worldX)
  const brush=ease(1-abs(p.x-worldX)/68)*ease(1-abs(p.y-g.y)/52)*p.motion.run*p.dir
  const angle=(L===2?.07:.18)*wind+.48*brush
  const size=36+12*sin(seed*1.7)
  const kind=L===0?(i%3===0?1:0):L+2
  if(L===1)glow(x,-size*.57,size*(1.3+.21*sin(seed+t*2.7)),'#38dff576')
  plant(kind,x,3,size,angle,i%2?1:-1)
  if(L!==0)continue
  // Curved grass blades share a root, with a slight delay at the tips.
  for(let j=0;j<7;j++){
   const lean=angle*13+2.7*(j-3)
   const tip=9+9*sin(seed+j)**2
   const root=x+24+2*j
   c.beginPath()
   c.moveTo(root-2,2)
   c.quadraticCurveTo(root-1,-tip*.6,root+lean,-tip)
   c.quadraticCurveTo(root+2,-tip*.52,root+2,2)
   paint(j%2?'#c6da52':'#76aa3a')
  }
 }
}
function groundLight(g){
 const pulse=sin((g.x+g.w/2)*.018+t*2)
 // A moving pool of light follows the wand, with smaller highlights
 // passing over the surface as the weather or nearby flames change.
 for(let u=46;u<g.w;u+=182){
  const wx=g.x+u
  if(wx<cam-144||wx>cam+W+144)continue
  const k=sin(wx*.03+t*(L===1?3.7:.86))
  at(u+24*k,4,1,.21)
  glow(0,0,89+20*k+12*pulse,skyLight[L]+(L===1?'6b':'48'))
  end()
 }
 if(p.x>g.x-64&&p.x<g.x+g.w+64&&abs(p.y-g.y)<130){
  at(max(0,min(g.w,p.x+p.dir*26)),0,1,.48)
  c.globalAlpha*=1-ease(abs(p.y-g.y)/130)
  glow(0,0,88+4*sin(t*4)+48*max(0,p.swing/.24),['#ffed844a','#4fffc765','#7fe5ff5a'][p.weapon])
  end()
 }
}

function edgePlants(){
 const img=document.images.plants
 if(!img.naturalWidth)return
 // Dark, fast-moving shapes frame the lower corners without covering feet.
 if(!scenery.near){
  const crop=plantCrops[L?L+2:1]
  scenery.near=sprite(248,192,()=>{
   c.drawImage(img,...crop,0,0,248,192)
   c.globalCompositeOperation='source-atop'
   box(0,0,248,192,0,['#042726bb','#1e102794','#0a244ba6','#130f37bc'][L])
  })
 }
 band(1.23,1050,76,280,(x,i)=>{
  for(let j=0;j<3;j++){
   const h=164-j*28+14*sin(i*7+j)
   at(x+j*83-74,H+74,1-2*(j%2),1,breeze(i*1050+j*90)*.12)
   c.drawImage(scenery.near,-h*.67,-h,h*1.34,h)
   end()
  }
 })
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
 if(!L)for(let i=0;i<13;i++){
  const age=(i*.382+t*.091)%1
  const x=(i*521+90*sin(age*8+i)+age*220+2*(W+64)-cam*.82%(W+64))%(W+64)-32
  const y=age*692-68-offset*.5+18*sin(i+t*2)
  at(x,y,.23,.26,age*10+i)
  c.scale(.2+.8*abs(sin(t*2+i)),1)
  leaves(0,18,1,0,'#729f31','#c5dc58')
  end()
 }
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
 middleDistance(offset)
 // Keep the play area in half shadow below the bright distant light.
 const haze=['#0038328c','#55081865','#20296355','#17133c66'][L]
 const fade=502+(H-720)*.58
 box(-12,140-offset,W+24,fade+50,0,grad(140-offset,fade,'#00142400',haze,shade))
 shafts(offset)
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
  band(.52,1020,360,138,(x,i)=>{
   at(x,-offset-10,1,1,.085*sin(t*1.62+i))
   for(let i=0;i<11;i++)oval(0,i*13,4,8,null,'#291528',3)
   lantern(0,159,.94)
   glow(0,159,114+21*sin(t*6+i)+8*sin(t*15),'#ff993369')
   end()
  })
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
   at(x,H+56,1,-1,.026*breeze(x+cam*1.14))
   c.drawImage(document.images.canopy,-3,0,446,184)
   c.scale(-1,1)
   c.drawImage(document.images.canopy,-3,18,324,128)
   end()
  }
 }
 edgePlants()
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
  if(!L){
   plant(2,g.w*.25,16,52,.24*breeze(g.x))
   plant(2,g.w*.8,12,39,.2*breeze(g.x+g.w),-1)
  }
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
  undergrowth(g)
 }else box(0,0,g.w,360,6,strata[L].shadow,'#ffda80',3)
 if(g.ice){
  box(0,-4,g.w,12,6,grad(-4,12,'#ffffff','#a6f5ff','#4fbdf5'),'#e0ffff',2)
  for(let i=20;i<g.w-20;i+=54){
   let sh=(t*42+i)%(g.w-24)
   star(12+sh,1,4.5,'#ffffff',4,null,t*2)
  }
 }
 if(!g.crumble?.gone)groundLight(g)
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
// Take one reduced reflection from this frame for all visible ponds. Read
// only the strip above the waterline, before drawing any water or UI.
function reflectScene(){
 const width=Math.ceil(W*.5)
 if(!scenery.reflection||scenery.reflection.width!==width)
  scenery.reflection=sprite(width,132,()=>{})
 const img=scenery.reflection
 const ctx=img.getContext('2d')
 const m=c.getTransform()
 ctx.clearRect(0,0,width,132)
 ctx.drawImage(canvas,m.a*round(cam)+m.e,m.d*304+m.f,m.a*W,m.d*264,0,0,width,132)
 return img
}
function wave(x){
 return 2.8*sin(x*.047-t*3.1)+1.55*sin(x*.091-t*4.4)+.94*cos(x*.136+t*2.7)
}
function pond(x,b,reflection){
 const w=b-x
 const left=max(0,cam-x-6),right=min(w,cam+W-x+6)
 at(x,568)
 c.save()
 c.beginPath()
 c.moveTo(left,H)
 for(let u=left;u<right;u+=5)c.lineTo(u,wave(x+u))
 c.lineTo(right,wave(x+right));c.lineTo(right,H);c.closePath()
 c.clip()
 box(left,-6,right-left,H+6,0,grad(0,169,...[
  ['#60decc','#117c87','#052532'],['#74d7fd','#3e3477','#161126'],
  ['#b2f3ff','#319cd6','#1f3470'],['#89caff','#525dc0','#19133d']][L]))
 // Reverse scanlines with two intersecting waves. Deeper reflections
 // spread and dissolve, leaving the fish readable below the surface.
 const {d,f}=c.getTransform()
 const step=max(1,round(d*(smooth?3:6)))
 // Align adjacent translucent bands to physical pixels to avoid seams.
 for(let row=round(f);row<f+132*d;row+=step){
  const y=(row-f)/d,strip=step/d
  const shift=(1.1+y*.061)*(sin(y*.42+t*3)+.63*sin(y*.22-t*4.2))
  c.globalAlpha=.51*(1-ease(y/132))
  const u=round(cam)-x+shift
  const ratio=reflection.width/W
  c.drawImage(reflection,(left-u)*ratio,132-y-strip,(right-left)*ratio,strip,left,y,right-left,strip)
 }
 c.globalAlpha=1
 for(const side of [-1,1]){
  at(side<0?w:0,0,side,1)
  box(0,0,42,174,0,hgrad(0,42,'#0e203c88','#0e203c00'))
  end()
 }
 for(let i=0;i<5;i++){
  const u=(i*.382+t*.066)%1
  const cx=w*u
  at(cx,32+18*sin(i),1,.38)
  c.globalAlpha=sin(u*Math.PI)
  glow(0,0,67,skyLight[L]+'59')
  end()
 }
 for(let i=0;i<w/13;i++){
  const k=(i*.618+t*(.16+.026*(i%4)))%1
  const u=k*(w+58)-29
  const depth=6+((i*37)%109)
  const v=depth+wave(u+x+depth)
  const r=5+12*(.5+.5*sin(i+t*2.1))
  oval(u,v,r,depth<28?1.7:1.1,depth<28?'#e1fffeb5':'#b0efff67',null,0,.065*cos(u*.08+t))
 }
 // A continuous crest broken up by faster foam and intermittent glints.
 for(let u=left;u<right;u+=5){
  const a=wave(x+u),d=wave(x+u+5)
  oval(u+2.5,(a+d)*.5+2,5,2.1+.94*sin((x+u)*.051-t*3.1),'#d0fffec9',null,0,(d-a)/5)
 }
 for(let i=0;i<w/37;i++){
  const u=(i*.382*w+47*t)%w
  const alpha=.5+.5*cos(t*3+i*8)
  const v=wave(x+u)
  oval(u,v+2,9*alpha,1.8,'#fff')
  if(alpha>.91)star(u,v+5,4*alpha,'#fffde6')
 }
 if(p.wet&&p.x>x-15&&p.x<b+15){
  for(let i=0;i<3;i++){
   const k=(t*1.35+i/3)%1
   c.globalAlpha=1-k
   oval(p.x-x-p.v*k*.5,6+9*k,18+46*k,3+5*k,null,'#ecffff',2)
  }
  c.globalAlpha=1
 }
 if(p.splash&&t-p.splash.time<.95){
  const age=t-p.splash.time
  c.globalAlpha=(1-age)**2
  oval(p.splash.x-x,6+age*12,18+age*113,4+12*age,null,'#fff',3)
  c.globalAlpha=1
 }
 // Detailed swimming koi fish with translucent fins & shadows
 for(let j=0;j<2;j++){
  let a=t*.98+j*2+x
  at(w*.5+(w*.5-29)*sin(a),36+j*33+sin(a*4)*6,cos(a)>0?1:-1,1)
  oval(0,6,15,6,'#0e244233')
  at(-8,0,1,.8+.22*sin(t*9+j),.24*sin(t*8+j))
  path('M0 0L-17 -10Q-11 0 -17 10Z',grad(-10,20,'#ffcf6b','#ff8b47'))
  end()
  oval(0,0,15.5,9,grad(-9,18,'#ffb870','#f5764c','#c94b3a'))
  oval(3,3,9,4,'#ffe8a6')
  oval(8,-2,2.2,2.2,ink);oval(8.6,-2.6,.7,.7,'white')
  oval(20,-10-(t*15+j*7)%27,3,3,null,'#d9ffff',1)
  end()
 }
 c.restore()
 // Detailed water lilies with shaded pads & layered lotus petals
 if(!L||L===3)for(let a of [28,w-32]){
  if(a>w-15||a<15)continue
  at(a,wave(x+a),1,1,.085*sin(t*3+a))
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
