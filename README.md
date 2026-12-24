> **合并地图请先看这里**　使用 [wan09-map.js](animations/wan09-map.js) 接管人物绘制，替换原来的角色贴图逻辑。行走只用 walk.png（推车）或 inside.webp（空手）。工作图包含桌子，不能随角色移动。详见 [调用示例](docs/integration.md)。下载并解压后打开 [动作检查页](animations/map-test.html)。

# 发明家 · 万巧玲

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
