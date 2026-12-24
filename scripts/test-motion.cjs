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

const patrol=map.create()
const step=(ms,extra={})=>patrol.select({x:7,y:4,action:'巡村拾荒',...extra},ms)
assert.equal(step(0).pose,'walk')
assert.equal(step(100).dog,true)
assert.equal(step(200,{moving:false}).pose,'idle')
assert.equal(step(300,{picking:true,arrived:true}).pose,'pick')
assert.equal(step(1500,{picking:true,arrived:true}).frame,24)
assert.equal(step(1600,{picking:true,arrived:true,pickId:2}).frame,0)
assert.equal(step(1700,{y:5,picking:true}).pose,'walk')
for(const [action,site,pose] of [['拆解废品','工坊','take-apart'],['整理图纸','工坊','draft'],['工坊试制','工坊','invent'],['摆摊营业','摊位','sell'],['睡觉','家','sleep']]){
 const actor=map.create()
 const f=(t,data)=>actor.select({x:2,y:4,action,site,arrived:true,...data},t).pose
 assert.equal(f(0,{site:'街道'}),'idle')
 assert.equal(f(300),'idle')
 assert.equal(f(450),pose)
 assert.equal(f(500,{remainingPath:[1]}),'walk')
 assert.equal(f(600,{x:3}),'walk')
 assert.equal(f(800,{x:3,action:'未知'}),'idle')
}
console.log('Chinese patrol, pickup, dog, station and departure OK')

const v=map.create(),state={x:1,y:4,site:'工作台',arrived:true,action:'组装第三只手'}
v.select(state,0)
assert.equal(v.select(state,200).pose,'third')
assert.equal(v.select({...state,inTransit:true},210).pose,'walk')
assert.equal(v.select({...state,x:2},220).pose,'walk')
assert.equal(v.select({...state,action:'拆解提灯',x:2},410).pose,'take-apart')
assert.equal(v.select({...state,x:2,action:'开摊售卖',site:'road'},420).pose,'idle')

assert.equal(v.select({...state,x:2,action:'开摊售卖',site:'road'},620).pose,'idle')
