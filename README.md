# 怒火与荣耀核心规则 · Foundry VTT 简体中文汉化

本模组通过 Babele 为官方核心规则资料包 `wng-core` 提供简体中文。适用于 Foundry VTT 14 的《怒火与荣耀》（Wrath & Glory）世界。

## 依赖

- 《怒火与荣耀》游戏系统（`wrath-and-glory`）。[系统页面](https://foundryvtt.com/packages/wrath-and-glory)
- 官方核心规则模组 `wng-core` 7.0.1 或更高版本。译文按 7.0.1 的资料包制作。[核心规则模组页面](https://foundryvtt.com/packages/wng-core)
- Babele 2.9.1 或更高版本。Babele 需要 libWrapper。[Babele](https://foundryvtt.com/packages/babele) · [libWrapper](https://foundryvtt.com/packages/lib-wrapper)

## 安装与启用

在 Foundry 设置页打开「附加模组 → 安装模组」，把以下地址粘贴到「Manifest URL」并安装。

```text
https://github.com/BerTinaAlf/wng-core_chn/releases/latest/download/module.json
```

也可以下载发布版 ZIP，将其中的文件解压至 Foundry 用户数据目录下的 `Data/modules/wng-core_chn`，并确认 `module.json` 直接位于该文件夹内。若手动安装时 Foundry 正在运行，解压后重启。[下载发布版 ZIP](https://github.com/BerTinaAlf/wng-core_chn/releases/latest/download/wng-core_chn.zip)

1. 进入《怒火与荣耀》世界，在「管理模组」中启用官方核心规则模组、Babele、libWrapper 和 **Translation: 中文 [怒火与荣耀核心规则]**。
2. 将 Foundry 客户端语言切换为「中文」（`cn`），重新载入世界。在「资料包」侧栏打开「核心规则」文件夹。若玩家仍看到英文，请先让 GM 用中文进入世界，再让玩家重新载入。

角色卡、检定窗口等系统界面可搭配独立的系统汉化模组。[《怒火与荣耀》系统汉化](https://github.com/BerTinaAlf/wrath-and-glory_chn)

## 汉化范围

当前版本为 `0.1.1`，覆盖角色、物品、随机表、日志和场景五类资料包。此版补齐独立灵能条目的正文，并修订角色能力、日志正文、战斗速查表以及特性和状态提示。部分内嵌能力、日志内表格和官方模组独有的描述仍有英文。

核心规则资料包的关键词列表显示译本中的中文名称。悬停可查看英文原名，搜索关键词时使用英文原名。系统按英文名称查找「Mutation Severity」随机表，因此该表仍显示英文名称。

Babele 会在读取官方资料包时应用译文。如果你之前已把英文条目导入世界，想获得中文副本，可以从中文资料包重新导入。

## 译本来源

中文内容以青甘甬宁战棋俱乐部翻译的《怒火与荣耀2E总规则》0.2 版为基础。
