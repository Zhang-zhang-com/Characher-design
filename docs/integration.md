> **多人地图先读 [AGENTS.md](../AGENTS.md)**，包含《失味食堂》中文状态、拾取与到站规则。下例假定机械狗由宿主绘制。

# 地图动作接入 · 先判断位移，再判断职业动作

保留 animations 文件夹。普通网页在主脚本前加载下面的脚本，实例只建一次。每帧清空上一帧人物图层，替换原来的万奶奶绘制调用，不要叠加旧贴图。若宿主已绘制机械狗，保持 dog 为 false。

```html
<script src="./animations/wan09-map.js"></script>
<script>
const granny = Wan09Map.create()
granny.preload()
// 由宿主在渲染循环调用。simMs 是暂停时停止增长的模拟毫秒数。
function drawWan(ctx, actor, simMs) {
  return granny.draw(ctx, {
    x: actor.x, y: actor.y, // 当前插值后的世界脚底坐标，不能用目标点
    screenX: actor.screenX, screenY: actor.screenY, // 可选的屏幕坐标
    moving: actor.moving, path: actor.remainingPath,
    cart: actor.hasCart !== false, dog: false,
    action: actor.action, site: actor.currentSite, arrived: actor.arrived,
    height: 56
  }, simMs)
}
</script>
```

- 位移、moving 或剩余路径任一成立，立即切到走路。即使任务仍为 sell、craft 也要走路。不要把完整历史路线当剩余路径。
- 停步拾取传 pick，原地播放一次。走开立即中止。机械狗可用 dog: true 跟随。
- 到站必须传 arrived: true，且脚底坐标稳定 150 毫秒。site 是实际所在位置。workshop 对应 craft、research、dismantle，stall 对应 sell，home 对应 sleep，cafe 对应 buy。离开立即清除 arrived。无有效地点时显示无桌待机。
- 如果引擎自己处理贴图，改用 granny.select(actor,simMs) 读取 pose、frame 和 face，按 Wan09Map.poses 的文件、帧数、宽和高切图，每行 8 帧。idle.gif 用整图。不要将整组工作台挂在人物父节点上。
- 测试命令为 node scripts/test-motion.cjs。检查页刻意在去摊位和离开时保留 sell 任务，用来复现错误的动作优先级。

# 角色协作与事件

先读 character.json 和 interactions.json，再按需加载动画。actorId 固定为 wan09。其他角色用职业名映射到各自的 ID，勿把名字当唯一编号。

## 角色判断

万奶奶通常先观察，再动手试。见到困难可以记入灵感簿。对方明确提出需求才接单，不能见面就扣款。角色倾向由社区引擎接入，以下是触发建议。

|角色|情境|万奶奶的反应|
|---|---|---|
|厨师|忙着称料又腾不出手|先观察操作习惯，问清夹具尺寸，再提议试用第三只手。失去味觉不会因装备恢复。|
|教皇|万奶奶突发不适|暂停当日工作，亮歇业牌，发出胸针求助。收到响应后才结算帮助。|
|小偷|确认失窃|先核对缺失数量并报失，不靠身份认定偷窃。归还时核对原事件，收回实物，保留此前的信任损失。|
|鸟人|飞行时短程负重吃力|先问飞行需求，提出定制。只给具备飞行能力的鸟人使用。小推车坏了请他维修。|
|牧人|准备安排播种|问清农田情况，提供天气预报蛙。买粮食另行结算。|
|捣蛋鬼|干扰工作|有胶带先抵消一次，否则暂停一小时。发现礼包后单独拾取，不重复发料。|
|杂货铺老板|店里留下废包装|确认主人同意再装车，顺便购买需要的日用品。|
|执法官|已登记的失物找回|对照失物编号，只收实际找回的数量。|
|规划师|回收点或道路调整|按慢速推车重新计算返程时间，优先保证能回到摊位。|
|音乐剧演员|演出结束有退役道具|先询问哪些可以拆，记下下一场需要的道具。|

## 结算约定

- 世界时钟用分钟。一天 1440 分钟，每 60 分钟结算一个时步。按单人演示，05 点买早饭，06 点巡村。回家后仍用地图视角。
- 提议事件字段为 eventId、minute、type、actorId、targetId、itemId、quantity、unitPrice、sourceEventId。事件类型可用 sale、theft、return、helpReceived。后续退还关联原事件。
- 主引擎确认到场、营业、库存、买方容量和余额后，原子转账交货。重复 eventId 不再结算。普通交易与定制交付只选一个好感增量。deltas 中 affinity 指与对方的好感变化，mood 指万奶奶心情变化。
- 失窃成功才从失主移入小偷库存，不产生营业收入。归还数量不能超过尚未找回的数量。触发防盗且未失窃时，不能扣失窃好感。
- 举例，厨师买走一双偷懒鞋垫，厨师余额减 8，万奶奶余额加 8，货架减 1。穿戴者步速乘 1.2，五天到期。相同回执重放不重复加速。
- 螺丝是随行机械狗，拾取共用推车上限。动画资源相对 animations/ 解析，步行和拾取每行 8 帧，编号从 0 开始，拾取第 24 帧触地。indoor 是兼容旧版的动画配置字段，读取 frames 可得帧数、帧宽、帧高。
