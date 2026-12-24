# 发明家万巧玲 · 给接入多人地图的 AI

角色 ID 为 wan09。请保留宿主原来的地图、镜头、时钟和其他居民。只替换万巧玲的绘制函数，删除或禁用旧的重复绘制。先确认能读取本版 animations/wan09-map.js。只有 JSON 或演示页导出的存档时，请补齐仓库 animations 目录。

## 最小接入

1. 复制整个 animations 文件夹。普通网页在主脚本前引入 `<script src="./animations/wan09-map.js"></script>`。不要把单人演示作为第二个模拟器启动。
2. 每个角色只建一次实例。每次重绘先清除旧人物层。在宿主原本画万奶奶的位置调用下方函数。宿主将路径、地点和动作映射到下方字段。
3. 任务说明可以一直写“巡村拾荒”。真正停下捡东西时，另传一次持续的拾取状态。不能通过废品数量反推她正在弯腰。

```js
const wan = Wan09Map.create()
wan.preload().catch(console.error)
function drawInventor(ctx, npc, simMs) {
  const picking = npc.phase === 'pickup'
  return wan.draw(ctx, {
    x: npc.x, y: npc.y, // 当前世界脚底坐标，移动时逐帧插值
    screenX: npc.screenX, screenY: npc.screenY, // 画布已有相机变换时省略
    task: npc.task, // 巡村时统一为 patrol
    action: picking ? 'pick' : npc.task,
    moving: npc.moving, remainingPath: npc.remainingPath,
    site: npc.currentSite, arrived: npc.arrived,
    pickId: npc.pickId, pickDurationMs: 2400,
    cart: true, dog: npc.task === 'patrol' || npc.task === '巡村拾荒',
    height: 56
  }, simMs)
}
```

simMs 用连续递增的动画毫秒数，暂停冻结。每帧调用一次 draw，返回 pose、frame、face、moving、dog。自绘引擎只调用 select，勿在同一帧又 select 又 draw。宿主已画机械狗时设 dog 为 false。离开房间时继续用村落地图。

## 动作对照

| 画面或任务 | action | 当前位置 site | 应显示 |
|---|---|---|---|
| 赶路、回家、去工坊、离摊 | 任意，moving 为 true | 任意 | walk 推车，cart 为 false 时 inside 空手 |
| 巡村拾荒 | patrol | road | walk 与机械狗螺丝 |
| 停下弯腰 | pick | 拾取点 | pick，一次 48 帧 |
| 拆解废品 | dismantle | workshop | take-apart |
| 整理图纸 | research 或 design | workshop | draft |
| 工坊试制 | craft | workshop | invent |
| 零件入库 | store | storage 或 workshop | store |
| 摆摊营业 | sell | stall | sell |
| 买早餐 | buy | cafe | buy |
| 吃饭 | eat | cafe 或 home | eat |
| 睡觉 | sleep | home | sleep |
| 未知动作或地点不符且已停步 | idle | 任意 | idle |

- **移动优先。** 世界坐标变化、moving 为 true 或剩余路径非空，都优先走路。剩余路径只含当前路段尚未经过的点。离站当帧设置 arrived 为 false。镜头平移只改屏幕坐标。
- **拾取要停步。** 清空当前路段，moving 为 false、arrived 为 true，持续传 pick 至结束。每件换新 pickId，第 24 帧触地，宿主按事件 ID 只入账一次。结束再恢复巡村路径。collect 是单次拾取的别名。salvage 是带桌子的工坊动作，禁止用于户外巡村。
- **到站才工作。** site 取当前实际地点，不能提前传目的地。arrived 为 true 且原地稳定 150 毫秒后才显示工作台、摊位或床。若宿主地图已有家具，可原地传 idle 并用气泡说明工作。不可把带家具的工作图作为默认头像或加载失败时的替代图。
- **日程与交互。** 读 [人物小传](docs/story.md)、[角色参数](character.json)、[互动条件](interactions.json) 和 [事件结算](docs/integration.md)。按实际到场、库存与人物关系决定互动。交易、失窃、拾取由宿主结算一次，渲染函数不改钱和库存。

## 合并验收

运行 `node scripts/check.cjs` 和 `node scripts/test-motion.cjs`。解压后打开 animations/map-test.html 对照。最后在**合并后的地图**跑一天，检查以下场景，记录实际 pose 和地点。

1. 06–10 点巡村，林地至河岸有推车和一只狗。停下弯腰，起步后恢复推车。
2. 10 点仍在路上时即使任务切成拆解也应 walk。到达工坊才出现桌子。
3. 营业时原地 sell。离开摊位第一帧即切走路。22 点回家途中不带床。
4. 未加载、未知动作、缺地点时不出现家具。若 pose 已是 walk 仍出现桌子，检查旧人物层是否重复绘制或未清除。

交付时说明测试过的宿主页面和版本。仅通过角色包测试时，请标记“宿主待验证”。
