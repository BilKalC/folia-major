<p align="center">
  <img src="./img/apple-music-sort-banner.png" alt="Folia · Apple Music 资料库排序版" width="100%" />
</p>

<div align="center">

# Folia · Apple Music 资料库排序版

Lyrics Reimagined // 辞曲新境

基于 [chthollyphile/folia-major](https://github.com/chthollyphile/folia-major) 的非官方个人修改版（AGPL-3.0）

简体中文 | [English](README.en.md)

[![GitHub release](https://img.shields.io/github/v/release/BilKalC/folia-major?label=%E6%9C%AC%E4%BF%AE%E6%94%B9%E7%89%88)](https://github.com/BilKalC/folia-major/releases)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue)](./LICENSE)
[![Upstream](https://img.shields.io/github/stars/chthollyphile/folia-major?style=social&label=%E4%B8%8A%E6%B8%B8%20Folia)](https://github.com/chthollyphile/folia-major)
[![Node.js](https://img.shields.io/badge/node-%3E%3D24-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/chthollyphile/folia-major)
[![Discord](https://img.shields.io/discord/1541051241822687232?logo=discord&logoColor=white&label=Join%20our%20Discord)](https://discord.gg/dMDBTHxeKd)
<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->
[![All Contributors](https://img.shields.io/badge/all_contributors-132-orange.svg?style=flat-square)](CONTRIBUTORS.md)
<!-- ALL-CONTRIBUTORS-BADGE:END -->

[本版新增功能](#-本修改版新增了什么)
·
[本版下载](https://github.com/BilKalC/folia-major/releases)
·
[获取方式](#获取方式)
·
[官方使用指南](https://folia-site.cielaniska.top/guide/)
·
[技术说明](docs/technical.md)

</div>


> [!IMPORTANT]
> **非官方修改版声明**
> 本仓库基于 [chthollyphile/folia-major](https://github.com/chthollyphile/folia-major)（AGPL-3.0）修改，与官方团队无关。
> 保留原版全部播放与歌词动画能力，专为 **Apple Music 桌面端**补上官方桌面客户端没有的「按添加时间排序」和资料库「全部歌曲」直达。

## ✨ 本修改版新增了什么

用 Apple Music 听歌时，Folia 官方版只能围着专辑、推荐歌单转；而 Apple Music 自己的电脑客户端，连「按添加时间排列全部收藏歌曲」都做不到（这个排序只有 Apple Music 网页版才有）。本修改版把这块补上了。

| 你关心的场景 | Folia 官方版 | 本修改版 |
| --- | --- | --- |
| 浏览整个 Apple Music 资料库 | 没有直达入口，只能翻专辑/歌单或去网页版 | 资料库目录固定显示「全部歌曲」，一键直达 |
| 按「添加时间」排序（最新收藏优先） | 不支持 | 支持（由 Apple Music 上游直接按添加时间返回） |
| 按「标题」排序资料库 | 不支持 | 支持（按歌名排序） |
| 重开软件记住排序方式 | — | 自动记忆，且与本地文件夹的排序互不干扰 |

### 实机截图（开发端真实运行画面）

<table>
  <tr>
    <td width="50%">
      <img src="./img/apple-music-all-songs.png" alt="全部歌曲页面与曲目列表实机截图" />
      <p align="center"><sub><strong>① 一键打开「全部歌曲」</strong>：从资料库目录的「04 全部歌曲」进入后，整个 Apple Music 曲库集中展示（右侧面板为曲目列表）</sub></p>
    </td>
    <td width="50%">
      <img src="./img/apple-music-sort-menu.png" alt="排序菜单支持「添加时间」与「标题」实机截图" />
      <p align="center"><sub><strong>② 排序菜单支持「添加时间」与「标题」</strong>：点曲目列表右上角的排序图标即可切换，顺序由 Apple Music 服务端直接返回</sub></p>
    </td>
  </tr>
</table>
<!-- 截图来自本修改版 Electron 开发端真实运行界面（登录个人 Apple Music 账号实测）。 -->

### 三步上手

1. **找到「全部歌曲」入口**：登录 Apple Music 后，默认 Bravais 界面的 **Apple Music** 页签下，目录列表（`01 歌单` / `02 推荐` / `03 专辑` 下方）有 **04 全部歌曲**，下方「直达」区也有「全部歌曲」入口；「网格」界面则点 **全部歌曲** 卡片即可。打开后就是你的整个 Apple Music 曲库。
2. **切换排序方式**（三种位置随便挑顺手的）：
   - 在「网格（Grid）」集合页点右下角**「查看曲目」**打开右侧曲目面板，点右上角的**排序图标按钮**（日历图标），在菜单里勾选 **添加时间** 或 **标题**（即上方实机截图所示）；
   - 在默认 **Bravais** 视图打开「全部歌曲」后，直接点中间信息条上的 **添加时间 / 标题** 切换按钮，或点「⋯」菜单里的同名选项，也可以打开「列表」用顶部下拉框切换。
3. **命令面板（键盘党）**：按 `Ctrl + K`（macOS 为 `Cmd + K`）打开命令面板，输入「添加时间」或「按标题」，直接执行 **「按添加时间排序」** 或 **「按标题排序」**。

> [!NOTE]
> - 排序结果由 **Apple Music 上游接口直接下发顺序**（添加时间为最新添加在前，标题按平台默认顺序），所以在线曲库只提供这两个排序字段，没有本地的「正序/倒序反转」按钮；切换排序时会向平台重新拉取列表，收藏歌曲很多时请稍候几秒。
> - **使用前提**：仅支持**桌面安装版（Windows / macOS）**并登录你自己的 Apple Music 账号（需有效订阅）。Apple Music 依赖本地伴侣程序运行：如果登录时提示 `Apple Music runtime-unavailable`（本地服务未启动），请确认是从完整安装包安装运行，而不是只拷了单个网页文件。
> - **未签名提示**：安装包未购买商业代码签名证书，Windows 首次运行若弹出 SmartScreen「未知发布者」，点「更多信息 → 仍要运行」即可。

### 下载本修改版

> [!TIP]
> - **GitHub Releases**：[前往本仓库 Releases 下载](https://github.com/BilKalC/folia-major/releases)（当前最新版：[`v0.8.6-apple-sort.1`](https://github.com/BilKalC/folia-major/releases/tag/v0.8.6-apple-sort.1)，Windows 下载 `Folia-Setup-*.exe`，macOS 按芯片选 `-arm64.dmg` 或 `-x64.dmg`）。
> - 只想自己用、不想找安装包，也可以在本地克隆本仓库后运行源码版：`npm ci` 后执行 `npm run dev:electron`。

## 项目简介

Folia是一个以全屏沉浸式歌词播放为核心的在线音乐播放器，支持酷狗、QQ 音乐、Navidrome 和本地音乐库，桌面端还支持波点音乐、YouTube Music 和 Spotify，并可经音源模组接入更多平台（网易云由第三方音源模组提供，可在模组市场安装），通过智能歌词匹配，AI生成配色主题，以及多种全屏歌词动画为用户提供独特的听歌体验。

提供基于Electron的 windows/ macOS/ Linux 桌面端版本与基于 Node.js 的 Web 版本，支持多平台部署。

如果希望能够在移动设备上使用，或在浏览器上体验，可以选择[一键部署到 Vercel](https://folia-site.cielaniska.top/guide/deploy-vercel) 的 Web 版本，或自行部署到其他支持 Node.js 的平台。

## 快速下载

> [!TIP]
> - **本修改版**：请前往 [本仓库 Releases](https://github.com/BilKalC/folia-major/releases) 下载由本仓库构建的版本。下方「获取方式」中的官方 Release、网盘和 Vercel 链接均指向**不含本排序功能**的官方原版。

## 展示

![visualizer](./img/visualizer.png)

### 在线体验（社区版）

在浏览器里直接试用：[folia-ce.cn](https://folia-ce.cn/)

> [!NOTE]
> 这是社区部署的演示站，**不含本修改版的 Apple Music 排序功能**，仅供体验。部署来源为 [furry-maimai-fork/folia-web](https://github.com/furry-maimai-fork/folia-web)。它包含社区作者自己的改动，与官方 Web 版并不完全一致；使用中遇到问题请反馈到该社区仓库。长期使用建议下载桌面版或自行部署。

### 演示视频

https://github.com/user-attachments/assets/af806cf1-f67f-4b88-b2e7-57db507e9e81

https://github.com/user-attachments/assets/fd27f4f0-64b9-4c57-8c3b-10df767f934b

https://github.com/user-attachments/assets/704f195a-2194-434b-86e8-8f36290e5cc4

### 部分主题预览

<table>
  <tr>
    <td width="50%">
      <img src="./img/preview-fume.png" alt="Fume 主题预览" />
    </td>
    <td width="50%">
      <img src="./img/preview-lumi.png" alt="Lumi 主题预览" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>浮名</strong></td>
    <td align="center"><strong>流光</strong></td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./img/preview-cad.png" alt="Cad 主题预览" />
    </td>
    <td width="50%">
      <img src="./img/preview-pat.png" alt="Pat 主题预览" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>心象</strong></td>
    <td align="center"><strong>云阶</strong></td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./img/preview-cappella.jpg" alt="群唱 主题预览" />
    </td>
    <td width="50%">
      <img src="./img/preview-tilt.png" alt="Tilt 主题预览" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>群唱</strong></td>
    <td align="center"><strong>倾诉</strong></td>
  </tr>
    <tr>
    <td width="50%">
      <img src="./img/preview-diorama.png" alt="镜台 主题预览" />
    </td>
    <td width="50%">
      <img src="./img/preview-pendolo.png" alt="时计 主题预览" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>镜台</strong></td>
    <td align="center"><strong>时计</strong></td>
  </tr>
</table>

不同的歌词动画具有不同的排版氛围和可调参数，让全屏歌词拥有如同文字PV般的丰富视觉效果，同时又能兼顾响应式布局，自动适配不同窗口尺寸。

## 核心能力

| 模块 | 说明 |
| --- | --- |
| 在线搜索与播放 | 搜索歌曲、歌手或专辑后即可播放，并自动加载相关封面与歌词。 |
| 本地音乐支持 | 可导入本地音频文件，在本地安全保存索引信息，不上传文件内容。详细用法见 [本地音乐库管理](docs/local-library-management.md)。 |
| 智能歌词匹配 | 本地歌曲可自动匹配在线歌词与封面，也支持手动修正匹配结果。 |
| 本地歌词文件识别 | 自动加载同目录同名 `.lrc`、`.vtt`、`.ttml`、`.qrc`、`.yrc`、`.krc` 歌词文件，或歌词文件内嵌 LRC 歌词。适配 LDDC 生成的增强型逐字歌词格式。 |
| Now Playing 接入 | 支持通过本机 [Now Playing](https://github.com/Widdit/now-playing-service/) 服务接入外部播放器的歌曲、时间轴与歌词信息，并驱动 Folia 的舞台视图与全屏歌词渲染。 |
| AI 主题生成 | 基于歌曲情绪与歌词内容生成沉浸式背景与视觉参数。 |
| 多端体验 | 提供 Web 部署方式，同时支持桌面端打包分发。 |
| 模组系统 | 桌面版可通过 Folium 模组添加歌词动画、背景、播放页图层、命令、音源等；模组市场就在「设置 → 模组」里，安装、更新、卸载都在应用内完成。详见 [模组系统](#模组系统folium-2)。 |

## 获取方式

> [!IMPORTANT]
> 下面默认提供的是**本修改版（含 Apple Music 资料库排序）**的获取方式。上游官方的 Releases、夸克/百度网盘、Vercel/Cloudflare 一键部署按钮，安装/部署出来的都是**官方原版**，不包含本仓库的新增排序功能。

### 下载本修改版桌面安装包

- **Windows / macOS / Linux**：前往 [本仓库 Releases](https://github.com/BilKalC/folia-major/releases) 页面下载已发布的安装包。
- **自行打包**：克隆本仓库后执行 `npm ci && npm run build`（桌面打包脚本见 `package.json` 的 `build:electron*`），或在本仓库 GitHub Actions 中手动运行 `Publish Cielo Canary` 生成安装包。
- **Apple Music 说明**：Apple Music 播放依赖本地伴侣程序（Windows 为 WebView2 宿主，macOS 为原生伴侣），只随桌面安装版提供。

<details>
<summary>上游官方原版下载 / 网盘 / Web 部署（不含本修改版的排序功能，点击展开）</summary>

### 官方原版直接下载

- **Windows / macOS / Linux**: 最新版本的安装包请前往 [官方 Releases 页面](https://github.com/chthollyphile/folia-major/releases/latest) 下载。
- **Arch Linux**: 可通过 AUR 获取 [folia-major-bin](https://aur.archlinux.org/packages/folia-major-bin)。
- **Flatpak**: 社区提供的第三方 flatpak，详情见 [Flatpark](https://flatpark.org/apps/top.izuna.foliamajor/)。

> [!IMPORTANT]
> 如果国内网络从 GitHub Releases 下载较慢，可以使用 [夸克网盘](https://pan.quark.cn/s/6e4c6fa3bc6f) 或 [百度云](https://pan.baidu.com/s/1f0x3g-8PMcNCO-TJ5z1rPw?pwd=flia) 下载。网盘链接仅提供 Windows 与 Apple silicon 的官方正式版安装包（不含本修改功能）。

### 官方原版 Web 部署（Vercel / Cloudflare / Docker）

Web 版不含桌面端 Apple Music 伴侣程序，无法使用本修改版的 Apple Music 资料库排序流程；如你只需其他音源（酷狗、QQ 音乐等）的网页播放，可参考官方一键部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/chthollyphile/folia-major)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/chthollyphile/folia-major)

- [Vercel 部署教程](https://folia-site.cielaniska.top/guide/deploy-vercel)（若 fork 后自行部署，请把仓库地址换成你自己的 fork 地址）
- [Docker Compose 全栈部署](deploy/docker/README.md)
- 网易云音乐在官方 Web 版中需安装第三方模组 [folium-netease](https://github.com/irtrdr/folium-netease)，详见[官方说明](https://github.com/chthollyphile/folia-major#获取方式)。

</details>

### 通用排错提示

> [!WARNING]
> **装了卡巴斯基，Folia 打开后是黑窗口并弹出崩溃提示？**
>
> 卡巴斯基不认识没有代码签名的 `Folia.exe`，会把它放进受限制的组，由「系统监控」拦下页面进程。
>
> 解决办法：在卡巴斯基的「受信任的应用程序」里添加 `Folia.exe`，并勾选「不监控应用程序活动」，然后退出 Folia 再重新打开。

- Linux 包、Wayland / Hyprland 遥控窗和桌面端细节见 [技术与开发说明](docs/technical.md)。
- 移动端社区移植版（Android PWA 等）均为第三方项目，且无法使用本修改版的桌面端 Apple Music 本地伴侣服务。
## 文档与开发

更完整的使用说明请访问 [Folia Guide](https://folia-site.cielaniska.top/guide/)。

部署、环境变量、本地开发、Stage API、常用脚本和技术栈见 [技术与开发说明](docs/technical.md)。

## 模组系统（Folium 2）

> [!NOTE]
> 模组系统仅桌面版可用，Folium 2 起默认开启，但只装、只跑官方签名的音源模组；其它模组要先在「设置 → 模组」里打开「社区模组」。

Folium 是 Folia 的模组平台。模组可以添加新的歌词动画模式和背景类型、在播放页上叠加内容、给进度条加按钮和标记、注册命令与设置分区、在歌词显示前改写歌词，也可以通过 Node 入口调用 ffmpeg 等本地能力。模组以可信代码运行，每个模组在启用前都要在原生窗口中确认，文件变化后需要重新确认。

- **模组市场**：「设置 → 模组」把已安装的模组和 [模组市场](https://folium-compound.cielaniska.top) 合在一个视图里，可以按分类和关键词查找，一键安装、更新和卸载（卸载的文件夹进回收站）。也可以在网站上下载 zip，拖进模组页安装。
- **反馈问题**：模组由各自的作者维护。模组出了问题，请在模组详情里点「反馈问题」，到作者的仓库反馈，不要提交到 Folia 的仓库。
- **第三方音源与外部作品**：第三方音源模组、系统插件和外部程序不收进模组市场的仓库，以外部链接登记在 Awesome-Folia，同样能在应用里的模组市场找到。
- **版本声明过期的模组**：清单里写了 `<0.8.0` 之类上界的模组在更新的 Folia 上不会自动加载，但仍能安装，可以在模组详情里手动「仍然尝试加载」。
- **官方认证**：市场里的模组都带有 Folium 签名，安装后显示「官方认证」；只通过安全审查的先行测试模组显示「先行测试」；没有签名的第三方模组显示「未验证」，同样可以使用。
- **开发与贡献**：[模组开发与贡献指南](docs/folium/contributing.md)，从写第一个模组、本地调试，到提交到模组市场、审查与签名、发布更新。
- **API 参考**：[Folium API 参考](docs/folium/api.md)，由契约文件生成的完整接口文档，按注册表、上下文、事件、服务等分类查询。
- **平台规范**：[Folium 规范](mods/README.md)，包括清单字段、权限、注册表语义、事件、安全模型与版本策略。
- **示范模组**：仓库的 [`mods/`](mods/) 目录，覆盖歌词动画、调参、进度条、播放页图层与透明视频导出。

## Sync Server

Folia 提供了可选的官方同步服务端 `sync-server`，用于在多个设备之间同步外观设置与 AI 主题库。服务端由用户自行托管，适合希望跨设备同步配色主题的用户。

支持以下部署方式：

- **Cloudflare Workers / D1**：免服务器运维的 Serverless 部署，推荐使用。
  [![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/chthollyphile/folia-major/tree/main/sync-server)
- **Docker**：镜像与 Compose 入口见 [Docker 部署目录](deploy/docker/README.md)。
- **Node.js 自托管**：使用 SQLite，适合本地或不方便使用 Docker 的环境。

详细的环境变量、Token 配置与部署步骤请参阅 [Sync-Server 部署指南](https://folia-site.cielaniska.top/guide/deploy-sync)。部署完成后，在 Folia 的「设置 → 连接与集成」中填写服务端地址和 `SYNC_TOKEN` 即可启用同步。

## 本地音乐与匹配说明

Folia 会读取音频文件元数据、同目录歌词和封面，并可通过已启用的在线音源（例如 QQ 音乐、酷狗音乐）补全歌曲信息。自动匹配按音源顺序依次回退；匹配不准确时，可以手动选择候选、恢复首次导入的本地信息，或进一步合并、拆分艺术家与专辑实体。

完整的导入、重扫、匹配、实体编辑、歌单、缓存和故障排查说明见 [本地音乐库管理](docs/local-library-management.md)。

## Community

加入discord社群，共同交流，获得帮助

[![Discord](https://img.shields.io/discord/1541051241822687232?logo=discord&logoColor=white&label=Join%20our%20Discord)](https://discord.gg/dMDBTHxeKd)

## 贡献者

感谢所有为本项目进行 Issue 提交、Bug 报告、想法建议、测试与代码编写的贡献者，均依据 all-contributors 规范进行统计

由于列表过长，贡献记录请见 [贡献者名单](CONTRIBUTORS.md)。

## 法律与免责声明

本项目在 AI 的广泛协助下开发，因此仍可能存在细微或不易察觉的问题。若给你带来不便，敬请理解。

本项目主要用于展示播放动效、界面设计与相关工程实现。应用中涉及的在线音乐流媒体、歌词、专辑封面及其他内容，其版权均归对应权利人所有。

本仓库及其源代码仅供个人学习、技术交流与非营利测试使用。请勿将其用于商业盈利用途。若因对在线资源的传播、加工或再分发而引发版权纠纷或其他责任，均由使用者自行承担，项目开发者不承担相关责任。

请始终尊重数字版权，并在条件允许时通过官方平台支持正版音乐。

## 致谢

特别感谢以下项目和资源：

- [chenmozhijin/LDDC](https://github.com/chenmozhijin/LDDC)
- [NeteaseCloudMusicApiEnhanced](https://github.com/NeteaseCloudMusicApiEnhanced/api-enhanced)（Folia 曾用它作网易云的后端）
- [chenglou/pretext](https://github.com/chenglou/pretext)
- [MakcRe/KuGouMusicApi](https://github.com/MakcRe/KuGouMusicApi)
- [paper-design/shaders](https://github.com/paper-design/shaders)
- [yakult-green-tea/qq-music-api](https://github.com/yakult-green-tea/qq-music-api)
- [zzyoxml/md3Music](https://github.com/zzyoxml/md3Music)

本项目接入了 [Apple Music-like Lyrics TTML 逐词歌词库](https://github.com/amll-dev/amll-ttml-db) 以提供高质量的歌词文件，感谢此歌词库的作者和贡献者们。

## 许可证与修改声明

- 原项目 [Folia](https://github.com/chthollyphile/folia-major) 版权归原作者及所有贡献者所有，基于 `AGPL-3.0` 许可证开源；本仓库为其修改版本，继续遵循 `AGPL-3.0` 许可证发布，完整修改记录见 [Commits](https://github.com/BilKalC/folia-major/commits/main)。
- **关于自动更新**：本修改版构建的默认更新源指向官方仓库。为防止官方新版覆盖掉你的 Apple Music 排序功能，安装后请在「设置」中关闭自动更新与更新检查。
- **关于第三方模型与资源**：笔顺书写模型（bihua `full6`/`own2`）按 CC BY-NC-ND 4.0 发布，其随应用分发的特许授权仅覆盖 Folia 官方版本，本非官方修改版不主张亦不转授该特许授权。若安装包未附带笔顺权重，仅「雾笺」逐字笔顺等特效不可用，不影响音乐播放、Apple Music 登录与资料库排序。
- 音乐流媒体、歌词与封面版权均归 Apple 及相关权利人所有；本修改版不绕过任何 DRM 或付费墙，使用者需自行拥有合法的 Apple Music 订阅。

## 许可证

本项目基于 `AGPL-3.0` 许可证开源（修改版同样遵循 AGPL-3.0 开源义务）。
