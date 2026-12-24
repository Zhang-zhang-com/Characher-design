(function(root){
  function speed(load,shoes=false){return (load>=12?0.6:0.75)*(shoes?1.2:1)}
  function salvage(w,name){
    const r=name===w.eventGift.name?w.eventGift:w.scrap.find(s=>s.items.includes(name))
    return r?{mechanical:r.mechanical,rare:r.rare}:null
  }
  function startBatch(recipe,left,stock,pantry){
    if(!Number.isInteger(stock)||stock<0||stock>=50||!(pantry>=1))return null
    const c=recipe.cooking,boost=left>0
    return {minutes:c.normal/(boost?c.multiplier:1),portions:Math.min(c.portions,50-stock),uses:boost?1:0}
  }
  const api={speed,salvage,startBatch}
  if(typeof module!=='undefined'&&module.exports)module.exports=api
  else root.Wan09Effects=api
})(globalThis)