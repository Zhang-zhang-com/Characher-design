# 发明家 · 万巧玲

**多人地图接入请先读 [AGENTS.md](AGENTS.md)。** 合并请下载本仓库最新版，单人演示的导出包只用于素材与存档。只导入 JSON 无法自动切换动画。

### 复制给队友的 AI

> 请读取 https://github.com/Zhang-zhang-com/Characher-design 根目录 AGENTS.md，按文档用 animations/wan09-map.js 替换宿主中 wan09 的旧绘制逻辑。巡村推车带机械狗，停步才弯腰，到工坊再出现桌子。保留宿主地图与其他角色。请在合并页面实测巡村、拾取、到站及离站，并报告结果。

[动作对照与接入示例](AGENTS.md) · [事件结算](docs/integration.md) · [动作检查页（下载后打开）](animations/map-test.html)

过日子跨学科工作坊 · 角色编号 wan09

万巧玲，68 岁。村里的孩子叫她万奶奶。她走得慢，每天却比大多数人先走完一圈村子。推车前头常跑着一只用零件拼起来的机械狗，名叫螺丝。

## 角色文档

- [人物小传](docs/story.md)
- [日程、技能、商品与交互](docs/rules.md)
- [初始参数和配方](character.json)

## 动画与运行

[打开在线演示](https://wan-qiaoling-inventor-09.genial-jelly-2309.chatgpt.site/animations/wan09.html) 或下载并解压项目，双击 [animations/wan09.html](animations/wan09.html)。点击「导出角色参数包」获取独立动作素材和本次存档。

## 合并说明

使用 actorId 匹配角色，按 recipe.id 匹配商品。时间单位为分钟，每 60 分钟结算一次。把路线节点映射到班级地图。交易、失窃和道具效果由社区统一结算。初始参数和导出的运行存档二选一。

在项目根目录运行 node scripts/check.cjs 校验参数。

## 队友与 Agent 接入

1. 读 [角色参数](character.json) 和 [性格及互动规则](interactions.json)，先按条件决定行动。
2. 按 [协作说明](docs/integration.md) 映射角色与世界事件。多人交易和失窃由社区引擎统一处理。
3. [动作素材](animations/) 可按需加载，直接用网页演示时无需单独加载素材。
