const a=require('node:assert/strict'),w=require('../character.json'),e=require('./wan09-effects.js')
a.equal(e.speed(0),.75);a.equal(e.speed(12),.6)
a.deepEqual(e.salvage(w,'捣蛋鬼礼包'),{mechanical:10,rare:2})
a.equal(e.salvage(w,'提灯').mechanical,1)
a.equal(e.salvage(w,'面包'),null)
const r=w.recipes.find(i=>i.id==='wan09.work')
let n=r.cooking.uses
for(let j=0;j<20;j++){
 const b=e.startBatch(r,n,0,1);a.equal(b.minutes,24);a.equal(b.portions,4);n-=b.uses
}
a.equal(n,0);a.equal(e.startBatch(r,n,0,1).minutes,30)
a.equal(e.startBatch(r,3,50,1),null);a.equal(e.startBatch(r,3,42,0),null)
console.log('Speed, salvage and cooking OK')