// One instance per resident. x/y are foot coordinates in world space.
(function(root){
  const script = typeof document !== 'undefined' && document.currentScript
  const base = script && script.src ? new URL('.',script.src).href : './animations/'
  const rows=["idle","walk","pick","inside","invent","draft","sell","take-apart","store","eat","sleep","buy","pup","third","salvage","pet"]
  const poses = Object.fromEntries(rows.map((k,i)=>[k,['wan-v8.png',k==='pick'?48:8,96,72,i]]))
  const aliases = {
    '推车回家':'return','去食堂买早饭':'walk','在摊边吃饭':'eat','画发明草图':'draft','分类零件':'store','开摊售卖':'sell','拆解旧物':'take-apart','组装第三只手':'third',
    巡村拾荒:'patrol',巡村收集:'patrol',拾荒:'patrol',推车巡村:'patrol',推车行走:'walk',
    弯腰捡东西:'pick',捡东西:'pick',捡拾:'pick',拆解废品:'take-apart',废品拆解:'take-apart',
    整理图纸:'draft',工坊试制:'invent',摆摊营业:'sell',
    组装:'invent',制作:'invent',研究:'draft',早餐:'eat',买早餐:'buy',入库:'store',craft:'invent',research:'draft',design:'draft',dismantle:'take-apart',
    pickup:'pick',collect:'pick',breakfast:'eat',selling:'sell',发明:'invent',拆解:'take-apart',
    售卖:'sell',摆摊:'sell',拾取:'pick',弯腰拾取:'pick',画图:'draft',睡觉:'sleep',吃饭:'eat'}
  const sites = {third:['workshop'],invent:['workshop'],draft:['workshop'],'take-apart':['workshop'],
    salvage:['workshop'],store:['workshop','storage'],sell:['stall'],eat:['cafe','home'],sleep:['home'],buy:['cafe']}
  const locations={万奶奶家:'home',零件仓:'storage',工作台:'workshop',工坊:'workshop',万奶奶工坊:'workshop',家:'home',摊位:'stall',发明摊:'stall',食堂:'cafe',早餐店:'cafe',失味食堂:'cafe',仓库:'storage'}
  const travel = new Set(['walk','moving','walking','travel','return','patrol','行走','巡村','回家','移动'])
  function create(options={}){
    let previousPick,last,stillSince=0,start=0,pose='',face=1,previousTime=-1
    const cache={}
    function select(s,t){
      if(!Number.isFinite(t)||!Number.isFinite(s.x)||!Number.isFinite(s.y))throw Error('Expected finite world x, y and simulation milliseconds')
      const dx=last?s.x-last.x:0, dy=last?s.y-last.y:0
      const raw=String(s.action||s.task||'idle').trim().toLowerCase()
      let key=Object.hasOwn(aliases,raw)?aliases[raw]:raw
      if(/^拆解.+/.test(key))key='take-apart'
      if(/^组装.+/.test(key))key='invent'
      if(key==='invent'&&s.productId==='wan09.work')key='third'
      const site=Object.hasOwn(locations,s.site)?locations[s.site]:s.site
      const patrol=key==='patrol'||key==='巡村'
      const picking=s.picking===true||key==='pick'
      // A patrol label alone implies travel. An explicit stop may start pickup.
      const moving=!!(s.inTransit||s.moving||s.isMoving||s.remainingPath?.length||s.path?.length||dx||dy||
        (!picking&&travel.has(key)&&(!patrol||s.moving!==false&&s.isMoving!==false&&s.arrived!==true)))
      if(!last||moving||t<previousTime||site!==last.site||s.arrived!==true||!last.arrived)stillSince=t
      if(dx)face=Math.sign(dx);else if(s.facing===-1||s.facing===1)face=s.facing
      last={x:s.x,y:s.y,site,arrived:s.arrived===true};previousTime=t
      let next='idle'
      if(moving)next=s.cart===false?'inside':'walk'
      else if(picking&&s.arrived!==false)next='pick'
      else if(s.arrived===true&&t-stillSince>=150&&Object.hasOwn(sites,key)&&sites[key].includes(site))next=key
      if(pose!==next||t<start||next==='pick'&&s.pickId!==previousPick){pose=next;start=t}
      previousPick=s.pickId
      const count=poses[pose][1],elapsed=t-start
      const frame=pose==='pick'?Math.min(47,Math.floor(elapsed*48/Math.max(1,s.pickDurationMs||2400))):Math.floor(elapsed/(pose==='walk'?75:110))%count
      return {pose,frame,face,moving,dog:s.dog??(patrol||picking||s.task==='patrol'||s.task==='巡村拾荒')}
    }
    function load(){
      if(!cache.sheet){const im=new Image();im.src=(options.base||base)+'wan-v8.png';cache.sheet=im}
      return cache.sheet
    }
    function draw(ctx,s,t){
      const a=select(s,t),im=load()
      if(!im.naturalWidth)return a
      const scale=(s.height||46)/46,x=s.screenX??s.x,y=s.screenY??s.y
      function render(key,f,dx,dy,face){
        ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(dx,dy);ctx.scale(scale*face,scale)
        ctx.drawImage(im,96*f,72*poses[key][4],96,72,-48,-56,96,72)
        ctx.restore()
      }
      const f=a.pose==='pick'?Math.floor(a.frame/6):a.frame
      render(a.pose,f,x,y,sites[a.pose]?1:a.face)
      if(a.dog&&a.pose!=='sleep')render('pup',Math.floor(t/75)%8,x-a.face*40*scale,y+6*scale,a.face)
      return a
    }
    return {select,draw,preload:()=>load().decode()}
  }
  const api={create,poses,sites}
  if(typeof module!=='undefined'&&module.exports)module.exports=api
  else root.Wan09Map=api
})(globalThis)
