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
 stage(0)
 const apple=find('apple')
 Object.assign(p,{x:apple.x,y:apple.y+28})
 tick()
 assert(apple.gone)
 reload()
 assert.equal(orchardTime,apple.when)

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
 stage(2)
 keys.clear()
 p.x=find('avalanche').start+251
 p.y=find('avalanche').y
 tick(44)
 const rockX=find('avalanche').x
 reload()
 assert.equal(find('avalanche').x,rockX)
 tick(350)
 assert(find('avalanche').gone)
 stage(3)
 p.x=find('guardian').x-176
 p.y=find('guardian').y
 p.weapon=2
 tick(255)
 assert.equal(orbs.length,1)
 assert(p.x<find('guardian').x)
 keys.add('ArrowDown')
 tick(294)
 assert(find('guardian').gone)
 for(let level=0;level<4;level++){
  stage(level)
  keys.clear()
  keys.add('ArrowRight')
  keys.add('Space')
  keys.add('ArrowDown')
  let steps=0
  while(!win&&steps++<90*160)tick()
  assert(win,'Stuck on level '+(level+1)+' at '+p.x)
  assert(items.every(o=>!['guardian','door'].includes(o.kind)||o.gone))
  reload()
  console.log('Level',level+1,'completed in',round(steps/90),'seconds')
 }
}
