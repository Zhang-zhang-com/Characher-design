# 发明家 · 万巧玲

过日子跨学科工作坊　｜　wan09　｜　V8 像素版

![万巧玲的动作图集](animations/wan-v8.png)

万巧玲，68 岁。每天清早，她带着机械狗螺丝推车绕村，捡回居民留下的旧物。下午四点，她推开工作台前的小窗卖发明。她会记得厨师端锅时哪只手腾不开，也会记得昨天借出去的夹子还没还。

## 一起做地图

[下载完整项目](https://github.com/Zhang-zhang-com/Characher-design/archive/refs/heads/main.zip)，解压后双击 `animations/map-test.html`。第一屏可切换 15 种状态，下方是十种商品。旧单人演示及早期散图仅保留作历史参考。

- [给接入 AI 的说明](AGENTS.md) · [绘制脚本](animations/wan09-map.js) · [动作检查页源码](animations/map-test.html)
- [人物小传](docs/story.md) · [日程与商品](docs/rules.md) · [跨角色事件](docs/integration.md)
- [角色参数](character.json) · [性格与互动](interactions.json) · [结算示例代码](scripts/wan09-effects.js)

## 直接复制给队友的 AI

> 读取本仓库 main 最新版 AGENTS.md、character.json 和 interactions.json。只替换 wan09，保留宿主地图、时间和其他角色的原始规则。复制 animations/wan09-map.js、wan-v8.png 和 icons/，清除旧图层。移动先于职业任务，停步拾取，工作桌只在工作点出现。按 docs/integration.md 对接掉落、拆解、购买和装备。先运行 scripts 下的检查，再在合并页实测到站和离站、拾取礼包、厨师购买前后耗时。说明哪些已验证，哪些仍需宿主实现。
