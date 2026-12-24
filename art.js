const canvas=document.querySelector('canvas')
let c=canvas.getContext('2d',{alpha:false})
let W,H,t=0,L=0,cam=0
const tau=Math.PI*2, {sin,cos,abs,min,max,round}=Math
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
function label(txt,x,y,size,color='#553650',outline=null){
 c.font='900 '+size+'px "Trebuchet MS", Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
 if(outline){c.strokeStyle=outline;c.lineWidth=5;c.strokeText(txt,x,y)}
 c.fillStyle=color;c.fillText(txt,x,y)}
function sprite(w,h,paintSprite){
 const out=document.createElement('canvas'), main=c
 out.width=w;out.height=h
 c=out.getContext('2d');c.lineJoin=c.lineCap='round'
 try{paintSprite()}finally{c=main}
 return out
}
// Tight sprite bounds inside the transparent prop sheet.
const propBounds={
 sign:[106,54,465,528],chest:[662,95,540,458],
 mushroom:[23,728,580,440],gem:[675,692,531,495]
}
function prop(name,x,y,w,h){
 const img=document.images.props
 if(img.naturalWidth)c.drawImage(img,...propBounds[name],x,y,w,h)
}
function gem(x,y,s=1,big=false){
 at(x,y,s*(big?1.45:1))
 glow(0,0,big?48:31,'#70ffdc99')
 prop('gem',-18,-18,36,34)
 star(-8,-10,5+2*sin(t*4+x),'#ffffff')
 if(big)star(0,1,8,'#fffca0',4)
 end()
}
function heart(x,y,s=1,empty=false){
 at(x,y,s)
 path('M0 15C-31 -5 -11 -23 0 -11C11 -23 31 -5 0 15Z',empty?'#1a1729bd':grad(-17,32,'#ff9c94','#ff305c','#a9093f'),empty?'#daa38a':'#741839',2)
 if(!empty){
  oval(-7,-8,4.6,2.6,'#fff9f0cc',null,0,-.55)
  oval(7,-6,2,1.3,'#ffbfd088',null,0,.4)
 }
 end()
}
const ink='#3d2742'

// Painted frames have different silhouettes. Each pose has a foot pivot and
// a grip point in sheet coordinates so the same weapon fits every pose.
//                     crop x, y, w, h       feet x, y    grip x, y
const poses={
 idle:   [[68,4,286,417],      240,416, 320,225],
 blink:  [[464,4,281,417],     634,416, 714,225],
 cheer:  [[870,2,318,419],    1042,418,1161,103],
 stride: [[26,422,363,379],    230,792, 358,594],
 pass:   [[439,422,338,398],   627,814, 754,606],
 reach:  [[858,422,364,398],  1054,814,1191,602],
 jump:   [[24,810,353,371],    235,1171,353,917],
 fall:   [[429,821,359,422],   639,1236,764,987],
 cast:   [[845,825,381,423],  1040,1241,1200,994]
}
const strideCycle=[poses.stride,poses.pass,poses.reach,poses.pass]
function heroPose(p){
 if(win||p.cheer>0)return poses.cheer
 if(!p.floor)return p.u<-60?poses.jump:poses.fall
 if(p.swing>0&&(abs(p.v)<=5||p.swing>.13))return poses.cast
 if(abs(p.v)>5)return strideCycle[Math.floor(t*11)%4]
 return t%4>3.87?poses.blink:poses.idle
}

// Source rectangles for the other sheets. Destination coordinates are local
// to the actor, usually measured from the ground between its feet.
const frames={
 starWand:['gear',72,6,173,300],
 gemWand:['gear',392,6,156,300],
 sword:['gear',86,318,145,306],
 wing:['gear',363,315,231,309],
 dino:['companions',25,27,210,196],
 flapUp:['companions',269,23,211,194],
 flapDown:['companions',524,22,231,195],
 carrot:['companions',27,259,192,243],
 root:['companions',291,259,183,243],
 arm:['companions',179,379,37,36],
 snowman:['companions',531,274,214,228],
 scorpion:['critters',5,9,260,252],
 sad:['critters',267,31,234,228],
 beetle:['critters',503,41,264,206],
 shell:['critters',527,279,224,216],
 forest:['critters',8,266,233,229],
 frost:['critters',256,285,245,208],
 batUp:['sentries',1,27,310,202],
 batDown:['sentries',333,62,273,236],
 guard:['sentries',37,325,255,278],
 caster:['sentries',315,335,311,269],
 golem:['bosses',10,0,586,594],
 slam:['bosses',619,58,635,537],
 knight:['bosses',20,614,585,630],
 spectral:['bosses',540,601,714,610]
}
function figure(name,x,y,w,h){
 const [sheet,sx,sy,sw,sh]=frames[name]
 c.drawImage(document.images[sheet],sx,sy,sw,sh,x,y,w,h)
}

function wand(x,y,n,a){
 at(x,y,1,1,a)
 const tip=n===2?-54:-29
 glow(0,tip,39,['#ffeb5eac','#52ffcbcc','#8deaffbb'][n])
 if(n===2)figure('sword',-16,-57,32,72)
 else if(n===1)figure('gemWand',-16,-45,32,61)
 else figure('starWand',-17,-45,34,61)
 star(-3,tip,5+sin(t*5)*2,'#fffedb',4,null,t*.6)
 end()
}

function girl(p){
 const pose=heroPose(p)
 const [crop,fx,fy,hx,hy]=pose
 const s=.293
 const rim=['#ffef9a','#ff965c','#e4fbff','#a1dfff'][L]
 at(p.x,p.y,p.dir,1)
 glow(0,-54,78,rim+'44')
 if(abs(p.v)>30&&!p.wet){
  for(let i=0;i<11;i++){
   const age=(i/11+t*1.4)%1
   const x=-26-age*108,y=-32+sin(age*8+i*14)*11-age*p.u*.095
   const size=(1-age)*3.2
   glow(x,y,size*5,'#71caff99')
   star(x,y,size,'#dcffff')
  }
 }
 if(p.star>0){
  glow(0,-52,96,'#ffe78a66')
  for(let i=0;i<5;i++){
   let a=t*4+i*tau/5
   star(cos(a)*46,-52+sin(a)*34,6+sin(t*8+i)*2,['#ff86b8','#ffe76b','#6effda','#88d8ff','#d29eff'][i],4,null,a)
  }
 }
 if(p.flutter>0||p.star>0){
  at(-8,-49,-1,1,sin(t*28)*.29)
  c.globalAlpha*=p.flutter>0?min(1,p.flutter*5):.88
  figure('wing',-4,-59,65,84)
  end()
 }
 // Keep the hand over the grip, with the jewel clear of her face.
 const idle=pose===poses.idle||pose===poses.blink
 if(idle)c.scale(1,1+.012*sin(t*3))
 if(pose===poses.stride||pose===poses.reach)c.translate(0,-4)
 const angle=p.swing>0?1.42:.52+sin(t*4)*.06
 wand((hx-fx)*s,(hy-fy)*s,p.weapon,angle)
 c.drawImage(document.images.hero,...crop,(crop[0]-fx)*s,(crop[1]-fy)*s,crop[2]*s,crop[3]*s)
 end()
}

function buddy(x,y,carrot=false){
 at(x,y+sin(t*5)*1.5)
 if(carrot){
  if(missingArm){
   at(0,0,-1,1)
   figure('arm',16,-44,16,15)
   end()
  }
  figure(missingArm?'root':'carrot',-36,-89,70,91)
 }else if(dino.bounce>0||dino.target||dino.fetch||!p.floor||abs(p.v)>5){
  if(sin(t*19)>0)figure('flapUp',-47,-68,81,75)
  else figure('flapDown',-46,-68,89,75)
 }else{
  oval(0,0,26,4,'#0c101755')
  figure('dino',-45,-70,80,73)
 }
 end()
}

function frostAura(x,y){
 glow(x,y,45,'#70e1ff9f')
 for(let j=0;j<3;j++){
  const a=t*2+j*tau/3
  star(x+27*cos(a),y+22*sin(a),6,'#ecffff',6,'#60cdfc',a)
 }
}

function enemy(o){
 const hop=o.hop>0?abs(sin(o.hop*Math.PI))*42:0
 const facing=p.x>o.x?-1:1
 const walk=sin(t*(o.chill>0?4:11)+(o.start||0))
 at(o.x,o.y-hop,facing,1)
 oval(0,hop+1,26,5,'#0b102047')
 if(o.kind==='guard'){
  if(o.charge>0){
   glow(-32,-42,47,'#ff65b9cc')
   figure('caster',-45,-72,88,74)
   star(-35,-43,7+sin(t*18)*3,'#fffad9')
  }else figure('guard',-28,-76-abs(walk)*3,70,79)
  if(o.caster)star(0,-82,8+sin(t*7)*2,'#ffdf76')
 }else if(o.kind==='slime'){
  const squash=o.squash||0
  at(0,0,1+squash*.24,1-squash*.22)
  if(o.theme==='frost')figure('frost',-34,-55,68,58)
  else figure('forest',-32,-60,64,63)
  end()
 }else if(o.kind==='beetle'){
  if(o.charge>0||o.dash>0){
   const rolling=o.dash>0
   at(0,-23,1,1,rolling?t*11*(o.dir||1)*facing:sin(t*40)*.12)
   glow(0,0,rolling?44:53,'#bf67ffaa')
   figure('shell',-26,-25,52,50)
   end()
  }else figure('beetle',-39,-53-abs(walk)*2,72,56)
 }else if(o.good){
  figure('sad',-33,-60,66,64)
  heart(0,-70+sin(t*4)*3,.72)
 }else{
  at(0,-abs(walk)*2,1,1,walk*.045)
  figure('scorpion',-38,-69,76,73)
  end()
 }
 if(o.chill>0)frostAura(0,-30)
 end()
}

function wingedFoe(o){
 const swoop=o.swoop>0
 at(0,-31)
 if(swoop)glow(0,0,54,'#ec64a88f')
 // The bat's eyes stay at the same height through both wing positions.
 if(sin(t*(swoop?26:18))>0)figure('batUp',-57,-40,114,74)
 else figure('batDown',-50,-28,100,86)
 if(o.chill>0)frostAura(0,0)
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
function bossHealth(o,total,y,colors){
 box(-60,y,120,14,7,'#151326','#ffe8a4ab',1.2)
 box(-57,y+3,114*max(0,o.hp)/total,8,4,grad(y+3,8,...colors))
}
function golemArt(o){
 const age=o.when===undefined?0:t-o.when
 const charge=max(0,age-1.45)
 const slam=age>2.42||t-o.lastSlam<.24
 glow(0,-85,130,'#60f1ff3d')
 oval(0,2,68,10,'#17112c66')
 if(slam){
  figure('slam',-94,-157,201,161)
  glow(-54,-24,67,'#71faff99')
 }else{
  const lift=sin(t*3.2)*3+charge*6
  figure('golem',-90,-189-lift,188,193+lift)
  glow(-9,-113-lift,33+charge*20,'#65fffba6')
 }
 if(charge>0){
  glow(-54,-28,83*charge,'#63fff5cc')
  star(-54,-28,22*charge,'#ffffff',6,null,t*7)
 }
 bossHealth(o,7,-216,['#b5fff9','#36decb'])
}

function moonKnight(o){
 const phase2=o.hp<=7
 const charge=o.when===undefined?0:max(0,t-o.when-(phase2?1.3:1.6))
 const hover=phase2?-21-sin(t*4)*13:0
 oval(0,3,62,10,'#1b0e3055')
 at(0,hover)
 if(phase2){
  glow(0,-95,155,'#ff90e048')
  for(let i=0;i<4;i++){
   let a=t*2.4+i*tau/4
   star(cos(a)*82,-95+sin(a)*54,10,'#fff095',4,null,a)
  }
 }
 // The capes interlock on the sheet. Clip along the gap between them.
 c.save()
 if(phase2){
  c.clip(new Path2D('M-110 -200H111V5H-68L-104 -91Z'))
  figure('spectral',-105,-179,212,182)
 }else{
  c.clip(new Path2D('M-90 -210H68V-92L95 -30V12H-90Z'))
  const lift=sin(t*3)*3
  figure('knight',-82,-193-lift,178,201+lift)
 }
 c.restore()
 if(charge>0){
  // Lead the eye from the raised hand to the next bolt's launch point.
  const k=min(1,charge/.95)
  const handY=phase2?-122:-61
  const launchY=phase2&&o.shotCount%2===1?-64:-42
  const y=handY+(launchY-hover-handY)*k*k
  const x=phase2?-82+24*k:-58
  glow(x,y,82*charge,'#ff5252ee')
  star(x,y,24*charge,'#ffec75',8,null,t*5)
 }
 bossHealth(o,14,-222,phase2?['#ffea85','#ff8b3d']:['#ffa8c4','#f24b82'])
 end()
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
 figure('arm',-8,-7,16,15);end()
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
 at(x+25*i,y-64,.61)
 wingedFoe({});end()}
 break
 case 'shout':
 for(let i=0;i<12;i++){
 let k=min(1,max(0,s*1.6-.6-i*.12))
 if(k)oval(230*(1-k)+i*17-85,-427*(1-k)-12-13*(i%3),26,26,rgrad(230*(1-k)+i*17-91,-427*(1-k)-18-13*(i%3),2,28,'#ffffff','#dcf4ff','#9bc9e6'),'#92bfe0',2)}
 y=-abs(sin(min(s,2)*7))*26;angle=min(1,s)*1.1;break
 case 'snowman':
 figure('snowman',-3,-178,167,182)
 x=139;y=-127;angle=-Math.PI/2
 break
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
 prop('mushroom',-37,-46,74,47)
 end()
 y-=38
 break
 case 'magic':
 angle=sin(s*7)*.14
 at(26,-38,.64)
 wand(0,0,0,.3+sin(s*11)*.5)
 end()
 at(44+sin(s*2)*18,-86-min(40,s*25)+sin(s*4)*8,1,1,sin(s*3)*.18)
 glow(0,0,38,'#ffec8466')
 box(-14,-10,28,20,[4,4,12,12],grad(-10,20,'#ffffff','#f2e0d5'),'#9c577d',2.2)
 oval(16,-1,6,7,null,'#9c577d',2.2)
 star(0,-22,6,'#ffe866')
 end()
 break
 }
 at(x,y,1,1,angle)
 if(a==='snowman'&&s>0)figure('root',-14,-49,28,50)
 else buddy(0,0,true)
 end()
}
