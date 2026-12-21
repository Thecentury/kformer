const names=['Зачарованный лес','Тайное подземелье','Снежные вершины','Дворец полумесяца']
const menu=document.querySelector('#menu'),go=document.querySelector('#go')
let p,orbs,lands,items,shots,dust,water,finish,win,notice,ttl,score=0,unlocked=0,paused=false,sound=true,voiceTime=0,ac,touch=matchMedia('(pointer:coarse)').matches
try{unlocked=Math.min(3,Number(localStorage.getItem('kira.unlocked'))||0)}catch{}
const rateButton=document.querySelector('#rate')
let smooth=false
try{smooth=localStorage.getItem('kira.smooth')==='yes'}catch{}
function showRate(){
 rateButton.textContent=smooth?'Плавно · 60 кадров/с':'Экономно · 30 кадров/с'
}
showRate()
rateButton.onclick=()=>{
 smooth=!smooth
 try{localStorage.setItem('kira.smooth',smooth?'yes':'no')}catch{}
 showRate();resize()
}
const keys=new Set(), fingers=new Map()
function resize(){
 let ratio=innerWidth/innerHeight
 H=max(720,min(960,1000/ratio),635/ratio);W=H*ratio
 let d=min(devicePixelRatio*innerHeight/H,smooth?1.35:1,Math.sqrt((smooth?1500000:1100000)/(W*H)))
 canvas.width=round(W*d);canvas.height=round(H*d)
 c.setTransform(d,0,0,d,0,0);c.lineJoin=c.lineCap='round';if(paused&&p)draw()
}
resize();addEventListener('resize',resize)
function audio(){if(!ac&&window.AudioContext)ac=new AudioContext();if(ac?.state==='suspended')ac.resume()}
function chime(notes,v=.09,len=.18){
 if(!ac||!sound)return
 notes.forEach((f,i)=>{let o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+i*len*.66
 o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.001,a);g.gain.linearRampToValueAtTime(v,a+.014);g.gain.exponentialRampToValueAtTime(.001,a+len)
 o.connect(g).connect(ac.destination);o.start(a);o.stop(a+len+.01)})
}
function tell(msg,d=3){notice=msg;ttl=d}
function burst(x,y,n=14,colors=['#fff978','#ff87ab','#fff','#62ffec']){
 for(let i=0;i<n;i++)dust.push({x,y,v:(Math.random()-.5)*310,u:-Math.random()*290-35,r:4+Math.random()*8,f:colors[i%colors.length],life:.55+Math.random()*.55})}
const jokes={
 swim:'Я умею плавать! Ой, я суп!',
 balloon:'Я же просила один шарик!',
 arm:'Ой! Моя рука ушла гулять!',
 bats:'Мышки, вы куда меня несёте?!',
 shout:'Ау-у-у! Ой, лавина!',
 snowman:'Кажется, я теперь нос!',
 rug:'Ковёр, где у тебя тормоза?',
 crown:'Я королева пюре!'
}
let dino,missingArm=false,orchardX,orchardTime
function speak(text,pitch=1.28){
 if(!sound||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return
 const synth=window.speechSynthesis
 const voices=synth.getVoices(),ru=voices.find(v=>/^ru\b/i.test(v.lang))
 if(voices.length&&!ru)return
 const line=new SpeechSynthesisUtterance(text)
 if(ru)line.voice=ru
 line.lang='ru-RU';line.pitch=pitch
 synth.cancel();synth.speak(line)
}
function hostile(o){return !o.gone&&!o.good&&(o.kind==='guard'||o.kind==='scorpion')}
function updateDino(dt){
 const d=dino
 d.cool-=dt
 if(d.target&&!hostile(d.target))d.target=null
 if(!d.target&&d.cool<=0){
 const foe=items.find(o=>hostile(o)&&o.x>p.x+95&&o.x<p.x+475)
 if(foe&&!foe.solo&&!items.some(o=>o.kind==='door'&&!o.gone&&o.x>p.x&&o.x<foe.x))d.target=foe
 }
 const prey=d.target
 const dx=(prey?prey.x:p.x-86)-d.x,dy=(prey?prey.y:p.y)-d.y
 const distance=Math.hypot(dx,dy)
 const step=min(1,(prey?526:320)*dt/max(1,distance))
 d.x+=dx*step;d.y+=dy*step
 if(prey&&distance<44){
 hit(prey,2);d.cool=12;d.target=null;d.bounce=.55
 burst(d.x,d.y-30,10,['#63ffd3','#fff89a']);chime([294,440,588])
 }
 d.bounce=max(0,d.bounce-dt)
 if(!prey&&distance>670){d.x=p.x-86;d.y=p.y}
}
function startJoke(o){
 o.when=t
 if(o.act==='arm')missingArm=true
 tell(jokes[o.act],3.2);speak(jokes[o.act],1.53);voiceTime=t+3.3
 burst(o.x,o.y-70);chime([494,370,659],.065,.13)
}

function stage(l){
 scenery=null;orchardTime=null;missingArm=l>1;voiceTime=0
 dino={x:160,y:540,cool:0,bounce:0,target:null}

 L=l;unlocked=max(unlocked,l);try{localStorage.setItem('kira.unlocked',unlocked)}catch{}
 cam=win=ttl=0;orbs=[];lands=[];items=[];shots=[];dust=[];water=[]
 p={x:246,y:540,v:0,u:0,dir:1,floor:true,coyote:.12,inv:0,hp:3,swing:0,cd:0,weapon:0,save:246,wet:false,shield:false,deck:null}
 buildLevel(l)
 moveDecks()
}
function moveDecks(){
 for(const g of lands)if(g.ride){
  const {start,top,travel,rise}=g.ride
  let k=(1-cos(t*1.17))/2
  let x=start+travel*k,y=top-4*rise*k*(1-k)
  if(p.deck===g){p.x+=x-g.x;p.y+=y-g.y}
  g.lastY=g.y;g.x=x;g.y=y
 }
}
function ventPhase(o){return (t+o.phase)%3.6}
// Preserve item and platform order within a save version.
const saveKey='kira.progress.v2'
let nextSave=0, lastSnapshot=''
function saveProgress(){
 nextSave=t+2
 const {x,y,u,dir,hp,weapon,save}=p
 const gone=[],health=[],events=[]
 items.forEach((o,i)=>{
  if(o.gone)gone.push(i)
  else if(o.hp!==undefined)health.push([i,o.hp])
  if(o.when!==undefined)events.push([i,o.when])
 })
 const snapshot={level:L,score,x,y,u,dir,hp,weapon,save,gone,health,events,
  shield:p.shield,deck:lands.indexOf(p.deck),cooldown:max(0,dino.cool),victory:win>0}
 const key=JSON.stringify(snapshot)
 if(key===lastSnapshot)return
 try{
  localStorage.setItem(saveKey,JSON.stringify({...snapshot,time:t}))
  lastSnapshot=key
 }catch{} // Storage may be disabled or full. Gameplay still works.
}
function restoreProgress(){
 let s
 try{s=JSON.parse(localStorage.getItem(saveKey))}catch{return false}
 const within=(v,lo,hi)=>Number.isFinite(v)&&v>=lo&&v<=hi
 if(!s||!Number.isInteger(s.level)||!names[s.level]||
    !Number.isSafeInteger(s.score)||s.score<0||![1,2,3].includes(s.hp)||
    ![0,1,2].includes(s.weapon)||![-1,1].includes(s.dir)||
    !within(s.time,0,1e10)||!within(s.cooldown,0,12)||
    !within(s.y,0,592)||!within(s.u,-851,1300)||
    ![s.gone,s.health,s.events].every(Array.isArray))return false
 stage(s.level)
 const validIndex=i=>Number.isInteger(i)&&i>=0&&i<items.length
 if(!within(s.x,30,finish+2)||!within(s.save,246,finish)||
    s.victory!==(s.x>=finish)||!s.gone.every(validIndex)||
    !s.health.every(a=>Array.isArray(a)&&validIndex(a[0])&&
      Number.isInteger(a[1])&&within(a[1],1,items[a[0]].hp))||
    !s.events.every(a=>Array.isArray(a)&&validIndex(a[0])&&
      ['friend','avalanche','guardian','apple'].includes(items[a[0]].kind)&&within(a[1],0,s.time)))return false
 if(s.deck!==-1&&!lands[s.deck]?.ride)return false
 t=s.time
 moveDecks()
 score=s.score
 for(const i of s.gone)items[i].gone=true
 for(const [i,hp] of s.health)items[i].hp=hp
 for(const [i,when] of s.events){
  items[i].when=when
  if(items[i].kind==='avalanche')items[i].x=items[i].start+226*(t-when)
  if(items[i].kind==='apple')orchardTime=when
  if(items[i].act==='arm')missingArm=true
 }
 const {x,y,u,dir,hp,weapon,save}=s
 Object.assign(p,{x,y,u,dir,hp,weapon,save,shield:!!s.shield,deck:lands[s.deck]||null,wet:y===592,floor:u===0,coyote:0,inv:2})
 Object.assign(dino,{x:x-86,y,cool:s.cooldown})
 cam=max(0,x-min(W*.31,490))
 if(s.victory)win=.1
 nextSave=t+2
 return true
}
function pause(value,done=false){
 paused=value;menu.hidden=!value;keys.clear();fingers.clear();p.buffer=p.castBuffer=0
 saveProgress()
 if(!value)return
 window.speechSynthesis?.cancel()
 document.querySelector('#tip').textContent=done?'Победа! Друзья спасены!  ♦ '+score:'Пауза  ·  '+names[L]
 let levels=document.querySelector('#levels');levels.replaceChildren()
 names.forEach((name,i)=>{let b=document.createElement('button');b.textContent=(i+1)+' · '+name;b.disabled=i>unlocked
 b.onclick=()=>{score=0;stage(i);pause(false)};levels.append(b)})
 go.textContent=done?'Играть сначала':'Продолжить'
 go.onclick=()=>{if(done){score=0;stage(0)}pause(false)}
}
function mute(){sound=!sound;if(!sound)window.speechSynthesis?.cancel();chime([660,880])}
const bindings={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',KeyW:'jump',Space:'jump',ShiftLeft:'hit',ShiftRight:'hit',KeyF:'hit',KeyS:'hit',ArrowDown:'hit'}
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return
 audio()
 if(e.code==='Escape'&&!e.repeat){if(paused)go.click();else pause(true)}
 if(e.code==='KeyM'&&!e.repeat)mute()
 if(bindings[e.code]&&!paused){e.preventDefault();keys.add(e.code);if(!e.repeat)bufferAction(bindings[e.code])}
})
addEventListener('keyup',e=>keys.delete(e.code))
function suspend(){
 if(!paused)pause(true)
}
addEventListener('blur',suspend)
addEventListener('pagehide',suspend)
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()})
function controls(){return [[76,H-80,'left'],[203,H-80,'right'],[W-207,H-80,'hit'],[W-78,H-80,'jump']]}
// Preserve taps that begin and end between two animation frames.
function bufferAction(action){
 if(action==='jump')p.buffer=.15
 if(action==='hit')p.castBuffer=.15
}
function pointer(e){
 let x=e.clientX*W/innerWidth,y=e.clientY*H/innerHeight
 if(e.type==='pointerdown'){
 audio();if(e.pointerType==='touch')touch=true
 if(y<90&&x>W-86){pause(true);return}
 if(y<90&&x>W-165){mute();return}
 canvas.setPointerCapture(e.pointerId)}
 if(touch){
  const action=controls().find(([a,b])=>Math.hypot(a-x,b-y)<69)?.[2]
  if(fingers.get(e.pointerId)!==action)bufferAction(action)
  fingers.set(e.pointerId,action)
 }
}
canvas.onpointerdown=pointer;canvas.onpointermove=e=>{if(fingers.has(e.pointerId))pointer(e)}
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>fingers.delete(e.pointerId)
function damage(){
 if(p.inv>0)return
 if(p.shield){p.shield=false;p.inv=2;burst(p.x,p.y-48,20,['#74ffff','#fff']);chime([980,790,440]);return}
 p.deck=null;p.hp--;p.inv=2.2;p.u=-335;p.floor=false;chime([260,170]);burst(p.x,p.y-40,9,['#ffa4bd','#fff'])
 if(!p.hp){p.x=p.save;p.y=315;p.u=0;p.hp=3;cam=max(0,p.x-W*.32);tell('Попробуем ещё раз!')}
}
function hit(o,power=p.weapon===2?2:1){
 o.hp-=power
 if(o.hp<=0){
  o.gone=true
  if(o.kind==='guardian'){orbs=[];tell('Путь во дворец открыт!');burst(o.x,o.y-100,48)}
  burst(o.x,o.y-45,24);chime([492,659,784])
 }
 else {o.flash=.18;burst(o.x,o.y-46,7);chime([340])}}
function avalanche(o){
 if(o.when===undefined){
  if(p.x<o.start+248)return
  o.when=t
  tell('Лавина! Скорее наверх!',2)
  chime([294,220,165])
 }
 o.x=o.start+226*(t-o.when)
 if(abs(p.x-o.x)<77&&p.y>o.y-101)damage()
 if(o.x>o.start+906){
  o.gone=true
  burst(o.x,o.y-36,36,['#ffffff','#affaff','#b4c8ff'])
 }
}
function guardian(o,prevX){
 if(o.x-p.x>570)return
 if(o.when===undefined){
  o.when=t
  tell(touch?'Страж! Нажми на звезду!':'Страж! Зажми ↓ и прыгай!',2.5)
 }
 if(t-o.when>=2.6){
  o.when=t
  orbs.push({x:o.x-58,y:o.y-42})
  chime([392,294],.06)
 }
 // A solid guardian requires magic, like the barricades. Jump over its blasts.
 if(o.x-p.x<75)p.x=min(prevX,o.x-75)
}
function update(dt){
 t+=dt;ttl-=dt
 for(let a of dust){a.x+=a.v*dt;a.y+=a.u*dt;a.u+=560*dt;a.life-=dt}
 dust=dust.filter(a=>a.life>0)
 if(win){win-=dt;if(Math.random()<.14)burst(cam+Math.random()*W,180+Math.random()*240,9)
 if(win<=0){if(L===3){win=1;pause(true,true)}else {stage(L+1);saveProgress()}}return}
 const prevX=p.x
 moveDecks()
 let held=new Set([...Array.from(keys,k=>bindings[k]),...fingers.values()])
 p.v=(held.has('right')-held.has('left'))*153
 if(p.v)p.dir=Math.sign(p.v)
 p.inv-=dt;p.swing-=dt;p.cd-=dt;p.buffer=(p.buffer||0)-dt
 if(p.floor)p.coyote=.13;else p.coyote-=dt
 if((held.has('jump')||p.buffer>0)&&p.coyote>0){
 p.u=-667;p.coyote=p.buffer=0;p.floor=false;chime([392,585],.045,.14)}
 p.castBuffer=(p.castBuffer||0)-dt
 if((held.has('hit')||p.castBuffer>0)&&p.cd<=0){
 p.castBuffer=0
 p.swing=.24;p.cd=.39
 shots.push({x:p.x+p.dir*26,y:p.y-43,v:p.dir*543,life:.74+p.weapon*.22})
 chime([780,990],.046,.13)
 if(t>voiceTime&&items.some(o=>!o.gone&&!o.good&&['scorpion','guard','door','snow'].includes(o.kind)&&abs(o.x-p.x)<405)){voiceTime=t+2.6;tell('Получай!',.83)
 speak('Получай!')}}
 let prev=p.y
 p.x=max(30,p.x+p.v*dt);p.u+=1310*dt;p.y+=p.u*dt;p.floor=false;p.deck=null
 for(let g of lands)if((!g.key||g.key.gone)&&p.x>g.x-10&&p.x<g.x+g.w+10&&prev<=max(g.y,g.lastY??g.y)&&p.y>=g.y){
 p.floor=true;p.u=0;p.y=g.y;if(g.ride)p.deck=g
 if(!g.air&&p.x>g.x+36&&p.x<g.x+100&&p.x>p.save)p.save=g.x+55}
 // Block the bank only when approaching from below. Floating ledges are one-way.
 for(let g of lands)if(!g.air&&p.y>g.y+1){
 if(prevX<=g.x-10&&p.x>g.x-10)p.x=g.x-10
 if(prevX>=g.x+g.w+10&&p.x<g.x+g.w+10)p.x=g.x+g.w+10
 }
 let wet=p.y>=592
 if(p.x===prevX&&p.v&&ttl<0&&p.floor&&!wet&&p.x>40)tell(touch?'Прыгни! ↑':'Прыгни! Пробел',1)
 if(wet&&ttl<0)tell(touch?'Нажми ↑, чтобы выпрыгнуть':'Пробел — выпрыгнуть',1.3)
 if(wet){p.y=592;p.floor=true;p.u=0}
 if(wet!==p.wet){burst(p.x,581,21,['#e7ffff','#88faff','#fff']);chime([365,656,880],.06,.08);p.wet=wet}
 updateDino(dt)
 for(let a of shots){a.x+=a.v*dt;a.life-=dt}
 for(let a of orbs){
  a.x-=221*dt
  if(abs(a.x-p.x)<40&&abs(a.y-p.y+45)<58){damage();a.hit=true}
 }
 orbs=orbs.filter(a=>!a.hit&&a.x>p.x-650)
 for(let o of items){
 if(o.gone||abs(o.x-p.x)>1200)continue
 let dx=abs(o.x-p.x),dy=p.y-o.y,foe=o.kind==='guard'||o.kind==='scorpion'&&!o.good
 if(o.kind==='avalanche'){avalanche(o);continue}
 if(o.kind==='guardian')guardian(o,prevX)
 if(o.kind==='vent'&&ventPhase(o)>2.73&&dx<36&&dy>-92&&dy<30)damage()
 if(o.kind==='switch'){
  if(dx<233&&p.x<=o.x&&(ttl<0||notice==='Смотри, лес расцветает!'))tell(touch?'Зажги звезду магией!':'Зажги звезду! Зажми ↓',1.5)
  for(let a of shots)if(a.life>0&&abs(a.x-o.x)<35&&abs(a.y-o.y)<47){
   a.life=0;o.gone=true
   for(let g of lands)if(g.key===o)burst(g.x+g.w/2,g.y,9)
   chime([392,523,659,784,1046]);tell('Звёздный мост!',1.7)
   break
  }
  continue
 }
 if(o.kind==='bat'){
  o.x=o.start+sin(t*2+o.start)*63
  o.y=o.base-65+sin(t*2.7+o.start)*63
  dx=abs(o.x-p.x);dy=p.y-o.y;foe=true
 }
 if(o.kind==='friend'&&o.when===undefined&&dx<255)startJoke(o)
 if(o.kind==='spring'&&dx<36&&dy===0&&p.floor){p.u=-851;p.floor=false;p.coyote=0;burst(o.x,o.y);chime([392,523,784,1046])}
 if(o.kind==='snow'){
 o.x=o.start+sin(t*1.9)*204
 if(dx<38&&dy>-18&&dy<100)damage()
 }
 if(foe&&o.kind!=='bat')o.x=o.start+sin(t*1.65+o.start)*75
 if(foe||o.kind==='door'||o.kind==='guardian'){
 o.flash=(o.flash||0)-dt
 for(let a of shots)if(a.life>0&&abs(a.x-o.x)<40&&a.y<o.y+15&&a.y>o.y-(foe?80:201)){a.life=0;hit(o);if(o.gone)break}
 if(o.gone)continue
 if(foe&&dx<43&&dy>-44&&dy<85)damage()
 if(o.kind==='door'&&dx<=45){p.x=o.x+(prevX<o.x?-45:45);if(ttl<0)tell(touch?'Нажми на звезду!':'Колдуй! Зажми ↓',1)}
 }
 if(o.kind==='spikes'&&dx<46&&dy>-27&&dy<54)damage()
 if(dx>48)continue
 if(o.kind!=='weapon'&&(dy< -20||dy>112))continue
 if(o.kind==='chest'){score+=10;p.shield=true;tell('Волшебный щит и 10 изумрудов!');chime([523,784,1046,1318,1568]);burst(o.x,o.y-54,20)}
 else if(o.good||o.kind==='potion'){p.hp=min(3,p.hp+1);tell(o.good?'Спасибо, Белоснежка!':'Зелье здоровья!');chime([523,660,784,1046])}
 else if(o.kind==='gem'){score++
 if(score%20===0&&p.hp<3){p.hp++;tell('20 изумрудов! +1 сердечко')}
 chime([790+score%4*99,1320],.06,.12)}
 else if(o.kind==='weapon'){p.weapon=o.id;tell(o.id===1?'Изумрудный жезл!':'Ледяной меч!');chime([523,784,1046,1318])}
 else if(o.kind==='apple'&&L===0){
  orchardTime=o.when=t
  tell('Смотри, лес расцветает!')
  chime([392,494,587,784,988,1175])
 }else if(o.kind==='apple'){tell('Яблоко королевы? Нет, спасибо!');chime([330,392])}

 else continue
 o.gone=true;burst(o.x,o.y,10)}
 shots=shots.filter(a=>a.life>0)
 cam+=(max(0,p.x-min(W*.31,490))-cam)*(1-Math.exp(-dt*6))
 if(p.x>=finish){win=4;saveProgress();chime([523,659,784,1046,784,1046,1318,1568],.15,.36);burst(p.x,340,65)}
}
if(!restoreProgress()){
 // The old checkpoints refer to different terrain. Resume at the same world's entrance.
 let level=0
 try{
  const old=JSON.parse(localStorage.getItem('kira.progress.v1'))
  if(Number.isInteger(old?.level)&&names[old.level])level=old.level
 }catch{}
 stage(level)
}
function object(o){
 let {kind:k,x,y}=o
 if(k==='scorpion'||k==='guard'){enemy(o);return}
 at(x,y)
 if(['gem','potion','weapon','apple'].includes(k)){
 c.translate(0,sin(t*3+x)*5);star(14,-16,5+sin(t*5+x)*3,'#fff')
 if(k==='gem')gem(0,0,1.08)
 if(k==='potion'){box(-6,-19,12,16,2,'#ffb961',ink);oval(0,0,16,16,'#fc79b4','#fff',3);heart(0,0,.59)}
 if(k==='apple'){oval(0,0,16,16,'#f94768',ink);oval(7,-17,9,4,'#86d847',ink,2,-.55)}
 if(k==='weapon'){star(0,0,48,'#fff99a88',9,null,t);wand(-6,21,o.id,.3)}
 }
 if(k==='friend')carrotScene(o)
 if(k==='bat')wingedFoe()
 if(k==='avalanche'&&o.when!==undefined)snowBoulder()
 if(k==='guardian')moonKnight(o)
 if(k==='chest')treasure()
 if(k==='switch')beacon()
 if(k==='vent')vent(ventPhase(o))
 if(k==='spring'){
 box(-14,-14,28,14,4,'#fff5cd',ink)
 oval(0,-16,34,13,'#fa6385',ink,3);path('M-10 -13L0 -22L10 -13',null,'white',5)}
 if(k==='snow'){c.rotate(t*3);oval(0,0,23,23,'#f7ffff','#5893c5',3);star(0,0,18,'#92d9f9',6)}
 
 if(k==='sign'){
 box(-9,-85,18,85,4,'#a4674e','#744254',3)
 path('M-51 -91H26L54 -64L26 -38H-51Z','#ffc579','#724054',4)
 path('M-47 -50L32 -55L23 -41H-47Z','#e4945b')
 path('M-24 -65H22M7 -78L22 -65L7 -52',null,'#934b46',9)
 oval(-40,-80,3,3,'#7c4852');oval(-40,-49,3,3,'#7c4852')}
 if(k==='spikes')for(let i=-1;i<=1;i++){at(i*28,0);path('M-14 0L0 -37L14 0Z','#ef93ad',ink,3);end()}
 if(k==='gate'||k==='door'){
 let gate=k==='gate'
 box(-64,-203,128,220,[64,64,5,5],gate?'#ffcd76':'#976277',ink,4)
 box(-48,-184,96,194,[48,48,3,3],gate?grad(-167,172,'#ce85ff','#fff8b6'):'#663a58',ink,3)
 if(gate){star(0,-120,38,'#fffba6',5,'#ffbc59');for(let i=0;i<8;i++)star(sin(i*47)*30,-(t*54+i*27)%146,6,'white')}
 else for(let j=0;j<o.hp;j++)box(-59,-60-j*44,118,32,5,'#c27a56',ink,3)
 }
 end()}
function panel(x,y,w,h){
 box(x,y+5,w,h,h/2,'#672e5952')
 box(x,y,w,h,h/2,grad(y,h,'#fffef2','#fff0cd'),'#fffdf3',4)
 box(x+3,y+3,w-6,h-6,h/2-3,null,'#f1bc72',1.8)}
function hud(){
 panel(24,22,157,54);for(let i=0;i<3;i++)heart(61+i*41,50,1.06,i>=p.hp)
 panel(197,22,108,54);gem(226,50,.99);label(score,267,51,25)
 const row=W<960?73:0
 at(0,row)
 panel(W/2-163,22,326,54);star(W/2-137,49,12,'#ffc752',5,'#e58e47');star(W/2+137,49,12,'#ffc752',5,'#e58e47')
 label((L+1)+' · '+names[L],W/2,50,21);end()
 for(let i=0;i<2;i++){
 at(W-53-i*71,49);panel(-27,-27,54,54)
 if(!i){for(let x of [-10,3])box(x,-11,7,23,3,ink)}
 else {path('M-14 -5H-8L1 -13V13L-8 5H-14Z',ink);path(sound?'M6 -6Q12 0 6 6M11 -11Q21 0 11 11':'M6 -5L15 5M6 5L15 -5',null,ink,3)}
 end()}
 if(touch){
 for(let [x,y,b] of controls()){
 at(x,y);c.globalAlpha=.83;panel(-53,-53,106,106)
 if(b==='hit')star(0,0,35,'#ffc94e',5,'#c67841')
 else {c.rotate(b==='jump'?-Math.PI/2:b==='left'?Math.PI:0);path('M-21 0H22M4 -18L22 0L4 18',null,ink,12)}end()}
 }else{
 at(W/2,H-46,min(1,W/681))
 box(-321,-28,642,56,28,'#33243fba')
 function key(x,w,s){box(x,-16,w,34,8,'#ccb4b8');box(x,-18,w,33,8,'#fff5df');label(s,x+w/2,0,18)}
 key(-298,36,'←');key(-255,36,'→');label('Идти',-181,0,18,'#fff4dc')
 key(-113,94,'Пробел');label('Прыжок',32,0,18,'#fff4dc')
 key(117,72,'↓');label('Магия',243,0,18,'#fff4dc');end()}
 if(p.x>450){
 let d=min(1,(p.x-450)/(finish-450))
 box(W/2-118,85+row,236,8,4,'#57476688')
 box(W/2-118,85+row,236*d,8,4,'#ffec80');star(W/2-118+236*d,89+row,10,'#ffde5c',5,'#c67948')}
 if((ttl>0||win)&&(p.y>300||H>1100)){let msg=win?'Ура! '+(L===3?'Победа!':'Уровень пройден!'):notice,w=min(W-35,msg.length*15+56)
 panel(W/2-w/2,110+row,w,56);label(msg,W/2,139+row,23)}
}
function draw(){
 let offset=max((H-720)*.58,(W<960?295:218)-p.y)
 at(0,offset);sky(offset)
 at(-round(cam),0)
 for(let g of lands){
 if(g.key&&!g.key.gone)continue
 if(g.x<cam+W+50&&g.x+g.w>cam-50)ground(g)
 else if(g.image&&(g.x>cam+W+500||g.x+g.w<cam-500))g.image=null
 }
 for(let o of items)if(!o.gone&&o.x>cam-320&&o.x<cam+W+220){c.globalAlpha=o.flash>0?.55:1;object(o);c.globalAlpha=1}
 oval(p.x,p.y,31,6,'#41273d38')
 if(p.shield)bubble(p.x,p.y-56)
 if(p.inv<=0||sin(t*30)>-.3)girl(p)
 let hop=dino.target?abs(sin(t*10))*21:sin(dino.bounce/.55*Math.PI)*84+(p.v&&p.floor?abs(sin(t*8))*9:0)
 at(dino.x,dino.y-hop,dino.bounce>0?-1:1,1)
 if(dino.target)for(let i=1;i<=3;i++)star(-33-12*i,-14+sin(t*12+i)*6,10-i*2,'#fff99b')
 buddy(0,0);end()
 for(let a of orbs){
  glow(a.x,a.y,55,'#ff4979bb')
  star(a.x,a.y,24,'#ed4e67',8,ink,t*3);star(a.x,a.y,15,'#ffef63',5,null,-t*3)
 }
 for(let a of shots){star(a.x,a.y,22,['#fff475','#36ffca','#a8f3ff'][p.weapon],5,'white',t*7);star(a.x-24*Math.sign(a.v),a.y,9)}
 for(let [x,b] of water)if(b>cam&&x<cam+W){
 pond(x,b)
 }
 for(let a of dust)star(a.x,a.y,a.r*min(1,a.life*3),a.f,4,null,a.life*4)
 end();end();hud()
}
let last=0,lastPaint=-Infinity
function frame(ms){
 let dt=min(.08,(ms-last)/1000);last=ms
 if(!paused){
 while(dt>0&&!paused){let s=min(dt,1/90);update(s);dt-=s}
 if(t>=nextSave)saveProgress()
 const active=p.v||p.deck||orbs.length||!p.floor||p.swing>0||dino.target||win||dust.length||shots.length||abs(cam-max(0,p.x-min(W*.31,490)))>1
 if(ms-lastPaint>=1000/(active?(smooth?60:30):15)-1){draw();lastPaint=ms}
 }
 requestAnimationFrame(frame)}
requestAnimationFrame(frame)
