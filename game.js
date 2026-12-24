const names=['Зачарованный лес','Тайное подземелье','Снежные вершины','Дворец полумесяца']
const intros=[
 'Добро пожаловать в Зачарованный лес!',
 'Вперёд, в Тайное подземелье кристаллов!',
 'Какая красота! Снежные вершины и северное сияние!',
 'Вот и Дворец полумесяца! Спасём друзей!'
]
const byId=id=>{const el=document.querySelector(id);return el&&el!==canvas?el:null}
const menu=byId('#menu'),go=byId('#go'),rotateBox=byId('#rotate')
const rateButton=byId('#rate'),musicButton=byId('#musicBtn'),fsButton=byId('#fsBtn')
const fsRot=byId('#fsRot'),stayPortrait=byId('#stayPortrait')

let p,orbs,lands,items,shots,dust,water,finish,win,notice,ttl,score=0,unlocked=0
let paused=false,sound=true,musicOn=true,voiceTime=0,ac,touch=matchMedia('(pointer:coarse)').matches
let shake=0,combo=0,comboTime=0,stepTimer=0,ignorePortrait=false
let safe={t:0,r:0,b:0,l:0}

try{unlocked=Math.min(3,Number(localStorage.getItem('kira.unlocked'))||0)}catch{}
let smooth=true
try{smooth=localStorage.getItem('kira.smooth')!=='no'}catch{}
try{if(localStorage.getItem('kira.music')==='no')musicOn=false}catch{}

function showRate(){if(rateButton)rateButton.textContent=smooth?'Плавно · 60 кадров/с':'Экономно · 30 кадров/с'}
function showMusic(){if(musicButton)musicButton.textContent=musicOn?'Музыка · вкл':'Музыка · выкл'}
function isFullscreen(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function showFullscreen(){if(fsButton)fsButton.textContent=isFullscreen()?'Обычный экран':'Во весь экран'}
showRate();showMusic();showFullscreen()

if(rateButton)rateButton.onclick=()=>{
 smooth=!smooth
 try{localStorage.setItem('kira.smooth',smooth?'yes':'no')}catch{}
 showRate();resize()
}
if(musicButton)musicButton.onclick=()=>{
 musicOn=!musicOn
 try{localStorage.setItem('kira.music',musicOn?'yes':'no')}catch{}
 showMusic()
 if(musicOn){audio();sfx.gem(2,false)}
}
async function enterFullscreenLandscape(){
 audio()
 const el=document.documentElement
 try{
  if(!isFullscreen()){
   if(el.requestFullscreen)await el.requestFullscreen({navigationUI:'hide'}).catch(()=>el.requestFullscreen())
   else if(el.webkitRequestFullscreen)el.webkitRequestFullscreen()
  }
 }catch{}
 try{
  if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape')
 }catch{}
 showFullscreen();resize()
}
async function toggleFullscreen(){
 if(isFullscreen()){
  try{
   if(document.exitFullscreen)await document.exitFullscreen()
   else if(document.webkitExitFullscreen)document.webkitExitFullscreen()
  }catch{}
  showFullscreen();resize()
 }else{
  await enterFullscreenLandscape()
 }
}
if(fsButton)fsButton.onclick=()=>toggleFullscreen()
if(fsRot)fsRot.onclick=async()=>{await enterFullscreenLandscape();checkOrientation()}
if(stayPortrait)stayPortrait.onclick=()=>{ignorePortrait=true;if(rotateBox)rotateBox.hidden=true;audio()}

const keys=new Set(), fingers=new Map()
function readSafeInsets(){
 safe={t:0,r:0,b:0,l:0}
 if(!window.getComputedStyle||!document.documentElement)return
 try{
  const st=getComputedStyle(document.documentElement)
  const sx=W/max(1,innerWidth),sy=H/max(1,innerHeight)
  const px=k=>parseFloat(st.getPropertyValue(k))||0
  safe={t:px('--sat')*sy,r:px('--sar')*sx,b:px('--sab')*sy,l:px('--sal')*sx}
 }catch{}
}
function checkOrientation(){
 if(!rotateBox)return
 const show=touch&&innerHeight>innerWidth&&!ignorePortrait
 rotateBox.hidden=!show
}
function resize(){
 let ratio=innerWidth/max(1,innerHeight)
 H=max(720,min(960,1000/ratio),635/ratio);W=H*ratio
 readSafeInsets()
 let d=min(devicePixelRatio*innerHeight/H,smooth?1.35:1,Math.sqrt((smooth?1500000:1100000)/(W*H)))
 canvas.width=round(W*d);canvas.height=round(H*d)
 c.setTransform(d,0,0,d,0,0);c.lineJoin=c.lineCap='round'
 checkOrientation();showFullscreen()
 if(paused&&p)draw()
}
resize();addEventListener('resize',resize)
addEventListener('orientationchange',()=>setTimeout(resize,120))
document.addEventListener('fullscreenchange',()=>{showFullscreen();resize()})

// --- Rich Web Audio Synthesizer & Procedural Fairytale Music Box ---
let noiseBuf=null, musicStep=0, musicNext=0
function audio(){
 if(!ac&&(window.AudioContext||window.webkitAudioContext)){
  const Ctx=window.AudioContext||window.webkitAudioContext
  ac=new Ctx()
 }
 if(ac?.state==='suspended')ac.resume()
 if(ac&&!noiseBuf){
  const len=ac.sampleRate*.5
  noiseBuf=ac.createBuffer(1,len,ac.sampleRate)
  const data=noiseBuf.getChannelData(0)
  for(let i=0;i<len;i++)data[i]=Math.random()*2-1
 }
}
function tone(freq,vol=.08,dur=.18,type='sine',delay=0,slide=null,detune=0){
 if(!ac||!sound||!freq)return
 const now=ac.currentTime+delay
 const o=ac.createOscillator(),g=ac.createGain()
 o.type=type;o.frequency.setValueAtTime(freq,now)
 if(detune)o.detune.value=detune
 if(slide)o.frequency.exponentialRampToValueAtTime(max(30,slide),now+dur)
 g.gain.setValueAtTime(.0008,now)
 g.gain.linearRampToValueAtTime(vol,now+.012)
 g.gain.exponentialRampToValueAtTime(.0008,now+dur)
 o.connect(g).connect(ac.destination)
 o.start(now);o.stop(now+dur+.02)
}
function noise(vol=.06,dur=.14,cutoff=1400,delay=0,band=false){
 if(!ac||!sound||!noiseBuf)return
 const now=ac.currentTime+delay
 const src=ac.createBufferSource(),flt=ac.createBiquadFilter(),g=ac.createGain()
 src.buffer=noiseBuf
 flt.type=band?'bandpass':'lowpass';flt.frequency.setValueAtTime(cutoff,now)
 g.gain.setValueAtTime(.001,now)
 g.gain.linearRampToValueAtTime(vol,now+.012)
 g.gain.exponentialRampToValueAtTime(.001,now+dur)
 src.connect(flt).connect(g).connect(ac.destination)
 src.start(now);src.stop(now+dur+.02)
}
function chime(notes,v=.08,len=.18,type='triangle'){
 notes.forEach((f,i)=>{
  tone(f,v,len,type,i*len*.56)
  tone(f*2,v*.26,len*.7,'sine',i*len*.56)
 })
}
const penta=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5,1567.98]
const sfx={
 jump(){
  const jitter=1+(Math.random()-.5)*.06
  tone(330*jitter,.055,.16,'triangle',0,620*jitter)
  tone(660*jitter,.025,.12,'sine',.02,880*jitter)
 },
 flutter(){
  [659,880,1046,1318].forEach((f,i)=>tone(f,.04,.16,'sine',i*.035))
  noise(.03,.14,3200,0,true)
 },
 boing(){
  tone(190,.09,.32,'sine',0,560)
  tone(260,.055,.26,'triangle',.03,740)
  tone(987,.035,.18,'sine',.08,1318)
 },
 cast(weapon,rainbow){
  if(rainbow){
   [784,988,1175,1568].forEach((f,i)=>tone(f,.045,.15,'triangle',i*.028))
   return
  }
  if(weapon===1){
   tone(523,.05,.18,'triangle',0,784);tone(659,.04,.2,'sine',.03,988)
   tone(1046,.025,.16,'sine',.05)
  }else if(weapon===2){
   noise(.045,.11,4200,0,true)
   tone(988,.055,.16,'triangle',0,1480);tone(1480,.035,.22,'sine',.03,1760)
  }else{
   const j=1+(Math.random()-.5)*.08
   tone(720*j,.045,.14,'triangle',0,1080*j)
   tone(1240*j,.025,.12,'sine',.03)
  }
 },
 gem(cIdx,big){
  const f=penta[min(penta.length-1,cIdx)]
  tone(f,.065,.18,'triangle',0)
  tone(f*2,.03,.15,'sine',.02)
  if(big){tone(f*1.5,.06,.26,'triangle',.07);tone(f*2,.05,.32,'sine',.14)}
 },
 ring(){chime([523.25,659.25,783.99,1046.5,1318.5],.065,.17,'triangle')},
 blossom(){chime([440,554.37,659.25,880,1108.7],.06,.16,'sine')},
 splash(){noise(.07,.2,1200,0,true);tone(320,.05,.12,'sine',0,580);tone(480,.04,.11,'sine',.05,760)},
 step(world){
  if(world===0)noise(.018,.045,1800,0,true)
  else if(world===1)tone(160+Math.random()*30,.025,.04,'triangle',0,110)
  else if(world===2)noise(.022,.055,3400,0,true)
  else tone(520+Math.random()*90,.018,.05,'sine',0,620)
 },
 hit(kind){
  if(kind==='door'){noise(.06,.09,650);tone(180,.07,.12,'triangle',0,95)}
  else if(kind==='golem'){tone(420,.06,.14,'triangle',0,290);tone(980,.035,.15,'sine',.02)}
  else{tone(340,.06,.11,'triangle',0,230)}
 },
 defeat(){
  tone(440,.06,.12,'triangle',0,660)
  chime([587.33,783.99,1046.5],.065,.16,'triangle')
 },
 hurt(){tone(290,.08,.22,'sawtooth',0,145);tone(220,.06,.24,'triangle',.05,120)},
 shield(){tone(980,.07,.18,'sine',0,520);noise(.05,.15,3600,0,true);tone(1320,.035,.14,'triangle',.03,640)},
 chest(){chime([523.25,659.25,783.99,1046.5,1318.5,1567.98],.07,.18,'triangle')},
 bridge(){chime([392,523.25,659.25,783.99,1046.5,1318.5],.065,.2,'sine')},
 heal(){chime([523.25,659.25,783.99,1046.5],.065,.18,'sine')},
 starlight(){chime([523.25,659.25,783.99,987.77,1174.66,1567.98],.065,.15,'triangle')},
 icicle(){tone(1568,.035,.12,'sine',0,1397);tone(2093,.025,.1,'sine',.04)},
 golem(){noise(.08,.22,380);tone(130,.09,.28,'triangle',0,65)},
 joke(){tone(440,.055,.12,'triangle',0,620);tone(587,.055,.16,'triangle',.08,392);tone(659,.055,.16,'sine',.17,880)},
 wind(){noise(.022,.16,1900,0,true);tone(784+Math.random()*240,.018,.14,'sine')},
 win(){chime([523.25,659.25,783.99,1046.5,783.99,1046.5,1318.5,1567.98],.09,.26,'triangle')}
}
// 4 Distinct Fairytale Musical Themes (note frequencies in Hz, 0 = gentle rest)
const themes=[
 // L0: Enchanted Forest — cheerful pastoral waltz in F major
 {tempo:.28,lead:[349.23,440,523.25,659.25,587.33,523.25,440,0, 392,440,523.25,587.33,523.25,440,349.23,0,
                  523.25,659.25,698.46,659.25,587.33,523.25,440,523.25, 440,392,349.23,392,440,0,349.23,0],
  bass:[174.61,0,261.63,0, 196,0,261.63,0, 174.61,0,220,0, 196,0,174.61,0],wave:'triangle'},
 // L1: Secret Dungeon — mysterious, cozy crystal cavern music-box in D Dorian
 {tempo:.30,lead:[293.66,349.23,440,523.25,493.88,440,349.23,0, 329.63,392,440,587.33,523.25,440,329.63,0,
                  587.33,523.25,493.88,440,392,440,349.23,329.63, 293.66,349.23,440,392,293.66,0,0,0],
  bass:[146.83,0,220,0, 164.81,0,220,0, 146.83,0,196,0, 164.81,0,146.83,0],wave:'sine'},
 // L2: Snowy Peaks — shimmering winter celesta in Eb Lydian
 {tempo:.31,lead:[311.13,392,466.16,622.25,587.33,466.16,392,0, 349.23,440,523.25,622.25,587.33,523.25,466.16,0,
                  622.25,698.46,783.99,698.46,622.25,587.33,466.16,392, 466.16,392,349.23,392,311.13,0,0,0],
  bass:[155.56,0,233.08,0, 174.61,0,233.08,0, 155.56,0,233.08,0, 196,0,155.56,0],wave:'sine'},
 // L3: Crescent Moon Palace — dreamy Arabian-fairytale harp in A harmonic minor
 {tempo:.27,lead:[440,493.88,523.25,622.25,659.25,523.25,493.88,0, 440,523.25,659.25,783.99,830.61,659.25,523.25,0,
                  880,830.61,659.25,622.25,523.25,493.88,440,523.25, 659.25,523.25,493.88,415.30,440,0,0,0],
  bass:[220,0,329.63,0, 207.65,0,329.63,0, 220,0,261.63,0, 207.65,0,220,0],wave:'triangle'}
]
function updateMusic(){
 if(!ac||!sound||!musicOn||paused||win||ac.state!=='running')return
 const now=ac.currentTime
 if(musicNext<now-.1)musicNext=now+.04
 while(musicNext<now+.16){
  const th=themes[L]||themes[0]
  const bossActive=items.some(o=>!o.gone&&(o.kind==='guardian'||o.kind==='golem')&&o.when!==undefined)
  const stepDur=bossActive?th.tempo*.82:th.tempo
  const idx=musicStep%th.lead.length
  const note=th.lead[idx]
  const bass=th.bass[musicStep%th.bass.length]
  const delay=max(0,musicNext-now)
  if(note){
   const shift=p.star>0?1.122:1 // bright major-second sparkle lift during Starlight mode!
   tone(note*shift,.024,stepDur*1.45,th.wave,delay)
   if(L===2||L===1)tone(note*2*shift,.009,stepDur*.9,'sine',delay+.01)
  }
  if(bass)tone(bass,.018,stepDur*1.8,'sine',delay)
  musicStep++
  musicNext+=stepDur
 }
}

function tell(msg,d=3){notice=msg;ttl=d}
function burst(x,y,n=14,colors=['#fff978','#ff87ab','#fff','#62ffec'],kind='star'){
 for(let i=0;i<n;i++)dust.push({
  kind,x,y,v:(Math.random()-.5)*310,u:-Math.random()*290-35,
  r:4+Math.random()*8,f:colors[i%colors.length],life:.55+Math.random()*.55
 })
}
function popText(x,y,txt,color='#fff69a',size=24){
 dust.push({kind:'text',x,y,v:0,u:-78,r:size,f:color,txt,life:.95})
}
function ringFx(x,y,color='#fff394',r=36){
 dust.push({kind:'ring',x,y,v:0,u:0,r,f:color,life:.52})
}

const jokes={
 swim:'Я умею плавать! Ой, я суп!',
 balloon:'Я же просила один шарик!',
 arm:'Ой! Моя рука ушла гулять!',
 bats:'Мышки, вы куда меня несёте?!',
 shout:'Ау-у-у! Ой, лавина!',
 snowman:'Кажется, я теперь нос!',
 rug:'Ковёр, где у тебя тормоза?',
 crown:'Я королева пюре!',
 mushroom:'Ой, какой прыгучий гриб! Выше облаков!',
 magic:'Абракадабра! Ой, я наколдовала чашку чая!'
}
const castLines=['Получай!','Звёздная магия!','Волшебный луч!','Искры добра!','Абракадабра!']
const healLines=['Не грусти, дружок!','Теперь ты добрый!','Улыбнись!']
let lineIdx=0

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
function hostile(o){return !o.gone&&!o.good&&['guard','scorpion','slime','beetle'].includes(o.kind)}
function updateDino(dt){
 const d=dino
 d.cool-=dt
 if(d.target&&!hostile(d.target))d.target=null
 if(d.fetch&&(d.fetch.gone||abs(d.fetch.x-p.x)>280))d.fetch=null
 if(!d.target&&d.cool<=0){
  const foe=items.find(o=>hostile(o)&&o.x>p.x+95&&o.x<p.x+475)
  if(foe&&!foe.solo&&!items.some(o=>o.kind==='door'&&!o.gone&&o.x>p.x&&o.x<foe.x))d.target=foe
 }
 // When idle, Dino playfully fetches nearby floating gems once Snow White sets off!
 if(!d.target&&!d.fetch&&d.bounce<=0&&p.x>300){
  const g=items.find(o=>!o.gone&&o.kind==='gem'&&abs(o.x-p.x)<195&&abs(o.y-p.y+45)<145)
  if(g)d.fetch=g
 }
 const prey=d.target||d.fetch
 const dx=(prey?prey.x:p.x-86)-d.x,dy=(prey?prey.y:p.y)-d.y
 const distance=Math.hypot(dx,dy)
 const step=min(1,(d.target?526:d.fetch?410:320)*dt/max(1,distance))
 d.x+=dx*step;d.y+=dy*step
 if(d.target&&distance<44){
  hit(d.target,2);d.cool=11;d.target=null;d.bounce=d.bounceDuration=.55
  burst(d.x,d.y-30,12,['#63ffd3','#fff89a']);sfx.defeat()
 }else if(d.fetch&&distance<32){
  collectGem(d.fetch);d.fetch=null;d.bounce=d.bounceDuration=.35
 }
 d.bounce=max(0,d.bounce-dt)
 if(!prey&&distance>670){d.x=p.x-86;d.y=p.y}
}
function startJoke(o){
 o.when=t
 if(o.act==='arm')missingArm=true
 tell(jokes[o.act],3.4);speak(jokes[o.act],1.53);voiceTime=t+3.4
 burst(o.x,o.y-70,16,['#fff978','#ff9ec5','#88f4ff']);sfx.joke()
}
function collectGem(o){
 if(o.gone)return
 o.gone=true
 const val=o.big?5:1
 score+=val
 combo=comboTime>0?min(8,combo+1):0
 comboTime=1.4
 if(score%20<val&&p.hp<3){p.hp++;tell('20 изумрудов! +1 сердечко');sfx.heal()}
 else sfx.gem(combo,o.big)
 burst(o.x,o.y,o.big?16:8,o.big?['#5effe8','#fff98a','#fff']:['#6affde','#fff9a0'])
 if(o.big)popText(o.x,o.y-24,'+5','#7effec',26)
}

function stage(l){
 scenery=null;orchardTime=null;missingArm=l>1;voiceTime=0;shake=0;combo=0;comboTime=0;musicStep=0
 dino={x:160,y:540,cool:0,bounce:0,target:null,fetch:null}
 L=l;unlocked=max(unlocked,l);try{localStorage.setItem('kira.unlocked',unlocked)}catch{}
 cam=win=ttl=0;orbs=[];lands=[];items=[];shots=[];dust=[];water=[]
 p={motion:newMotion(),x:246,y:540,v:0,vx:0,u:0,dir:1,floor:true,coyote:.13,jumps:1,flutter:0,inv:0,hp:3,swing:-1,cd:0,weapon:0,save:246,wet:false,shield:false,star:0,cheer:0,deck:null,onIce:false,windCd:0}
 buildLevel(l)
 moveDecks()
}
function moveDecks(){
 for(const g of lands)if(g.ride){
  const {start,top,travel,rise,mode='arc',phase=0}=g.ride
  let x,y
  if(mode==='orbit'){
   let a=t*1.15+phase
   x=start+cos(a)*travel
   y=top+sin(a)*rise
  }else{
   let k=(1-cos(t*1.17+phase))/2
   x=start+travel*k;y=top-4*rise*k*(1-k)
  }
  if(p.deck===g){p.x+=x-g.x;p.y+=y-g.y}
  g.lastY=g.y;g.x=x;g.y=y
 }
}
function ventPhase(o){return (t+o.phase)%3.6}

// Preserve item and platform order within a save version.
const saveKey='kira.progress.v3'
let nextSave=0, lastSnapshot=''
function saveProgress(){
 nextSave=t+2
 const {x,y,u,dir,hp,weapon,save}=p
 const gone=[],health=[],events=[]
 items.forEach((o,i)=>{
  if(o.gone)gone.push(i)
  else if(o.hp!==undefined)health.push([i,o.hp])
  if(o.when!==undefined)events.push([i,o.when])
  else if(o.open!==undefined)events.push([i,o.open])
 })
 const snapshot={level:L,score,x,y,u,dir,hp,weapon,save,gone,health,events,
  shield:p.shield,star:max(0,round(p.star*10)/10),deck:lands.indexOf(p.deck),cooldown:max(0,dino.cool),victory:win>0}
 const key=JSON.stringify(snapshot)
 if(key===lastSnapshot)return
 try{
  localStorage.setItem(saveKey,JSON.stringify({...snapshot,time:t}))
  lastSnapshot=key
 }catch{}
}
function restoreProgress(){
 let s
 try{s=JSON.parse(localStorage.getItem(saveKey))}catch{return false}
 const within=(v,lo,hi)=>Number.isFinite(v)&&v>=lo&&v<=hi
 if(!s||!Number.isInteger(s.level)||!names[s.level]||
    !Number.isSafeInteger(s.score)||s.score<0||![1,2,3].includes(s.hp)||
    ![0,1,2].includes(s.weapon)||![-1,1].includes(s.dir)||
    !within(s.time,0,1e10)||!within(s.cooldown,0,12)||
    !within(s.y,0,592)||!within(s.u,-920,1400)||
    ![s.gone,s.health,s.events].every(Array.isArray))return false
 stage(s.level)
 const validIndex=i=>Number.isInteger(i)&&i>=0&&i<items.length
 if(!within(s.x,30,finish+2)||!within(s.save,246,finish)||
    s.victory!==(s.x>=finish)||!s.gone.every(validIndex)||
    !s.health.every(a=>Array.isArray(a)&&validIndex(a[0])&&
      Number.isInteger(a[1])&&within(a[1],1,items[a[0]].hp))||
    !s.events.every(a=>Array.isArray(a)&&validIndex(a[0])&&
      ['friend','avalanche','guardian','golem','apple','blossom'].includes(items[a[0]].kind)&&within(a[1],0,s.time)))return false
 if(s.deck!==-1&&!lands[s.deck]?.ride)return false
 t=s.time
 moveDecks()
 score=s.score
 for(const i of s.gone)items[i].gone=true
 for(const [i,hp] of s.health)items[i].hp=hp
 for(const [i,when] of s.events){
  if(items[i].kind==='blossom')items[i].open=when
  else items[i].when=when
  if(items[i].kind==='avalanche')items[i].x=items[i].start+226*(t-when)
  if(items[i].kind==='apple')orchardTime=when
  if(items[i].act==='arm')missingArm=true
 }
 const {x,y,u,dir,hp,weapon,save}=s
 Object.assign(p,{x,y,u,dir,hp,weapon,save,shield:!!s.shield,star:within(s.star,0,10)?s.star:0,deck:lands[s.deck]||null,wet:y===592,floor:u===0,coyote:0,jumps:1,inv:2})
 Object.assign(p.motion,{grounded:p.floor,air:p.floor?0:1,vy:u,flight:p.floor?0:1})
 Object.assign(dino,{x:x-86,y,cool:s.cooldown})
 cam=max(0,x-min(W*.31,490))
 if(s.victory)win=.1
 nextSave=t+2
 return true
}
function pause(value,done=false){
 paused=value
 if(menu)menu.hidden=!value
 keys.clear();fingers.clear();p.buffer=p.castBuffer=0
 saveProgress()
 if(!value)return
 window.speechSynthesis?.cancel()
 const tip=byId('#tip'),levelsEl=byId('#levels')
 if(tip)tip.textContent=done?'Победа! Друзья спасены!  ♦ '+score:'Пауза  ·  '+names[L]
 if(levelsEl){
  levelsEl.replaceChildren()
  names.forEach((name,i)=>{
   let b=document.createElement('button');b.textContent=(i+1)+' · '+name;b.disabled=i>unlocked
   b.onclick=()=>{score=0;stage(i);pause(false);speak(intros[i],1.34)}
   levelsEl.append(b)
  })
 }
 if(go){
  go.textContent=done?'Играть сначала':'Продолжить'
  go.onclick=()=>{if(done){score=0;stage(0)}pause(false);audio()}
 }
 showFullscreen();showMusic();showRate()
}
function mute(){sound=!sound;if(!sound)window.speechSynthesis?.cancel();else sfx.gem(4,false)}

const bindings={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',KeyW:'jump',Space:'jump',ShiftLeft:'hit',ShiftRight:'hit',KeyF:'hit',KeyS:'hit',ArrowDown:'hit'}
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return
 audio()
 if(e.code==='Escape'&&!e.repeat){if(paused)go?.click();else pause(true)}
 if(e.code==='KeyM'&&!e.repeat)mute()
 if(bindings[e.code]&&!paused){e.preventDefault();keys.add(e.code);if(!e.repeat)bufferAction(bindings[e.code])}
})
addEventListener('keyup',e=>keys.delete(e.code))
function suspend(){if(!paused)pause(true)}
addEventListener('blur',suspend)
addEventListener('pagehide',suspend)
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend()})

// Transparent lower-corner gamepad controls (ergonomic landscape layout with safe-area padding)
function padRadius(){return max(48,min(62,H*.082))}
function controls(){
 const r=padRadius()
 const lx=safe.l+22+r, ly=H-safe.b-22-r
 const rx=W-safe.r-22-r, ry=H-safe.b-22-r
 return [
  [lx,ly,'left'],
  [lx+r*2.25,ly,'right'],
  [rx-r*2.15,ry+4,'hit'],
  [rx,ry-r*.48,'jump']
 ]
}
function bufferAction(action){
 if(action==='jump')p.buffer=.16
 if(action==='hit')p.castBuffer=.16
}
function pointer(e){
 let x=e.clientX*W/max(1,innerWidth),y=e.clientY*H/max(1,innerHeight)
 if(e.type==='pointerdown'){
  audio()
  if(e.pointerType==='touch'){touch=true;checkOrientation()}
  if(y<92+safe.t&&x>W-safe.r-84){pause(true);return}
  if(y<92+safe.t&&x>W-safe.r-156){mute();return}
  if(y<92+safe.t&&x>W-safe.r-228){toggleFullscreen();return}
  canvas.setPointerCapture?.(e.pointerId)
 }
 if(touch){
  const r=padRadius()*1.28
  let best=null,bestDist=r
  for(const [a,b,act] of controls()){
   const dist=Math.hypot(a-x,b-y)
   if(dist<bestDist){bestDist=dist;best=act}
  }
  if(fingers.get(e.pointerId)!==best&&best)bufferAction(best)
  fingers.set(e.pointerId,best)
 }
}
canvas.onpointerdown=pointer
canvas.onpointermove=e=>{if(fingers.has(e.pointerId))pointer(e)}
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>fingers.delete(e.pointerId)
addEventListener('touchstart',()=>{if(!touch){touch=true;checkOrientation()}},{passive:true})

function damage(){
 if(p.inv>0)return
 if(p.shield){p.shield=false;p.inv=2;burst(p.x,p.y-48,20,['#74ffff','#ffffff'],'orb');ringFx(p.x,p.y-48,'#8cfcff',55);sfx.shield();return}
 p.deck=null;p.hp--;p.inv=2.2;p.u=-335;p.floor=false;shake=.18;sfx.hurt();burst(p.x,p.y-40,10,['#ffa4bd','#fff'])
 if(!p.hp){p.x=p.save;p.y=315;p.u=0;p.vx=0;p.hp=3;cam=max(0,p.x-W*.32);tell('Попробуем ещё раз!')}
}
function hit(o,power=p.weapon===2?2:1,chill=false){
 o.hp-=power
 if(chill&&o.kind!=='door')o.chill=2.5
 if(o.hp<=0){
  o.gone=true
  if(o.kind==='guardian'){
   orbs=[];shake=.45;tell('Путь во дворец открыт!',3);speak('Ура! Страж побеждён!',1.36)
   burst(o.x,o.y-100,52,['#fff590','#ff86c0','#88f4ff','#fff']);ringFx(o.x,o.y-90,'#ffe77a',90)
  }else if(o.kind==='golem'){
   orbs=[];score+=10;shake=.38;tell('Кристальный голем побеждён! +10',3);speak('Мы победили голема!',1.34)
   popText(o.x,o.y-120,'+10','#70fff5',30)
   burst(o.x,o.y-85,44,['#6ffaff','#c994ff','#fff']);ringFx(o.x,o.y-80,'#6ffaff',80)
  }
  burst(o.x,o.y-45,22,chill?['#aef9ff','#ffffff','#80c6ff']:['#fff978','#ff87ab','#fff','#62ffec'],chill?'flake':'star')
  sfx.defeat()
 }else{
  o.flash=.18
  burst(o.x,o.y-46,8,chill?['#d8ffff','#7ee4ff']:['#fff978','#fff'],chill?'flake':'star')
  sfx.hit(o.kind)
  if(o.kind==='guardian'&&o.hp<=7&&!o.phase2){
   o.phase2=true;shake=.32;tell('Страж усилил лунную магию!',2.6);ringFx(o.x,o.y-90,'#ff87da',85)
  }
 }
}
function avalanche(o){
 if(o.when===undefined){
  if(p.x<o.start+248)return
  o.when=t
  tell('Лавина! Скорее наверх!',2.2)
  sfx.golem();shake=.35
 }
 o.x=o.start+226*(t-o.when)
 if(abs(o.x-p.x)<420)shake=max(shake,.09)
 if(Math.random()<.35)dust.push({kind:'flake',x:o.x-25,y:o.y-18,v:-80-Math.random()*70,u:-120-Math.random()*90,r:6+Math.random()*5,f:'#e6fbff',life:.45})
 if(abs(p.x-o.x)<77&&p.y>o.y-101)damage()
 if(o.x>o.start+906){
  o.gone=true
  burst(o.x,o.y-36,36,['#ffffff','#affaff','#b4c8ff'],'flake')
 }
}
function golemBoss(o,prevX){
 if(o.x-p.x>560)return
 if(o.when===undefined){
  o.when=t
  tell(touch?'Кристальный голем! Прыгай и колдуй!':'Кристальный голем! Зажми ↓ и прыгай!',2.8)
 }
 if(t-o.when>=2.55){
  o.when=t
  o.lastSlam=t
  orbs.push({x:o.x-54,y:o.y-28,vx:-222,wave:true})
  shake=.2;sfx.golem()
  burst(o.x-44,o.y-10,12,['#6efaff','#b68cff','#fff'])
 }
 if(o.x-p.x<78)p.x=min(prevX,o.x-78)
}
function guardian(o,prevX){
 if(o.x-p.x>570)return
 if(o.when===undefined){
  o.when=t
  tell(touch?'Страж! Нажми на звезду и прыгай!':'Страж! Зажми ↓ и прыгай!',2.6)
 }
 const phase2=o.hp<=7
 const interval=phase2?2.25:2.55
 if(t-o.when>=interval){
  o.when=t
  o.shotCount=(o.shotCount||0)+1
  if(phase2&&o.shotCount%2===0){
   orbs.push({x:o.x-58,y:o.y-64,vx:-245,vy:-240,bounce:true,groundY:o.y-24})
  }else{
   orbs.push({x:o.x-58,y:o.y-42,vx:phase2?-252:-221})
  }
  tone(392,.06,.16,'triangle',0,294)
 }
 if(o.x-p.x<75)p.x=min(prevX,o.x-75)
}
function spawnMagic(){
 p.swing=.24;p.cd=p.star>0?.31:.39
 const baseX=p.x+p.dir*26, baseY=p.y-43, spd=p.dir*(p.weapon===2?590:543)
 if(p.star>0){
  for(let vy of [-95,0,95])shots.push({x:baseX,y:baseY,v:spd,vy,life:.88,dmg:2,rainbow:true,chill:p.weapon===2})
 }else if(p.weapon===1){
  for(let w of [-1,1])shots.push({x:baseX,y:baseY,v:spd,vy:0,baseY,wave:w,age:0,life:.96,dmg:1,emerald:true})
 }else if(p.weapon===2){
  shots.push({x:baseX,y:baseY,v:spd,vy:0,life:1.15,dmg:2,chill:true,pierce:true,hitSet:new Set()})
 }else{
  shots.push({x:baseX,y:baseY,v:spd,vy:0,life:.78,dmg:1})
 }
 sfx.cast(p.weapon,p.star>0)
 if(t>voiceTime&&items.some(o=>!o.gone&&!o.good&&['scorpion','guard','slime','beetle','door','snow','golem','guardian'].includes(o.kind)&&abs(o.x-p.x)<420)){
  voiceTime=t+3.2
  const line=castLines[lineIdx++%castLines.length]
  tell(line,.95);speak(line,1.32)
 }
}
function update(dt){
 t+=dt;ttl-=dt;shake=max(0,shake-dt*1.8);comboTime=max(0,comboTime-dt)
 for(let a of dust){
  a.x+=a.v*dt;a.y+=a.u*dt
  if(a.kind==='text'||a.kind==='ring'||a.kind==='orb')a.u*=0.98
  else a.u+=(a.kind==='petal'||a.kind==='flake'?140:560)*dt
  a.life-=dt
 }
 dust=dust.filter(a=>a.life>0)
 if(win){
  p.swing-=dt
  advanceMotion(p,dt,0)
  win-=dt
  if(Math.random()<.16)burst(cam+Math.random()*W,160+Math.random()*250,10,['#fff978','#ff87ab','#62ffec','#d19eff'])
  if(win<=0){if(L===3){win=1;pause(true,true)}else {stage(L+1);saveProgress()}}
  return
 }
 const prevX=p.x
 moveDecks()
 // Update crumbling/sinking rune ledges
 for(const g of lands)if(g.crumble){
  const cr=g.crumble
  if(cr.gone){
   cr.timer-=dt
   if(cr.timer<=0){cr.gone=false;cr.sink=0;cr.timer=0;burst(g.x+g.w/2,g.y,8,['#8ffaff','#fff'])}
  }else if(p.floor&&p.deck===g){
   cr.timer+=dt
   cr.sink=min(14,cr.timer*13)
   if(cr.timer>=1.15){cr.gone=true;cr.timer=2.1;burst(g.x+g.w/2,g.y+10,12,['#8ffaff','#d2a8ff'])}
  }else{
   cr.timer=max(0,cr.timer-dt*1.5)
   cr.sink=max(0,cr.sink-dt*28)
  }
 }

 let held=new Set([...Array.from(keys,k=>bindings[k]),...fingers.values()])
 const moveDir=held.has('right')-held.has('left')
 const maxSpd=p.star>0?188:153
 const targetV=moveDir*maxSpd
 if(p.onIce){
  p.vx+=(targetV-p.vx)*min(1,dt*4.5)
  if(abs(p.vx)<4&&!moveDir)p.vx=0
  if(abs(p.vx)>55&&Math.random()<.22)dust.push({kind:'flake',x:p.x,y:p.y-2,v:-p.vx*.2,u:-40,r:4.5,f:'#e6ffff',life:.35})
 }else{
  p.vx=targetV
 }
 p.v=p.vx
 if(moveDir)p.dir=moveDir
 p.inv-=dt;p.swing-=dt;p.cd-=dt;p.flutter=max(0,p.flutter-dt);p.star=max(0,p.star-dt);p.cheer=max(0,p.cheer-dt);p.windCd=max(0,p.windCd-dt)
 p.buffer=(p.buffer||0)-dt
 if(p.floor){p.coyote=.13;p.jumps=1}else p.coyote-=dt
 // Jump or Double-Jump Fairy Flutter!
 if((held.has('jump')||p.buffer>0)&&p.coyote>0){
  p.u=-667;p.coyote=p.buffer=0;p.floor=false;sfx.jump()
 }else if(p.buffer>0&&!p.floor&&p.coyote<=0&&p.jumps>0&&p.u>-440){
  p.u=-565;p.jumps=0;p.buffer=0;p.flutter=.46
  burst(p.x,p.y-28,12,['#fff6a0','#ff9ed2','#8ff8ff','#fff'],'petal')
  ringFx(p.x,p.y-12,'#fff5a8',28)
  sfx.flutter()
 }
 p.castBuffer=(p.castBuffer||0)-dt
 if((held.has('hit')||p.castBuffer>0)&&p.cd<=0){
  p.castBuffer=0
  spawnMagic()
 }

 if(p.star>0&&Math.random()<.35){
  dust.push({kind:'orb',x:p.x-p.dir*14,y:p.y-40+sin(t*12)*16,v:-p.dir*40,u:-25,r:5,f:['#ff84b8','#ffe768','#6bffda','#8ad8ff'][round(t*20)%4],life:.45})
 }
 if(p.floor&&abs(p.v)>30&&!p.wet){
  stepTimer-=dt
  if(stepTimer<=0){stepTimer=.26;sfx.step(L)}
 }else stepTimer=.08

 let prev=p.y
 p.x=max(30,p.x+p.v*dt);p.u+=1310*dt;p.y+=p.u*dt;p.floor=false;p.deck=null;p.onIce=false
 for(let g of lands){
  if(g.key&&!g.key.gone)continue
  if(g.crumble&&g.crumble.gone)continue
  let gy=g.y+(g.crumble?g.crumble.sink:0)
  if(p.x>g.x-10&&p.x<g.x+g.w+10&&prev<=max(gy,g.lastY??gy)+6&&p.y>=gy){
   p.floor=true;p.u=0;p.y=gy
   if(g.ride||g.crumble)p.deck=g
   if(g.ice)p.onIce=true
   if(!g.air&&p.x>g.x+36&&p.x<g.x+100&&p.x>p.save)p.save=g.x+55
  }
 }
 // Block the bank only when approaching from below. Floating ledges are one-way.
 for(let g of lands)if(!g.air&&p.y>g.y+1){
  if(prevX<=g.x-10&&p.x>g.x-10)p.x=g.x-10
  if(prevX>=g.x+g.w+10&&p.x<g.x+g.w+10)p.x=g.x+g.w+10
 }
 let wet=p.y>=592
 if(p.x===prevX&&p.v&&ttl<0&&p.floor&&!wet&&p.x>40)tell(touch?'Прыгни! ▲':'Прыгни! Пробел',1)
 if(wet&&ttl<0)tell(touch?'Нажми ▲, чтобы выпрыгнуть':'Пробел — выпрыгнуть',1.3)
 if(wet){p.y=592;p.floor=true;p.jumps=1;p.u=0}
 if(wet!==p.wet){
  p.splash={x:p.x,time:t}
  burst(p.x,581,20,['#e7ffff','#88faff','#ffffff'],'orb');sfx.splash();p.wet=wet
 }

 updateDino(dt)

 // Update magic shots
 for(let a of shots){
  a.x+=a.v*dt
  if(a.wave){a.age+=dt;a.y=a.baseY+sin(a.age*15)*24*a.wave}
  else if(a.vy)a.y+=a.vy*dt
  a.life-=dt
  if(Math.random()<.38)dust.push({kind:a.chill?'flake':'star',x:a.x,y:a.y,v:-a.v*.12,u:(Math.random()-.5)*40,r:4.5,f:a.rainbow?'#ff9ae0':a.emerald?'#5affd3':a.chill?'#c9fbff':'#fff6a0',life:.26})
 }
 // Update enemy orbs & crystal waves
 for(let a of orbs){
  a.x+=(a.vx||-221)*dt
  if(a.bounce){
   a.vy+=760*dt;a.y+=a.vy*dt
   if(a.y>=a.groundY){a.y=a.groundY;a.vy=-310;burst(a.x,a.y+8,6,['#ff86c0','#fff280'])}
  }
  const hitR=a.small?28:a.wave?36:40
  if(abs(a.x-p.x)<hitR&&abs(a.y-(p.y-45))<(a.wave?36:56)){damage();a.hit=true}
 }
 orbs=orbs.filter(a=>!a.hit&&a.x>p.x-650&&a.x<p.x+650)

 // Update world items & entities
 for(let o of items){
  if(o.gone||abs(o.x-p.x)>1200)continue
  if(o.chill>0)o.chill=max(0,o.chill-dt)
  if(o.boing>0)o.boing=max(0,o.boing-dt*2.4)
  const slow=o.chill>0?.45:1
  // Accumulate lost time so freezing and thawing never skip patrol positions.
  if(slow<1)o.slowTime=(o.slowTime||0)+dt*(1-slow)
  const patrol=t-(o.slowTime||0)
  let dx=abs(o.x-p.x),dy=p.y-o.y
  let foe=['guard','scorpion','slime','beetle'].includes(o.kind)&&!o.good

  if(o.kind==='avalanche'){avalanche(o);continue}
  if(o.kind==='golem')golemBoss(o,prevX)
  if(o.kind==='guardian')guardian(o,prevX)
  if(o.kind==='vent'&&ventPhase(o)>2.73&&dx<36&&dy>-92&&dy<30)damage()

  if(o.kind==='updraft'){
   const w=o.w||92,h=o.h||260
   if(dx<w*.58&&p.y<=o.y+18&&p.y>=o.y-h){
    p.u=max(p.u-2250*dt,-395);p.floor=false;p.jumps=1
    if(p.windCd<=0){p.windCd=.34;sfx.wind()}
    if(Math.random()<.35)dust.push({kind:'orb',x:p.x+(Math.random()-.5)*40,y:p.y-10,v:0,u:-210,r:5,f:'#fff8c0',life:.4})
   }
   continue
  }
  if(o.kind==='mushroomPad'){
   if(dx<46&&dy>=-18&&dy<=22&&p.u>=0){
    p.u=-890;p.floor=false;p.coyote=0;p.jumps=1;o.boing=1
    burst(o.x,o.y-35,16,['#ff8cb8','#fff799','#7affea'],'orb')
    ringFx(o.x,o.y-30,'#ff94be',40);sfx.boing()
   }
   continue
  }
  if(o.kind==='blossom'){
   const shotHit=shots.some(a=>a.life>0&&abs(a.x-o.x)<38&&abs(a.y-(o.y-30))<40)
   if(o.open===undefined&&((dx<82&&abs(dy)<95)||shotHit)){
    o.open=t;score+=3;p.cheer=.8
    popText(o.x,o.y-58,'+3','#ff9ed4',24)
    burst(o.x,o.y-32,18,['#ff80b2','#ffe97a','#8affd8'],'petal')
    sfx.blossom()
   }
   continue
  }
  if(o.kind==='starRing'){
   if(dx<46&&abs(p.y-45-o.y)<58){
    o.gone=true;score+=5;p.cheer=1.1
    popText(o.x,o.y-24,'+5','#fff484',28)
    burst(o.x,o.y,22,['#fff585','#ff8cb8','#70f8ff','#fff'])
    ringFx(o.x,o.y,'#ffe46b',56);sfx.ring()
   }
   continue
  }
  if(o.kind==='icicle'){
   if(o.state==='wait'){
    if(dx<175&&p.y>o.baseY-10){o.state='shake';o.timer=.58;sfx.icicle()}
   }else if(o.state==='shake'){
    o.timer-=dt
    if(o.timer<=0){o.state='fall';o.vy=0}
   }else if(o.state==='fall'){
    o.vy+=980*dt;o.y+=o.vy*dt
    if(dx<28&&abs(p.y-45-(o.y+34))<48){damage();o.state='respawn';o.timer=3.4;burst(o.x,o.y+28,14,['#d8fbff','#8cd6ff'],'flake')}
    else if(o.y>=480){o.state='respawn';o.timer=3.4;burst(o.x,o.y+45,14,['#e6fdff','#8fd6ff'],'flake');sfx.icicle()}
   }else if(o.state==='respawn'){
    o.timer-=dt
    if(o.timer<=0){o.y=o.baseY;o.state='wait'}
   }
   continue
  }
  if(o.kind==='switch'){
   if(dx<233&&p.x<=o.x&&(ttl<0||notice==='Смотри, лес расцветает!'))tell(touch?'Зажги звезду магией! ★':'Зажги звезду! Зажми ↓',1.5)
   for(let a of shots)if(a.life>0&&abs(a.x-o.x)<38&&abs(a.y-o.y)<48){
    a.life=0;o.gone=true
    for(let g of lands)if(g.key===o)burst(g.x+g.w/2,g.y,11,['#fff6a0','#ffba6b','#fff'])
    ringFx(o.x,o.y,'#ffe46b',55);sfx.bridge();tell('Звёздный мост!',1.7)
    break
   }
   continue
  }
  if(o.kind==='bat'){
   o.cool=(o.cool||0)-dt
   const x=o.start+sin(patrol*2+o.start)*63
   const y=o.base-52+sin(patrol*2.7+o.start)*45
   if(o.swoop>0){
    o.swoop=max(0,o.swoop-dt)
    const k=1-o.swoop/1.15
    const dive=sin(k*Math.PI)**2
    o.x=mix(x,o.start-95,dive)
    o.y=mix(y,o.base+92,dive)
   }else{
    o.x=x;o.y=y
    if(dx<280&&p.x<o.x+40&&o.cool<=0){o.swoop=1.15;o.cool=3.2;tone(1120,.025,.09,'sine',0,720)}
   }
   dx=abs(o.x-p.x);dy=p.y-o.y;foe=true
  }
  if(o.kind==='slime'){
   o.hopT=(o.hopT||0)+dt*slow
   o.x=o.start+sin(patrol*1.25+o.start)*72
   if(o.oy===undefined)o.oy=o.y
   if(o.vy===undefined)o.vy=0
   if(o.y>=o.oy&&o.hopT>=1.35){o.vy=-360;o.hopT=0}
   o.vy+=980*dt;o.y+=o.vy*dt
   if(o.y>=o.oy){
    if(o.vy>120)o.landed=t
    o.y=o.oy;o.vy=0
   }
   dx=abs(o.x-p.x);dy=p.y-o.y
  }
  if(o.kind==='beetle'){
   o.cool=(o.cool||0)-dt
   if(o.charge>0){
    o.charge-=dt
    if(o.charge<=0){o.dash=.68;o.dir=p.x<o.x?-1:1;tone(340,.04,.12,'triangle',0,520)}
   }else if(o.dash>0){
    o.dash-=dt
    o.x=max(o.start-115,min(o.start+115,o.x+o.dir*240*slow*dt))
    if(o.dash<=0){o.cool=2.6;o.dashEnd=o.x}
   }else{
    const x=o.start+sin(patrol*1.3+o.start)*78
    o.x=o.cool>1.8?mix(o.dashEnd,x,ease((2.6-o.cool)/.8)):x
    if(dx<300&&o.cool<=0){o.charge=.55}
   }
   dx=abs(o.x-p.x);dy=p.y-o.y
  }
  if(o.kind==='guard'){
   o.x=o.start+sin(patrol*1.65+o.start)*75
   if(o.jumper){
    o.hopCool=(o.hopCool||1.2)-dt*slow
    if(o.hopCool<=0){o.hop=1;o.hopCool=2.4}
    if(o.hop>0)o.hop=max(0,o.hop-dt*1.6)
   }
   if(o.caster){
    o.castCool=(o.castCool||1.8)-dt*slow
    if(o.charge>0){
     o.charge-=dt
     if(o.charge<=0){
      orbs.push({x:o.x-26,y:o.y-36,vx:p.x<o.x?-195:195,small:true})
      tone(520,.035,.12,'sine',0,360);o.castCool=3.0
     }
    }else if(dx<410&&o.castCool<=0)o.charge=.62
   }
   dx=abs(o.x-p.x);dy=p.y-o.y
  }
  if(o.kind==='scorpion'&&!o.good){
   o.x=o.start+sin(patrol*1.65+o.start)*75
   dx=abs(o.x-p.x)
  }
  if(o.kind==='friend'&&o.when===undefined&&dx<255)startJoke(o)
  if(o.kind==='spring'&&dx<36&&dy===0&&p.floor){p.u=-851;p.floor=false;p.coyote=0;p.jumps=1;burst(o.x,o.y);sfx.boing()}
  if(o.kind==='snow'){
   o.x=o.start+sin(t*1.9)*204
   if(dx<38&&dy>-18&&dy<100)damage()
  }
  if(foe||o.kind==='door'||o.kind==='guardian'||o.kind==='golem'){
   o.flash=(o.flash||0)-dt
   for(let a of shots){
    if(a.life<=0)continue
    if(a.hitSet&&a.hitSet.has(o))continue
    if(abs(a.x-o.x)<42&&a.y<o.y+18&&a.y>o.y-(foe?82:205)){
     if(a.pierce&&foe&&o.kind!=='door')a.hitSet.add(o)
     else a.life=0
     hit(o,a.dmg||(p.weapon===2?2:1),!!a.chill)
     if(o.gone)break
    }
   }
   if(o.gone)continue
   if(foe&&dx<42&&dy>-44&&dy<82)damage()
   if(o.kind==='door'&&dx<=45){p.x=o.x+(prevX<o.x?-45:45);if(ttl<0)tell(touch?'Нажми на звезду! ★':'Колдуй! Зажми ↓',1)}
  }
  if(o.kind==='spikes'&&dx<46&&dy>-27&&dy<54)damage()

  // Magnetic gem pull (gentle near Snow White, strong during Starlight mode!)
  if(o.kind==='gem'){
   const pullR=p.star>0?185:64
   const dist=Math.hypot(o.x-p.x,o.y-(p.y-42))
   if(dist<pullR&&dist>4){
    const spd=p.star>0?380:145
    o.x+=(p.x-o.x)/dist*spd*dt
    o.y+=(p.y-42-o.y)/dist*spd*dt
   }
   if(Math.hypot(o.x-p.x,o.y-(p.y-42))<46){collectGem(o);continue}
  }

  if(dx>50)continue
  if(o.kind!=='weapon'&&(dy<-24||dy>114))continue
  if(o.kind==='chest'){
   score+=10;p.shield=true;p.cheer=1.2;tell('Волшебный щит и 10 изумрудов!')
   popText(o.x,o.y-75,'+10','#ffe86b',28);sfx.chest()
   burst(o.x,o.y-54,24,['#fff585','#74ffff','#ff95bd','#fff'])
   if(t>voiceTime){voiceTime=t+2.8;speak('Ура, сокровище и щит!',1.36)}
  }else if(o.kind==='starlight'){
   p.star=8;p.cheer=1.4;tell('Звёздная пыльца! Радужная магия!',3)
   ringFx(o.x,o.y,'#ffea78',64);burst(o.x,o.y,26,['#ff84b8','#ffe768','#6bffda','#8ad8ff','#d29eff'])
   sfx.starlight()
   if(t>voiceTime){voiceTime=t+3;speak('Радужная магия!',1.42)}
  }else if(o.good||o.kind==='potion'){
   p.hp=min(3,p.hp+1);p.cheer=.9
   const msg=o.good?'Спасибо, Белоснежка!':'Зелье здоровья!'
   tell(msg);sfx.heal()
   burst(o.x,o.y-30,12,['#ff7799','#ffb8d0','#fff'],'heart')
   if(o.good&&t>voiceTime){voiceTime=t+2.6;speak(healLines[lineIdx++%healLines.length],1.34)}
  }else if(o.kind==='weapon'){
   p.weapon=o.id;p.cheer=1.1
   const labelTxt=o.id===1?'Изумрудный жезл! Двойной луч!':'Ледяной меч! Сила мороза!'
   tell(labelTxt,2.8);sfx.chest();ringFx(o.x,o.y,o.id===1?'#62ffda':'#9ef6ff',52)
   if(t>voiceTime){voiceTime=t+2.8;speak(o.id===1?'Изумрудный жезл!':'Ледяной меч!',1.36)}
  }else if(o.kind==='apple'&&L===0){
   orchardTime=o.when=t;p.cheer=1.4
   tell('Смотри, лес расцветает и появилась радуга!',3.2)
   sfx.starlight();burst(o.x,o.y-20,24,['#ff92bb','#ffd6e8','#fff6a0'],'petal')
  }else if(o.kind==='apple'){
   tell('Яблоко королевы? Нет, спасибо!');sfx.joke()
  }else continue
  o.gone=true;burst(o.x,o.y,10)
 }

 advanceMotion(p,dt,p.x-prevX)
 shots=shots.filter(a=>a.life>0)
 cam+=(max(0,p.x-min(W*.31,490))-cam)*(1-Math.exp(-dt*6))
 if(p.x>=finish){
  win=4;saveProgress();sfx.win()
  burst(p.x,340,65,['#fff978','#ff87ab','#62ffec','#d19eff','#fff'])
  speak(L===3?'Ура! Мы спасли всех друзей!':'Уровень пройден! Вперёд!',1.38)
 }
}

if(!restoreProgress()){
 // Preserve level progression from older save versions without touching them.
 let level=0
 for(const oldKey of ['kira.progress.v2','kira.progress.v1']){
  try{
   const old=JSON.parse(localStorage.getItem(oldKey))
   if(Number.isInteger(old?.level)&&names[old.level]){level=old.level;break}
  }catch{}
 }
 stage(level)
}

function object(o){
 let {kind:k,x,y}=o
 if(['scorpion','guard','slime','beetle'].includes(k)){enemy(o);return}
 at(x,y)
 if(['gem','potion','weapon','apple','starlight'].includes(k)){
  c.translate(0,sin(t*3+x)*5);star(14,-16,5+sin(t*5+x)*3,'#fff')
  if(k==='gem')gem(0,0,1.08,!!o.big)
  if(k==='potion'){
   glow(0,0,30,'#ff7bb855')
   box(-6,-20,12,16,2,hgrad(-6,12,'#d4833d','#ffe38a','#b56a31'),ink,1.8)
   oval(0,0,16.5,16.5,rgrad(-5,-6,2,18,'#ffc2df','#f759a3','#a6266b'),'#ffffff',2.6)
   oval(-6,-6,4.5,2.5,'#ffffffcc',null,0,-.6)
   heart(0,1,.56)
  }
  if(k==='apple'){
   oval(0,0,16.5,16,rgrad(-6,-6,2,18,'#ff9eb0','#f2355b','#9e1538'),ink,2)
   oval(-5,-6,4.2,2.4,'#ffffffaa',null,0,-.5)
   oval(7,-17,9.5,4.2,grad(-21,9,'#b0f566','#429c45'),ink,1.8,-.55)
  }
  if(k==='weapon'){star(0,0,48,'#fff99a88',9,null,t);wand(-6,21,o.id,.3)}
  if(k==='starlight')starlightArt()
 }
 if(k==='friend')carrotScene(o)
 if(k==='bat')wingedFoe(o)
 if(k==='avalanche'&&o.when!==undefined)snowBoulder()
 if(k==='golem')golemArt(o)
 if(k==='guardian')moonKnight(o)
 if(k==='chest')treasure()
 if(k==='switch')beacon()
 if(k==='vent')vent(ventPhase(o))
 if(k==='mushroomPad')mushroomPadArt(o)
 if(k==='updraft')updraftArt(o)
 if(k==='blossom')blossomArt(o)
 if(k==='starRing')starRingArt(o)
 if(k==='icicle'&&o.state!=='respawn')icicleArt(o)
 if(k==='spring'){
  box(-14,-14,28,14,4,grad(-14,14,'#fff8d9','#d6b385'),ink,2.2)
  oval(0,-16,34,13,rgrad(-8,-20,2,36,'#ff9cb5','#f24973','#a62048'),ink,2.6);path('M-10 -13L0 -22L10 -13',null,'white',4.5)
 }
 if(k==='snow'){c.rotate(t*3);oval(0,0,23,23,rgrad(-7,-7,2,25,'#ffffff','#dcf6ff','#78bce6'),'#4b83b8',2.5);star(0,0,18,'#92d9f9',6)}
 if(k==='sign')prop('sign',-50,-107,100,111)
 if(k==='spikes')for(let i=-1;i<=1;i++){at(i*28,0);path('M-14 0L0 -37L14 0Z',hgrad(-14,28,'#ffccd9','#e6759a','#9e3963'),ink,2.4);end()}
 if(k==='gate'||k==='door'){
  let gate=k==='gate'
  box(-64,-203,128,220,[64,64,5,5],gate?grad(-203,220,'#fff3a8','#f5b14c','#c27536'):grad(-203,220,'#b0778c','#73435c'),ink,3.5)
  box(-48,-184,96,194,[48,48,3,3],gate?grad(-167,172,'#b873ff','#ffe4b5','#fffbe0'):grad(-184,194,'#4d2642','#784266'),ink,2.8)
  if(gate){
   glow(0,-105,125,'#ffea965e')
   star(0,-120,38,'#fffba6',5,'#ffbc59')
   for(let i=0;i<8;i++)star(sin(i*47)*30,-(t*54+i*27)%146,6,'white')
  }else for(let j=0;j<o.hp;j++){
   box(-59,-60-j*44,118,32,5,grad(-60-j*44,32,'#db9265','#9e573b'),ink,2.6)
   for(let rx of [-48,48])oval(rx,-44-j*44,3.5,3.5,'#ffdf8a')
  }
 }
 end()
}

function drawGamepad(){
 const ctrls=controls(), r=padRadius()
 const activeSet=new Set(fingers.values())
 // Subtle translucent corner gamepad pods
 const [l1,l2,r1,r2]=ctrls
 c.save()
 // Left D-pad glass dock
 box(l1[0]-r-10,l1[1]-r-10,l2[0]-l1[0]+r*2+20,r*2+20,r+10,'rgba(26,18,48,0.18)','rgba(255,255,255,0.22)',2)
 // Right action-pad glass dock (soft tilted capsule)
 c.save()
 c.translate((r1[0]+r2[0])/2,(r1[1]+r2[1])/2)
 c.rotate(Math.atan2(r2[1]-r1[1],r2[0]-r1[0]))
 const span=Math.hypot(r2[0]-r1[0],r2[1]-r1[1])
 box(-span/2-r-10,-r-10,span+r*2+20,r*2+20,r+10,'rgba(26,18,48,0.18)','rgba(255,255,255,0.22)',2)
 c.restore()

 for(const [x,y,b] of ctrls){
  const on=activeSet.has(b)
  at(x,y,on?.93:1)
  // Soft contrast shadow rim so transparent glass reads over bright snow & dark cave
  oval(0,3,r+2,r+2,'rgba(20,12,38,0.22)')
  const fill=on
   ?(b==='hit'?'rgba(255,224,115,0.42)':b==='jump'?'rgba(135,235,255,0.42)':'rgba(255,255,255,0.36)')
   :(b==='hit'?'rgba(255,220,130,0.16)':b==='jump'?'rgba(160,235,255,0.16)':'rgba(255,255,255,0.14)')
  const rim=on?'rgba(255,255,255,0.88)':'rgba(255,255,255,0.48)'
  oval(0,0,r,r,fill,rim,on?3.5:2.5)
  // Top frosted-glass highlight arc
  c.beginPath();c.arc(0,0,r-6,-Math.PI*.82,-Math.PI*.18)
  c.strokeStyle='rgba(255,255,255,0.34)';c.lineWidth=3;c.stroke()
  if(on)oval(0,0,r+7,r+7,null,'rgba(255,250,210,0.45)',2)
  // Crisp translucent gamepad icon with dark contrast outline
  const iconFill=on?'rgba(255,255,255,0.96)':'rgba(255,255,255,0.84)'
  const iconOut='rgba(44,24,62,0.55)'
  if(b==='hit'){
   star(0,0,r*.54,on?'#ffe978':'rgba(255,234,132,0.85)',5,iconOut)
   star(0,0,r*.24,'rgba(255,255,255,0.92)',5)
  }else if(b==='jump'){
   // Double-chevron wing leap icon
   path('M0 -24L20 -2L10 -2L0 -13L-10 -2L-20 -2ZM0 -3L18 17L9 17L0 7L-9 17L-18 17Z',iconFill,iconOut,2.5)
  }else{
   c.rotate(b==='left'?Math.PI:0)
   path('M-18 -11H2V-22L24 0L2 22V11H-18Z',iconFill,iconOut,2.5)
  }
  end()
 }
 c.restore()
}

function hud(){
 const topY=22+safe.t, leftX=24+safe.l, rightX=W-safe.r
 const y=topY+27, row=W<960?64:0
 const ivory='#fff6d8',gold='#ffd77d',shade='#081421'
 box(0,0,W,y+68,0,grad(0,y+68,'#020a1bc9','#030e1e55','#030e1e00'))
 for(let i=0;i<3;i++)heart(leftX+24+i*40,y,1.08,i>=p.hp)
 gem(leftX+161,y,1.1)
 label(score,leftX+200+8*(String(score).length-1),y+1,26,ivory,shade)
 // Fine gold flourishes frame the level name without hiding the canopy.
 at(W/2,y+row)
 const title=(L+1)+' · '+names[L]
 c.font='bold 24px Georgia, serif'
 c.textAlign='center';c.textBaseline='middle'
 c.shadowColor='#081018';c.shadowBlur=5
 c.strokeStyle='#0a1527aa';c.lineWidth=3
 c.strokeText(title,0,0)
 c.fillStyle=ivory;c.fillText(title,0,0)
 const half=c.measureText(title).width/2
 for(let dir of [-1,1]){
  at(dir*(half+20),0,dir,1)
  path('M7 0L64 -1L8 2Z',hgrad(7,57,gold,'#ffd77d00'))
  star(0,0,10,gold);star(0,0,4,'#ffffe4')
  end()
 }
 end()
 for(let i=0;i<3;i++){
  at(rightX-53-i*71,y)
  oval(0,0,23,23,'#0a1422a8','#ffe2a880',1.5)
  if(i===0){for(let x of [-8,3])box(x,-9,5,18,2,ivory)}
  else if(i===1){
   path('M-12 -4H-7L0 -10V10L-7 4H-12Z',ivory)
   path(sound?'M5 -5Q10 0 5 5M9 -9Q17 0 9 9':'M5 -4L13 4M5 4L13 -4',null,ivory,2.4)
  }else{
   const fs=isFullscreen()
   path(fs?'M-10 -4H-4V-10M10 -4H4V-10M-10 4H-4V10M10 4H4V10':
    'M-10 -4V-10H-4M10 -4V-10H4M-10 4V10H-4M10 4V10H4',null,ivory,2.6)
  }
  end()
 }
 if(touch){
  drawGamepad()
 }else{
  at(W/2,H-42,min(1,W/700))
  box(-318,-23,636,46,23,'#060f1ba6')
  function key(x,w,s){
   box(x,-14,w,28,7,'#10232bcc','#ffe6ab99',1.4)
   label(s,x+w/2,1,16,gold)
  }
  key(-295,30,'←');key(-260,30,'→');label('Идти',-196,1,16,ivory)
  key(-127,92,'Пробел×2');label('Прыжок/Порхание',50,1,16,ivory)
  key(184,30,'↓');label('Магия',254,1,16,ivory)
  end()
 }
 if(p.x>450){
  const d=min(1,(p.x-450)/(finish-450))
  box(W/2-110,y+23+row,220,4,2,'#06101c99')
  box(W/2-110,y+23+row,220*d,4,2,gold)
  star(W/2-110+220*d,y+25+row,8,'#fff6af')
 }
 if(p.star>0){
  const bw=160
  box(W/2-bw/2,y+37+row,bw,7,4,'#442854aa')
  box(W/2-bw/2,y+37+row,bw*(p.star/8),7,4,hgrad(W/2-bw/2,bw,'#ff84b8','#ffe768','#6bffda'))
 }
 if((ttl>0||win)&&(p.y>300||H>1100)){
  const msg=win?'Ура! '+(L===3?'Победа!':'Уровень пройден!'):notice
  c.font='900 22px "Trebuchet MS", Arial, sans-serif'
  const w=c.measureText(msg).width+56
  at(W/2,y+83+row,min(1,(W-35)/w))
  box(-w/2,-24,w,48,24,'#0a1827de','#ffda8999',1.5)
  label(msg,0,1,22,ivory)
  end()
 }
}

function draw(){
 let offset=max((H-720)*.58,(W<960?295:218)-p.y)
 const sx=shake>0?(Math.random()-.5)*shake*26:0
 const sy=shake>0?(Math.random()-.5)*shake*18:0
 at(sx,offset+sy);sky(offset)
 at(-round(cam),0)
 for(let g of lands){
  if(g.key&&!g.key.gone)continue
  if(g.x<cam+W+50&&g.x+g.w>cam-50)ground(g)
  else if(g.image&&(g.x>cam+W+500||g.x+g.w<cam-500))g.image=null
 }
 for(let o of items)if(!o.gone&&o.x>cam-320&&o.x<cam+W+220){
  c.globalAlpha=1-.45*hitRecoil(o);object(o);c.globalAlpha=1
 }
 const hop=dino.bounce>0?sin(dino.bounce/dino.bounceDuration*Math.PI)*dino.bounceDuration*153:0
 const destination=dino.target||dino.fetch
 const flyLeft=destination?destination.x<dino.x:dino.bounce>0||p.dir<0
 at(dino.x,dino.y-hop,flyLeft?-1:1,1)
 if(dino.target||dino.fetch)for(let i=1;i<=3;i++)star(-33-12*i,-14+sin(t*12+i)*6,10-i*2,dino.fetch?'#6affde':'#fff99b')
 buddy(0,0);end()
 heroShadow(p)
 if(p.shield)bubble(p.x,p.y-56)
 if(p.inv<=0||sin(t*30)>-.3)girl(p)
 for(let a of orbs){
  if(a.wave){
   glow(a.x,a.y,52,'#62f8ffbb')
   path('M'+(a.x-24)+' '+(a.y+22)+'L'+a.x+' '+(a.y-28)+'L'+(a.x+24)+' '+(a.y+22)+'Z','#63fff5',ink,3)
   star(a.x,a.y,14,'#ffffff',4,null,t*6)
  }else if(a.small){
   glow(a.x,a.y,36,'#ff87ceaa')
   star(a.x,a.y,16,'#ff77b5',6,ink,t*5);star(a.x,a.y,8,'#fff9b8',4)
  }else{
   glow(a.x,a.y,55,'#ff4979bb')
   star(a.x,a.y,24,'#ed4e67',8,ink,t*3);star(a.x,a.y,15,'#ffef63',5,null,-t*3)
  }
 }
 for(let a of shots){
  const col=a.rainbow?['#ff7eb6','#ffe768','#6bffda'][round(t*24)%3]:a.emerald?'#36ffca':a.chill?'#a8f3ff':'#fff475'
  glow(a.x,a.y,34,col+'77')
  if(a.chill){
   at(a.x,a.y,Math.sign(a.v),1)
   path('M-18 -14Q12 -22 24 0Q12 22 -18 14Q0 0 -18 -14Z','#c7fbff','#4a8fd6',2.5)
   star(4,0,10,'#ffffff',6,null,t*8)
   end()
  }else{
   star(a.x,a.y,a.rainbow?24:21,col,5,'white',t*7)
   star(a.x-22*Math.sign(a.v),a.y,9,'#fffad4')
  }
 }
 let reflection
 for(const [x,b] of water)if(b>cam&&x<cam+W){
  reflection??=reflectScene()
  pond(x,b,reflection)
 }
 for(let a of dust)drawParticle(a)
 end()
 foreground(offset)
 end()
 hud()
}

let last=0,lastPaint=-Infinity
// Don't move the player or enemies before their artwork is visible.
function startFrame(ms){
 const cast=['hero','rig','wings','gear','companions','critters','sentries','bosses']
 const pending=cast.some(id=>!document.images[id].complete)
 if(pending||cast.some(id=>!document.images[id].naturalWidth)){
  box(0,0,W,H,0,grad(0,H,'#163a3c','#091927'))
  star(W/2,H/2-36,22,'#ffde84',5,null,ms*.001)
  label(pending?'Загрузка…':'Не удалось загрузить героев. Обновите страницу.',W/2,H/2+20,21,'#fff6d8')
  if(pending)requestAnimationFrame(startFrame)
  return
 }
 last=ms
 frame(ms)
}
function frame(ms){
 let dt=min(.08,(ms-last)/1000);last=ms
 if(!paused){
  while(dt>0&&!paused){let s=min(dt,1/90);update(s);dt-=s}
  updateMusic()
  if(t>=nextSave)saveProgress()
  const interval=1000/(smooth?60:30)
  if(ms-lastPaint>=interval-1){
   draw()
   lastPaint=ms-lastPaint>=interval*2?ms:lastPaint+interval
  }
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(startFrame)
