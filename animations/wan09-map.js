// One instance per resident. x/y are foot coordinates in world space.
(function(root){
  const script = typeof document !== 'undefined' && document.currentScript
  const base = script && script.src ? new URL('.',script.src).href : './animations/'
  const poses = {
    walk:['walk.png',32,192,216], pick:['pick.png',48,192,216],
    idle:['idle.gif',1], inside:['inside.webp',32,160,180],
    invent:['invent.webp',48,288,240], draft:['draft.webp',40,288,240],
    sell:['sell.webp',48,288,240], salvage:['salvage.webp',48,288,240],
    'take-apart':['take-apart.webp',72,288,192], store:['store.webp',48,288,240],
    eat:['eat.webp',40,288,240], sleep:['sleep.webp',48,288,240],
    buy:['buy.webp',40,288,240], pup:['pup.webp',32,168,112]
  }
  const aliases = {
    巡村拾荒:'patrol',巡村收集:'patrol',拾荒:'patrol',推车巡村:'patrol',推车行走:'walk',
    弯腰捡东西:'pick',捡东西:'pick',捡拾:'pick',拆解废品:'take-apart',废品拆解:'take-apart',
    整理图纸:'draft',工坊试制:'invent',摆摊营业:'sell',
    组装:'invent',制作:'invent',研究:'draft',早餐:'eat',买早餐:'buy',入库:'store',craft:'invent',research:'draft',design:'draft',dismantle:'take-apart',
    pickup:'pick',collect:'pick',breakfast:'eat',selling:'sell',发明:'invent',拆解:'take-apart',
    售卖:'sell',摆摊:'sell',拾取:'pick',弯腰拾取:'pick',画图:'draft',睡觉:'sleep',吃饭:'eat'}
  const sites = {invent:['workshop'],draft:['workshop'],'take-apart':['workshop'],
    salvage:['workshop'],store:['workshop','storage'],sell:['stall'],eat:['cafe','home'],sleep:['home'],buy:['cafe']}
  const locations={工坊:'workshop',万奶奶工坊:'workshop',家:'home',摊位:'stall',发明摊:'stall',食堂:'cafe',早餐店:'cafe',失味食堂:'cafe',仓库:'storage'}
  const travel = new Set(['walk','moving','walking','travel','return','patrol','行走','巡村','回家','移动'])
  function create(options={}){
    let previousPick,last,stillSince=0,start=0,pose='',face=1,previousTime=-1
    const cache={}
    function select(s,t){
      if(!Number.isFinite(t)||!Number.isFinite(s.x)||!Number.isFinite(s.y))throw Error('Expected finite world x, y and simulation milliseconds')
      const dx=last?s.x-last.x:0, dy=last?s.y-last.y:0
      const raw=String(s.action||s.task||'idle').trim().toLowerCase()
      const key=Object.hasOwn(aliases,raw)?aliases[raw]:raw
      const site=Object.hasOwn(locations,s.site)?locations[s.site]:s.site
      const patrol=key==='patrol'||key==='巡村'
      const picking=s.picking===true||key==='pick'
      // A patrol label alone implies travel. An explicit stop may start pickup.
      const moving=!!(s.moving||s.isMoving||s.remainingPath?.length||s.path?.length||dx||dy||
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
      const frame=pose==='pick'?Math.min(47,Math.floor(elapsed*48/Math.max(1,s.pickDurationMs||2400))):Math.floor(elapsed/(pose==='walk'?50:60))%count
      return {pose,frame,face,moving,dog:s.dog??(patrol||picking||s.task==='patrol'||s.task==='巡村拾荒')}
    }
    function load(k){
      if(!cache[k]){let im=new Image();cache[k]=im;im.src=(options.base||base)+poses[k][0]}
      return cache[k]
    }
    function draw(ctx,s,t){
      const a=select(s,t),height=s.height||56
      function render(key,f,x,y,h){
        const im=load(key)
        if(!im.naturalWidth)return false
        const [file,n,w=im.naturalWidth,v=im.naturalHeight]=poses[key]
        ctx.save();ctx.translate(x,y);ctx.scale(a.face*h/v,h/v)
        ctx.drawImage(im,(f%8)*w,Math.floor(f/8)*v,w,v,-w/2,key==='walk'||key==='pick'?-206:-v,w,v)
        ctx.restore();return true
      }
      const x=s.screenX??s.x,y=s.screenY??s.y
      if(!render(a.pose,a.frame,x,y,height))render('idle',0,x,y,height)
      if(a.dog===true)render('pup',Math.floor(t/50)%32,x-a.face*height*.82,y+height*.06,height*.39)
      return a
    }
    return {select,draw,preload:(keys=['idle','walk','pick','inside'])=>Promise.all(keys.map(k=>load(k).decode()))}
  }
  const api={create,poses,sites}
  if(typeof module!=='undefined'&&module.exports)module.exports=api
  else root.Wan09Map=api
})(globalThis)
