// Run the same physics as the browser with a fixed step and no rendering.
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

const noop=()=>{}
const canvas={getContext:()=>({setTransform:noop})}
const legacy=JSON.stringify({level:2,score:128})
const stored=new Map([['kira.progress.v1',legacy],['kira.unlocked','3']])
const context={
 assert,console,innerWidth:1280,innerHeight:720,devicePixelRatio:1,
 addEventListener:noop,requestAnimationFrame:noop,matchMedia:()=>({matches:false}),
 window:{},localStorage:{getItem:k=>stored.get(k),setItem:(k,v)=>stored.set(k,v)},
 document:{querySelector:()=>canvas,addEventListener:noop}
}
const scripts=['art','world','levels','game'].map(name=>readFileSync(name+'.js','utf8'))
runInNewContext([...scripts, ';('+playtest.toString()+')()'].join('\n'),context)

assert.equal(stored.get('kira.progress.v1'),legacy)

function playtest(){
 assert.equal(L,2)
 assert.equal(unlocked,3)
 assert.equal(p.x,246)
 const tick=(n=1)=>{for(let i=0;i<n;i++)update(1/90)}
 const find=kind=>items.find(o=>o.kind===kind)
 const reload=()=>{
  saveProgress()
  const before=[L,p.x,p.y,p.hp,p.weapon,score,p.shield,t]
  assert(restoreProgress())
  assert.deepEqual([L,p.x,p.y,p.hp,p.weapon,score,p.shield,t],before)
 }
 // A tap may end before a frame has run.
 bufferAction('jump')
 bufferAction('hit')
 tick()
 assert(p.u<0&&shots.length===1)

 // Double-jump fairy flutter in mid-air
 tick(24)
 assert(!p.floor&&p.jumps===1)
 bufferAction('jump')
 tick()
 assert(p.u<-500&&p.flutter>0&&p.jumps===0)

 // Animation follows distance across different time steps, even while casting.
 const beforeMotionTests=t
 for(const hz of [90,120]){
  stage(0)
  keys.add('ArrowRight')
  bufferAction('hit')
  for(let i=0;i<hz/5;i++)update(1/hz)
  assert(p.swing>0&&p.motion.run>.95)
  assert(Math.abs(p.motion.stride-(p.x-246)/80)<1e-8)
  const stride=p.motion.stride
  bufferAction('jump')
  tick(15)
  assert(p.motion.air>.95&&p.motion.rise>.5)
  assert.equal(p.motion.stride,stride)
  keys.clear()
  tick(55)
  assert(p.motion.rise<0)
  tick(25)
  assert(p.floor&&p.motion.impact>.9&&p.motion.land<.18)
  tick(25)
  assert(p.motion.run<.01&&p.motion.air<.01)
 }

 // Swooping and rolling return to patrol without jumping across the screen.
 for(const kind of ['bat','beetle']){
  stage(1)
  const foe=find(kind)
  p.x=foe.start-145
  p.inv=dino.cool=5
  tick()
  assert(foe.swoop>0||foe.charge>0)
  for(let i=0;i<190;i++){
   const {x,y}=foe
   if(i===130)foe.chill=.3
   tick()
   assert(Math.hypot(foe.x-x,foe.y-y)<10)
  }
 }

 // Camera motion shifts the middle layer without moving the local wind
 // or waves. The same tree keeps its index as tiles scroll off screen.
 stage(0)
 const sample=()=>[breeze(720),wave(720)]
 const windAndWater=sample()
 const tree=()=>{
  let position
  band(.42,1710,-156,365,(x,i)=>{if(i===1)position=x})
  return position
 }
 const start=tree()
 cam+=100
 assert.equal(tree(),start-42)
 assert.deepEqual(sample(),windAndWater)
 Object.assign(p,{x:805,y:590,u:300,floor:false})
 tick()
 assert(p.wet&&p.splash.x===805&&p.splash.time===t)
 const entry=p.splash
 tick(10)
 assert.equal(p.splash,entry)
 assert.notDeepEqual(sample(),windAndWater)
 bufferAction('jump')
 tick()
 assert(!p.wet&&p.splash.time>entry.time)

 t=beforeMotionTests
 // Distinct weapon magic patterns + Starlight rainbow triple shot
 stage(0)
 keys.clear()
 p.weapon=1;p.cd=0;bufferAction('hit');tick()
 assert.equal(shots.length,2)
 assert(shots.every(s=>s.emerald&&s.wave))
 shots=[]
 p.weapon=2;p.cd=0;bufferAction('hit');tick()
 assert.equal(shots.length,1)
 assert(shots[0].chill&&shots[0].pierce)
 shots=[]
 p.star=6;p.cd=0;bufferAction('hit');tick()
 assert.equal(shots.length,3)
 assert(shots.every(s=>s.rainbow))

 // Level 0: orchard apple, mushroom pad, updraft, blossom, starRing
 stage(0)
 const apple=find('apple')
 Object.assign(p,{x:apple.x,y:apple.y+28})
 tick()
 assert(apple.gone)
 reload()
 assert.equal(orchardTime,apple.when)

 const pad=find('mushroomPad')
 Object.assign(p,{x:pad.x,y:pad.y-2,u:50,floor:false})
 tick()
 assert(p.u<-850&&pad.boing>0)

 const wind=find('updraft')
 Object.assign(p,{x:wind.x,y:wind.y-30,u:0,floor:false})
 tick(10)
 assert(p.u<0&&p.y<wind.y-30)

 const blos=find('blossom')
 const scoreBeforeBlos=score
 Object.assign(p,{x:blos.x,y:blos.y})
 tick()
 assert(blos.open!==undefined&&score>=scoreBeforeBlos+3)
 reload()
 assert.equal(items.find(o=>o.kind==='blossom').open,blos.open)

 const ring=find('starRing')
 const scoreBeforeRing=score
 Object.assign(p,{x:ring.x,y:ring.y+45})
 tick()
 assert(ring.gone&&score>=scoreBeforeRing+5)

 // Common mechanics across all 4 levels
 for(let level=0;level<4;level++){
  stage(level)
  keys.clear()
  const deck=lands.find(g=>g.ride)
  Object.assign(p,{x:deck.x+90,y:deck.y,deck})
  tick(83)
  reload()
  tick(134)
  assert(p.deck?.ride)
  assert(abs(p.x-p.deck.x-90)<.01)
  assert.equal(p.y,p.deck.y)
  const key=find('switch')
  if(key){
   Object.assign(p,{x:key.x-152,y:key.y+50,deck:null})
   keys.add('ArrowDown')
   tick(36)
   assert(key.gone)
   reload()
   assert(lands.filter(g=>g.key?.gone).length===4)
  }
  const chest=find('chest')
  Object.assign(p,{x:chest.x,y:chest.y,inv:0,deck:null})
  tick()
  assert(chest.gone&&p.shield)
  reload()
  p.inv=0
  damage()
  assert(!p.shield&&p.hp===3)
 }

 // Level 1: sinking rune platforms & Crystal Golem mini-boss
 stage(1)
 keys.clear()
 const cr=lands.find(g=>g.crumble)
 Object.assign(p,{x:cr.x+60,y:cr.y,u:0,floor:true,deck:cr})
 tick(110)
 assert(cr.crumble.gone)
 tick(210)
 assert(!cr.crumble.gone)

 const golem=find('golem')
 Object.assign(p,{x:golem.x-180,y:golem.y,weapon:2,deck:null})
 tick(240)
 assert(orbs.some(o=>o.wave))
 keys.add('ArrowDown')
 tick(240)
 assert(golem.gone)

 // Level 2: slippery ice, falling icicle, and avalanche
 stage(2)
 keys.clear()
 const iceBank=lands.find(g=>g.ice)
 Object.assign(p,{x:iceBank.x+100,y:iceBank.y,u:0,floor:true,vx:0})
 keys.add('ArrowRight')
 tick(45)
 keys.clear()
 tick(5)
 assert(p.onIce&&p.vx>40)

 const ici=find('icicle')
 Object.assign(p,{x:ici.x,y:525,inv:5})
 tick(10)
 assert.equal(ici.state,'shake')
 tick(55)
 assert(ici.state==='fall'||ici.state==='respawn')

 keys.clear()
 p.x=find('avalanche').start+251
 p.y=find('avalanche').y
 tick(44)
 const rockX=find('avalanche').x
 reload()
 assert.equal(find('avalanche').x,rockX)
 tick(350)
 assert(find('avalanche').gone)

 // Level 3: Moon Guardian 2-phase boss
 stage(3)
 keys.clear()
 p.x=find('guardian').x-176
 p.y=find('guardian').y
 p.weapon=2
 tick(255)
 assert(orbs.length>=1)
 assert(p.x<find('guardian').x)
 keys.add('ArrowDown')
 tick(320)
 assert(find('guardian').gone)

 // Phone landscape transparent gamepad controls & multi-touch verification
 innerWidth=844;innerHeight=390;touch=true;resize()
 const ctrls=controls()
 assert.equal(ctrls.length,4)
 const [leftB,rightB,hitB,jumpB]=ctrls
 assert(leftB[0]<W*.3&&rightB[0]<W*.4&&leftB[1]>H*.7&&rightB[1]>H*.7)
 assert(hitB[0]>W*.6&&jumpB[0]>W*.7&&hitB[1]>H*.65&&jumpB[1]>H*.6)
 // Simulate simultaneous multi-touch: left thumb on Right + right thumb on Jump
 fingers.clear()
 pointer({type:'pointerdown',pointerType:'touch',pointerId:1,clientX:rightB[0]*innerWidth/W,clientY:rightB[1]*innerHeight/H})
 pointer({type:'pointerdown',pointerType:'touch',pointerId:2,clientX:jumpB[0]*innerWidth/W,clientY:jumpB[1]*innerHeight/H})
 assert.equal(fingers.get(1),'right')
 assert.equal(fingers.get(2),'jump')
 fingers.clear();touch=false;innerWidth=1280;innerHeight=720;resize()

 // Full playthrough of all 4 levels
 for(let level=0;level<4;level++){
  stage(level)
  keys.clear()
  keys.add('ArrowRight')
  keys.add('Space')
  keys.add('ArrowDown')
  let steps=0
  while(!win&&steps++<90*160)tick()
  assert(win,'Stuck on level '+(level+1)+' at '+p.x)
  assert(items.every(o=>!['guardian','golem','door'].includes(o.kind)||o.gone))
  reload()
  console.log('Level',level+1,'completed in',round(steps/90),'seconds')
 }
}
