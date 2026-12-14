<h1 align="center">Fieldcase</h1>

<p align="center"><strong>给 Agent 一套可接续的工作区规则。</strong></p>

<p align="center">开源的工作区治理资源。规则、授权、进度和待办都记录在本地文件里。</p>

<p align="center">
  <a href="README.en-US.md">English</a> ·
  <a href="#quick-start">快速开始</a> ·
  <a href="#packs">资源包</a>
</p>

<p align="center"><code>0.1.4.0</code> · <a href="LICENSE">MIT</a></p>

<picture>
  <source media="(max-width: 720px)" srcset="public/fieldcase-banner-compact.png">
  <img src="public/fieldcase-banner.png" alt="Fieldcase · 行匣。侧光下的银色封套和五张索引片。">
</picture>

## 快速开始 <a name="quick-start"></a>

用同版 `guide` 的交互式 HTML 开始。Agent 先核 Harness 是否支持会话内嵌及原生整卷回交。支持时在当前会话内提交，否则使用独立页，将整份 JSON 贴回或作为文件发回原会话。

### Agent 辅助自动安装

把下面整段交给能联网并读写本地文件的 Agent。

```text
请为当前会话准备 Fieldcase · 行匣的 guide。确认固定版本，从发布页取同版 HTML。先核当前 Harness 是否支持在会话中展示页面并原生回交整份 JSON。

https://github.com/rainydesignstudio/fieldcase/releases

复用可用的同版页面和现有窗口。支持内嵌回交时在本会话呈现。否则提供独立 HTML，由我完成后复制整卷 JSON 或保存 JSON 文件发回本会话。等实际收到并校验完整 JSON 后再开始。

新建或复制接入时，按已核答卷取对应语种的 ZIP 和同批清单，用 archive_sha256 校验后解包到独立材料目录。其他任务按请求只读核对。排障只查必要事实，受阻任务保持停止。

本条授权在临时目录获取、核对和解包材料，并打开 guide。目标写入仍等我审定方案并明确授权。
```

### 手动安装

1. 从同一 [发布页](https://github.com/rainydesignstudio/fieldcase/releases) 下载 guide HTML。需要资源包时取对应语种的 ZIP 与清单，核对 `archive_sha256` 后解包到独立目录。
2. 在 Guide 选择任务。新建或整区复制可按行业选方案，调整配置偏好后提交整卷。迁入单个项目、选装模块、评估升级、工作区设置和索引保护排障先提交只读请求。
3. 将整份 JSON 贴回负责本区的原会话，或保存 JSON 文件后发给原会话。

Agent 核对现场后，有待选项就用同版 Guide 续页作答。工作区设置只改讲解方式和点验布局；排障由有权的根维护者办理。方案经你审定并明确授权后才实施。用 Git 时需本机支持，快速预设缺署名可从结果页补填并重交。

## 资源包 <a name="packs"></a>

打开项目的 [Releases](https://github.com/rainydesignstudio/fieldcase/releases)，选取同一语种的 ZIP 和校验清单。将 ZIP 的 SHA-256 与清单中的 `archive_sha256` 比对。每种语言的包都可独立使用。

<details>
<summary>核对本版文件名</summary>

| 语言 | ZIP | 校验清单 |
|---|---|---|
| 简体中文 | `fieldcase-0.1.4.0-zh-CN.zip` | `fieldcase-0.1.4.0-zh-CN-manifest.json` |
| English | `fieldcase-0.1.4.0-en-US.zip` | `fieldcase-0.1.4.0-en-US-manifest.json` |

</details>

## 什么时候用

| 场景 | 怎么开始 |
|---|---|
| **🌱 从零新建** | 在空目标确认章程，从一个小任务开始。 |
| **📦 复制迁入** | 保留原工作区，到独立目标对齐目录、规则和入口。 |
| **📂 迁入单个项目** | 保留源项目，在已有工作区分别选择 Git 归属和治理方式，逐条处理规则冲突。 |
| **🤝 接手已有工作区** | 给新会话实例目录，从实际交接找回规则、授权和未尽事项。 |

已有生效区 DESIGN 的工作区可按次审查实际视觉产物，也可将审查设为默认。需要多会话协作时，选装跨区协作模块，拟定契约，再由一个主会话汇总获授权的联络。

## 源码与实测

产品源码在 [中文母版](product/zh-CN/) 和 [英文母版](product/en-US/)。guide 的构建与答卷核对参阅 [guide 的说明](guide/README.md)。

0.1.3.0 在 Codex 内嵌 Guide 中实测了极简新建、设置与排障续页，以及专业预设补充 Git 署名前后的提交。原会话收到 5 份完整答卷，均通过同版校验。设置和排障使用隔离实例，交卷本身不改配置。

0.1.2.0 的隔离实测覆盖双语新建与选装、三轮实际会话联络、区 DESIGN 重读与视觉审查，以及从 0.1.1.1 升级和定向恢复。

前期候选实测覆盖浏览器 JSON 生成、会话内原生收卷、DSH JSON 校验、初始化与接续、模块采用和升级恢复。各宿主的 guide 同会话回交范围取实际发布说明。空区开工、复制迁入与原位兼容的实测范围见随包 README §5。

Agent 从包内 README 定位现行规范和 `AGENT-GUIDE.md`。

在[更新日志](public/changelog/zh-CN.md)中按版本查看新增功能、问题修复和对应的发布说明。

[MIT 许可](LICENSE) · Copyright 2026 Rainy
