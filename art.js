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

// Animation runs on simulation time. Drawing a second frame (e.g. on resize)
// must not advance a stride, retrigger a landing or change collision state.
function ease(x){
 x=min(1,max(0,x))
 return x*x*(3-2*x)
}
function mix(a,b,k){return a+(b-a)*k}
function newMotion(){
 return {stride:0,run:0,air:0,rise:0,land:0,impact:0,grounded:true,vy:0,flight:0,cheer:0}
}
function advanceMotion(p,dt,dx){
 const m=p.motion
 if(!m.grounded&&p.floor){
  m.impact=p.wet?0:min(1,max(0,m.vy)/590)
  m.land=0
 }
 m.land+=dt
 m.grounded=p.floor
 m.vy=p.u
 const speed=win?0:p.deck?.ride?abs(p.v):min(abs(p.v),abs(dx)/dt)
 const running=p.floor&&!p.wet&&speed>5
 if(running)m.stride=(m.stride+speed*dt/80)%1
 m.run=mix(m.run,running?min(1,speed/120):0,1-Math.exp(-dt*20))
 m.air=mix(m.air,p.floor?0:1,1-Math.exp(-dt*27))
 m.rise=mix(m.rise,min(1,max(-1,-p.u/530)),1-Math.exp(-dt*18))
 m.cheer=mix(m.cheer,win||p.cheer>0?1:0,1-Math.exp(-dt*17))
 const returning=abs(dino.x-(p.x-86))>10||abs(dino.y-p.y)>8
 const flying=dino.target||dino.fetch||dino.bounce>0||!p.floor||speed>5||returning
 m.flight=mix(m.flight,flying?1:0,1-Math.exp(-dt*14))
}

// Neck pivots on the original sheet keep the face steady across expressions.
const faces={
 idle:[109,4,243,182,242,166,'M109 4H352V158L266 161V174L208 163L174 185H109Z'],
 blink:[500,4,244,182,636,166,'M500 4H744V158L659 161V174L601 163L566 185H500Z'],
 smile:[89,423,265,172,242,583,'M89 423H354V577L277 582L260 592L223 575L135 580L89 556Z'],
 cheer:[910,2,232,174,1047,165,'M910 2H1142V112L1108 130L1086 152L1074 173L1041 161L993 168L950 176H910Z'],
 focus:[920,827,258,185,1048,1001,'M920 827H1178V962L1124 995L1083 996L1068 1008L1028 993L992 1005L920 981Z'],
 leap:[77,812,260,175,241,970,'M77 812H337V909L292 946L270 975L224 961L151 987H77Z']
}
function face(frame,angle){
 const [x,y,w,h,neckX,neckY,mask]=frame
 at(0,-29,.294,.294,angle)
 c.translate(-neckX,-neckY)
 c.clip(new Path2D(mask))
 c.drawImage(document.images.hero,x,y,w,h,x,y,w,h)
 end()
}

// The foot travels back at ground speed for 32 of each 80 world units.
// Then the heel lifts behind the knee and the leg swings forward to land.
function footTarget(m,side,brace){
 const u=(m.stride+(side<0?.5:0))%1
 const swing=max(0,(u-.4)/.6)
 const x=16-80*u+80*ease(swing)-10*sin(tau*swing)*sin(Math.PI*swing)
 const lift=sin(Math.PI*swing)**2
 const spread=side*(7+brace*8)
 const runX=mix(spread,x,m.run)
 const runY=-6-lift*(16+7*sin(tau*swing))*m.run
 const back=side<0
 const tuck=1-abs(m.rise)
 return [
  mix(runX,back?-31+4*m.rise:18+7*m.rise,m.air),
  mix(runY,back?-18-4*tuck:-12-6*tuck-6*m.rise,m.air)
 ]
}

function heroLeg(side,m,hipY,brace){
 const [ankleX,ankleY]=footTarget(m,side,brace)
 const hipX=side*5
 const dx=ankleX-hipX,dy=ankleY-hipY
 // Two equal links, knee always bends towards the direction of travel.
 const distance=Math.hypot(dx,dy)
 const length=mix(min(19,distance/2),20,max(m.run,m.air,brace))
 const bend=Math.acos(min(1,distance/(2*length)))
 const axis=Math.atan2(-dx,dy)
 at(hipX,hipY,1,1,axis-bend)
 figure('thigh',-6,-3,12,25)
 at(0,length,1,1,2*bend)
 figure('stocking',-6,-3,12,20)
 at(-1,length,1,1,-(axis+bend)*.82*ease((ankleY+17)/11))
 figure('boot',-5,-7,15,14)
 end()
 end()
 end()
}

function heroArm(x,upper,lower,weapon,angle,sweep){
 at(x,-21,1,1,upper)
 figure('sleeve',-9,-6,18,24)
 at(0,14,1,1,lower-upper)
 if(weapon!==null){
  at(0,13,1,1,-lower)
  if(sweep>0){
   const radius=weapon===2?54:31
   const color=['#ffdc63','#4affcf','#8feaff'][weapon]
   c.save()
   c.globalAlpha*=sweep
   c.rotate(angle)
   c.scale(radius,radius)
   path('M-1 -.18Q-.91 -1.02 0 -1.12L0 -.87Q-.77 -.88 -1 -.18Z',color+'90')
   path('M-.96 -.35Q-.74 -.97 0 -1.03L0 -.96Q-.69 -.94 -.96 -.35Z','#fffce2')
   c.restore()
  }
  wand(0,0,weapon,angle)
  end()
 }
 figure('fist',-5,-3,10,20)
 end()
 end()
}

function heroBody(p){
 const m=p.motion
 const phase=m.stride*tau
 const stride=cos(phase+.3)*m.run
 const land=m.impact*sin(min(1,m.land/.18)*Math.PI)
 const jump=m.air
 const attack=max(0,.24-p.swing)
 const extend=ease(attack/.075)*(1-ease((attack-.115)/.17))
 const recover=sin(Math.PI*ease((attack-.13)/.18))
 const wind=sin(Math.PI*ease(attack/.065))
 const recoil=extend*.16-recover*.075-wind*.12
 const bob=sin(t*3)*.8+m.run*3.2*cos(phase*2+.6)
 const hip=-44-bob+8*land-2*jump+2*extend
 const lean=.17*m.run+.13*land-.08*jump*m.rise+recoil
 const cape=-.71+.75*m.run+.62*jump-.32*m.rise+.075*sin(t*7)+recoil
 const armLift=jump*(.2+.65*m.rise)
 const swing=.52+.09*sin(t*4)+.14*stride
 const angle=mix(swing,1.58-.18*m.run,extend)-wind*.45-recover*.18

 // Cape, legs and torso have independent pivots so casting never stops a step.
 at(-6+sin(lean)*24,hip-24,1,1,cape)
 figure('cape',-60,-7,63,45)
 end()
 heroLeg(1,m,hip,extend)
 heroLeg(-1,m,hip,extend)
 at(0,hip,1,1,lean)
 if(p.flutter>0||p.star>0){
  const flap=sin(t*28)
  at(-9,-12,-1,1,flap*.48)
  c.globalAlpha*=p.flutter>0?min(1,p.flutter*5):.88
  figure('wing',-4,-59,65,84)
  end()
 }
 const raise=m.cheer*(1-extend)
 const aim=mix(-.27+stride*.42-armLift,-1.47,extend)-.32*wind
 const forearm=mix(-1.86+stride*.25-armLift,-1.32,extend)-.45*wind
 heroArm(10,mix(aim,-2.16,raise),mix(forearm,-2.48,raise),p.weapon,angle,
  ease(attack/.064)*(1-ease((attack-.07)/.105)))
 figure('dress',-29,-34,57,58)
 heroArm(-9,.17+.92*stride+.85*jump-.55*extend,-.27+1.08*stride+.94*jump-1.42*extend,null)
 const expression=p.swing>0?faces.focus:m.cheer>.4?faces.cheer:jump>.55&&m.rise>.3?faces.leap:
  m.run>.55?faces.smile:t%4>3.87?faces.blink:faces.idle
 face(expression,-lean*.56+.04*stride+.10*land-.05*m.rise)
 end()
}

// Source rectangles for the other sheets. Destination coordinates are local
// to the actor, usually measured from the ground between its feet.
const frames={
 dress:['rig',31,32,211,211],
 cape:['rig',248,42,263,190],
 sleeve:['rig',588,49,111,157],
 fist:['rig',98,305,65,149],
 stocking:['rig',332,282,105,119],
 boot:['rig',332,399,105,88],
 thigh:['rig',604,288,83,180],
 starWand:['gear',72,6,173,300],
 gemWand:['gear',392,6,156,300],
 sword:['gear',86,318,145,306],
 wing:['gear',363,315,231,309],
 dino:['companions',25,27,210,196],
 flying:['wings',516,18,239,207],
 dinoWing:['wings',15,286,215,176],
 carrot:['companions',27,259,192,243],
 root:['companions',291,259,183,243],
 arm:['companions',179,379,37,36],
 snowman:['companions',531,274,214,228],
 claws:['wings',257,286,253,180],
 tail:['wings',547,280,199,196],
 sad:['critters',267,31,234,228],
 beetle:['critters',503,41,264,206],
 shell:['critters',527,279,224,216],
 forest:['critters',8,266,233,229],
 frost:['critters',256,285,245,208],
 bat:['wings',40,18,184,228],
 batWing:['wings',265,24,231,197],
 guard:['sentries',37,325,255,231],
 leftBoot:['sentries',62,554,60,46],
 rightBoot:['sentries',127,554,68,46],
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

function heroShadow(p){
 if(p.wet)return
 let height=p.floor?0:250
 if(!p.floor)for(const g of lands){
  if(p.x<g.x||p.x>g.x+g.w||g.crumble?.gone||(g.key&&!g.key.gone))continue
  const gap=g.y+(g.crumble?.sink||0)-p.y
  if(gap>=0)height=min(height,gap)
 }
 if(height>=250)return
 const k=1-height/250
 c.save()
 c.globalAlpha*=k
 oval(p.x,p.y+height+1,16+16*k,3+3*k,'#0c101763')
 c.restore()
}

function girl(p){
 const rim=['#ffef9a','#ff965c','#e4fbff','#a1dfff'][L]
 at(p.x,p.y,p.dir,1)
 glow(0,-54,78,rim+'44')
 const landing=p.motion.land/.22
 if(landing<1&&p.motion.impact>.45){
  c.save()
  c.globalAlpha*=p.motion.impact*(1-landing)
  for(let i=0;i<6;i++){
   const x=(i%2?1:-1)*(10+(20+5*i)*landing)
   star(x,-3-(8+i)*sin(landing*Math.PI),4,'#fff2bc',4,null,landing*3)
  }
  c.restore()
 }
 if(abs(p.v)>30&&!p.wet&&!win){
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
 heroBody(p)
 end()
}

function buddy(x,y,carrot=false){
 at(x,y)
 if(carrot){
  c.rotate(sin(t*4)*.045)
  if(missingArm){
   at(0,0,-1,1)
   figure('arm',16,-44,16,15)
   end()
  }
  figure(missingArm?'root':'carrot',-36,-89,70,91+sin(t*5)*1.5)
 }else{
  const k=p.motion.flight
  const beat=t*19
  if(k<.28)oval(0,0,26,4,'#0c101755')
  at(0,-k*(10+sin(beat-.8)*3),1,1,k*(.065*cos(beat)-.14*sin(dino.bounce*10)))
  if(k<.28){
   figure('dino',-45,-70,80,73+sin(t*5)*1.5)
  }else{
   const flap=sin(beat)*.92*k
   at(-7,-41,.8,.78,flap+.24)
   figure('dinoWing',-42,-17,45,36)
   end()
   figure('flying',-48,-69,86,74)
   at(-7,-38,1,.76+.24*cos(beat),flap)
   figure('dinoWing',-42,-17,45,36)
   end()
  }
  end()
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

function guardArt(o,walk,hop){
 const charge=o.charge>0?ease(1-o.charge/.62):0
 const release=ease(((o.castCool||0)-2.74)/.26)
 const crouch=o.jumper?ease(1-(o.hopCool??1)/.2):0
 const bend=.13*crouch+.1*charge-.07*hop
 const lunge=sin(Math.PI*release)
 at(-7*lunge,0,1+bend*.55,1-bend,.09*charge-.15*lunge)
 if(o.charge>0||release>.3){
  const reach=charge+release
  at(0,0,1,1,-.12*reach)
  figure('caster',-45,-72,88,74)
  glow(-35,-43,26+28*reach,'#ff65b9cc')
  star(-35,-43,4+reach*(6+sin(t*18)*2),'#fffad9')
  end()
 }else{
  for(const side of [-1,1]){
   const step=side*walk
   at(-4+side*10+step*6,-10-5*max(0,step)-hop*(5+side*3),1,1,step*.29)
   figure(side<0?'leftBoot':'rightBoot',-9,-4,19,15)
   end()
  }
  at(0,-10,1,1,.038*walk)
  figure('guard',-28,-66-2*walk*walk,70,67+2*walk*walk)
  end()
 }
 end()
 if(o.caster)star(0,-82+10*bend,8+sin(t*7)*2,'#ffdf76')
}

function beetleArt(o,walk,facing){
 const charge=o.charge>0?1-o.charge/.55:0
 const rolling=o.dash>0
 const settle=ease(((o.cool||0)-2.39)/.21)
 const fold=rolling?1:max(settle,ease(charge*2.7))
 const dir=(o.dir||1)*facing
 const spin=rolling?(1-o.dash/.68)*tau*1.5:0
 if(rolling){
  at(0,-24,-dir,1)
  for(let i=0;i<3;i++){
   const x=22+8*sin(t*34+i)
   oval(x,10*i-8,20,1.3,'#d7c3ffbc')
  }
  end()
 }
 at(charge*5,0,1+.12*fold*(1-fold),1-.26*sin(Math.PI*fold))
 if(fold<.68){
  figure('beetle',-39,-53-2*walk*walk,72,56)
 }else{
  at(0,-23,1,1,spin*dir+charge*sin(t*40)*.14)
  glow(0,0,42+charge*16,'#bf67ffaa')
  figure('shell',-26,-25,52,50)
  end()
 }
 end()
}

function hitRecoil(o){
 return o.flash>0?sin(Math.PI*ease(o.flash/.18)):0
}
function enemy(o){
 const hop=o.hop>0?sin(o.hop*Math.PI):0
 const facing=p.x>o.x?-1:1
 const walk=sin((t-(o.slowTime||0))*11+(o.start||0))
 const height=42*hop+(o.oy===undefined?0:o.oy-o.y)
 const recoil=hitRecoil(o)
 at(o.x,o.y-hop*42,facing,1)
 oval(0,height+1,26-height*.14,5-height*.03,'#0b102047')
 at(5*recoil,0,1,1-.08*recoil,.12*recoil)
 if(o.kind==='guard'){
  guardArt(o,walk,hop)
 }else if(o.kind==='slime'){
  const age=o.hopT||0
  const press=.78*ease((age-1.12)/.23)
  const spring=o.vy<0?.78-1.7*ease(age/.085):0
  const squash=press+spring*max(0,-(o.vy||0)/360)+sin(Math.PI*ease((t-(o.landed??-1))/.21))
  at(0,0,1+squash*.24,1-squash*.22,.08*walk)
  if(o.theme==='frost')figure('frost',-34,-55,68,58)
  else figure('forest',-32,-60,64,63)
  end()
 }else if(o.kind==='beetle'){
  beetleArt(o,walk,facing)
 }else if(o.good){
  figure('sad',-33,-60,66,64+2*walk)
  heart(0,-70+sin(t*4)*3,.72)
 }else{
  const near=ease((220-abs(o.x-p.x))/150)
  const flick=max(0,sin(t*6))**5
  at(0,-2*walk*walk,1,1,walk*.05)
  at(15,-28,1,1,-.26+.18*walk+near*(.42-.96*flick))
  figure('tail',-31,-40,46,46)
  end()
  figure('claws',-37,-43,68,47)
  end()
 }
 end()
 if(o.chill>0)frostAura(0,-30)
 end()
}

function wingedFoe(o){
 const dive=o.swoop>0?1-o.swoop/1.15:0
 const beat=(t-(o.slowTime||0))*18+(o.start||0)+tau*ease(dive)
 const bank=-.26*sin(dive*tau)+.04*sin(beat)
 at(0,-31-2*sin(beat-.6),1,1,bank)
 if(dive)glow(0,0,54,'#ec64a88f')
 for(const side of [-1,1]){
  const angle=.13+.87*sin(beat+side*bank)
  at(side*11,-2,side,.86+.18*cos(beat),side*angle)
  figure('batWing',-4,-16,48,40)
  end()
 }
 figure('bat',-18,-24,36,47)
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
 const charge=ease((age-1.45)/1.1)
 const impact=o.lastSlam===undefined?1:t-o.lastSlam
 const strike=ease((age-2.37)/.18)+1-ease((impact-.15)/.33)
 const pull=charge*(1-strike)
 const thump=1-ease(impact/.2)
 glow(0,-85,130,'#60f1ff3d')
 oval(0,2,68,10,'#17112c66')
 at(-6*strike,0,1+.06*thump,1-.08*thump,.085*pull+.05*hitRecoil(o))
 if(strike>.5){
  const lift=32*(1-strike)
  figure('slam',-94,-157-lift,201,161+lift)
  glow(-54,-24,67*strike,'#71faff99')
 }else{
  const lift=sin(t*3.2)*3+pull*12-strike*32
  figure('golem',-90,-189-lift,188,193+lift)
  glow(-9,-113-lift,33+charge*20,'#65fffba6')
 }
 end()
 if(impact<.3){
  c.save()
  c.globalAlpha*=1-impact/.3
  oval(-54,-4,30+impact*320,4+impact*42,null,'#cfffff',4)
  c.restore()
 }
 if(charge>0){
  glow(-54,-28-35*pull,83*charge,'#63fff5cc')
  star(-54,-28-35*pull,22*charge,'#ffffff',6,null,t*7)
 }
 bossHealth(o,7,-216,['#b5fff9','#36decb'])
}

function moonKnight(o){
 const phase2=o.hp<=7
 const age=o.when===undefined?0:t-o.when
 const charge=ease((age-(phase2?1.3:1.6))/.95)
 const kick=o.shotCount?sin(Math.PI*ease(age/.34)):0
 const pull=sin(charge*Math.PI)
 const hover=phase2?-21-sin(t*4)*13:0
 oval(0,3,62,10,'#1b0e3055')
 at(8*kick,hover,1,1,.08*pull+.11*kick+.065*hitRecoil(o))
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
  const k=charge
  const handY=phase2?-122:-61
  const launchY=phase2&&o.shotCount%2===1?-64:-42
  const y=handY+(launchY-hover-handY)*k*k
  const x=phase2?-82+24*k:-58
  glow(x,y,82*charge,'#ff5252ee')
  star(x,y,24*charge,'#ffec75',8,null,t*5)
 }
 end()
 bossHealth(o,14,-233,phase2?['#ffea85','#ff8b3d']:['#ffa8c4','#f24b82'])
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
