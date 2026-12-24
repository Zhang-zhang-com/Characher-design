const assert=require('node:assert/strict'),map=require('../animations/wan09-map.js')
for(const [action,sites] of Object.entries(map.sites)){
 const a=map.create()
 const s={x:0,y:10,action,site:sites[0],arrived:true}
 assert.equal(a.select(s,0).pose,'idle')
 assert.equal(a.select(s,200).pose,action)
 for(let x=1;x<=100;x++)assert.equal(a.select({...s,x},200+x*16).pose,'walk')
 assert.equal(a.select({...s,x:100,arrived:false},2200).pose,'idle')
 assert.equal(a.select({...s,x:100,site:'road'},2400).pose,'idle')
 assert.equal(a.select({...s,x:100,moving:true,cart:false},2600).pose,'inside')
 assert.equal(a.select({...s,x:100,path:[[11,12]]},2700).pose,'walk')
}
let a=map.create(),p={x:12,y:5,action:'pick'}
assert.equal(a.select(p,1).pose,'pick')
assert.equal(a.select(p,1201).frame,24)
assert.equal(a.select(p,3000).frame,47)
assert.equal(a.select({...p,y:6},3100).pose,'walk')
console.log('Motion priority, locations and pickup OK')
