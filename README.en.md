<p align="center">
  <img src="./img/apple-music-sort-banner.png" alt="Folia · Apple Music Library Sort" width="100%" />
</p>

<div align="center">

# Folia · Apple Music Library Sort Edition

Lyrics Reimagined // 辞曲新境

Unofficial personal fork of [chthollyphile/folia-major](https://github.com/chthollyphile/folia-major) (AGPL-3.0)

[简体中文](README.md) | English

[![GitHub release](https://img.shields.io/github/v/release/BilKalC/folia-major?label=this%20fork)](https://github.com/BilKalC/folia-major/releases)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue)](./LICENSE)
[![Upstream](https://img.shields.io/github/stars/chthollyphile/folia-major?style=social&label=Upstream%20Folia)](https://github.com/chthollyphile/folia-major)
[![Node.js](https://img.shields.io/badge/node-%3E%3D24-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/chthollyphile/folia-major)
[![Discord](https://img.shields.io/discord/1541051241822687232?logo=discord&logoColor=white&label=Join%20our%20Discord)](https://discord.gg/dMDBTHxeKd)
[![All Contributors](https://img.shields.io/badge/all_contributors-132-orange.svg?style=flat-square)](CONTRIBUTORS.md)

[What's New](#-whats-new-in-this-fork)
·
[Download This Fork](https://github.com/BilKalC/folia-major/releases)
·
[Get Folia](#get-folia)
·
[Official User Guide](https://folia-site.cielaniska.top/guide/)
·
[Technical Notes](docs/technical.md)

</div>


> [!IMPORTANT]
> **Unofficial fork notice**
> This repository is a personal modification of [chthollyphile/folia-major](https://github.com/chthollyphile/folia-major) (AGPL-3.0) and is **not affiliated with the official Folia team**.
> It keeps all original playback and lyric animation features, and adds an **"All Songs" shortcut and "Date Added / Title" sorting for the Apple Music library on desktop**, filling the gap where even Apple's own desktop Music app lacks "Sort by Date Added".

## ✨ What's new in this fork

With Apple Music in Folia upstream, browsing revolves around albums and recommended playlists. Even Apple's official desktop Music app cannot sort your entire library by date added (only music.apple.com offers it). This fork brings that capability to Folia.

| Scenario | Upstream Folia | This fork |
| --- | --- | --- |
| Open your entire Apple Music library | No direct entry; browse albums/playlists or use the web | Pinned **"All Songs"** entry in the library directory, one click to open |
| Sort by **Date Added** (newest additions first) | Not supported | Supported (ordered directly by the Apple Music API) |
| Sort by **Title** | Not supported | Supported (sorted by song title) |
| Remember your sort choice across restarts | — | Automatically remembered, stored separately from local-folder sorting |

### Screenshots (real development build)

<table>
  <tr>
    <td width="50%">
      <img src="./img/apple-music-all-songs.png" alt="All Songs page with track list (real screenshot)" />
      <p align="center"><sub><strong>① Open "All Songs" in one click</strong> — all Apple Music library songs in one place (track list panel on the right)</sub></p>
    </td>
    <td width="50%">
      <img src="./img/apple-music-sort-menu.png" alt="Sort menu with Date Added and Title (real screenshot)" />
      <p align="center"><sub><strong>② Sort menu supports "Date Added" and "Title"</strong> — click the sort icon at the top of the track list; ordered server-side by Apple Music</sub></p>
    </td>
  </tr>
</table>
<!-- Real screenshots captured from the modified Electron development build signed in to an Apple Music account. -->

### Quick start (3 steps)

1. **Open "All Songs"**: After signing in to Apple Music, on the **Apple Music** tab in the default Bravais layout, you'll find **04 All Songs (全部歌曲)** below `01 歌单 / 02 推荐 / 03 专辑` (and under **Shortcuts / 直达**). In the **Grid (网格)** layout, click the **All Songs (全部歌曲)** card.
2. **Change the sort order** (whichever you prefer):
   - In the **Grid** view, click **View Tracks (查看曲目)** at the bottom right, then click the **sort icon button** (calendar icon) at the top of the track panel and pick **Date Added (添加时间)** or **Title (标题)** (shown in the screenshots above);
   - In the **Bravais** view, click the **Date Added / Title** toggle right in the middle info bar, use the **⋯** menu, or open **List (列表)** and use the dropdown at the top.
3. **Command palette (keyboard-first)**: Press `Ctrl + K` (`Cmd + K` on macOS) and search for "Sort by date added" / "Sort by title" (in Chinese UI: 「按添加时间排序」/「按标题排序」) to switch instantly.

> [!NOTE]
> - Sort order is **computed and returned by the Apple Music API** (Date Added shows newest additions first; Title follows the platform's alphabetical order), so online sorting offers these two fields without a local ascending/descending flip button. Switching order re-fetches from Apple Music — large libraries may take a few seconds.
> - **Requirements**: **Desktop installed build (Windows / macOS)** with your own Apple Music account and active subscription. Apple Music playback relies on a local companion service: if login reports `Apple Music runtime-unavailable`, make sure you installed the full desktop installer (not just extracted web files).
> - **Unsigned installer**: Installers are not code-signed with a paid certificate. If Windows SmartScreen shows "Unknown publisher", click **More info → Run anyway**.

### Download this fork

> [!TIP]
> - **GitHub Releases**: Go to [this repository's Releases](https://github.com/BilKalC/folia-major/releases) — latest is [`v0.8.6-apple-sort.1`](https://github.com/BilKalC/folia-major/releases/tag/v0.8.6-apple-sort.1) (`Folia-Setup-*.exe` for Windows; `-arm64.dmg` for Apple Silicon Macs, `-x64.dmg` for Intel Macs).
> - Run from source: clone this repo, then run `npm ci` and `npm run dev:electron`.

## About

Folia is an online music player built around full-screen, immersive lyrics. It supports Kugou, QQ Music, Navidrome, and local music libraries; the desktop app also supports Bodian Music, YouTube Music, and Spotify, and source mods add more platforms (NetEase Cloud Music comes from a third-party source mod in the mod market). Smart lyric matching, AI-generated color themes, and a range of full-screen lyric animations make listening feel different.

Folia ships as an Electron desktop app for Windows, macOS, and Linux, and as a Node.js web app you can deploy to many platforms.

To use Folia on a phone or in a browser, [deploy the web app to Vercel in one click](https://folia-site.cielaniska.top/guide/deploy-vercel), or deploy it yourself to any platform that runs Node.js.

## Quick download

> [!TIP]
> - **This fork**: Download from [this repository's Releases](https://github.com/BilKalC/folia-major/releases). Links under [Get Folia](#get-folia) to upstream releases, cloud drives, and Vercel point to the **official upstream build**, which does **not** include this sorting feature.

## Showcase

![visualizer](./img/visualizer.png)

### Try it online (community build)

Try Folia in your browser: [folia.tangbot.xyz](https://folia.tangbot.xyz/)

> [!NOTE]
> This is a community-hosted demo of an independent third-party fork and **does not include this fork's Apple Music library sorting feature**. For trying it out only. It is deployed from [maimai993/folia-sonnet](https://github.com/maimai993/folia-sonnet) and includes the community author's own changes, so it is not identical to the official web version. Please report any issues to that community repository. For everyday use, download the desktop app or deploy your own instance.

### Demo videos

https://github.com/user-attachments/assets/af806cf1-f67f-4b88-b2e7-57db507e9e81

https://github.com/user-attachments/assets/fd27f4f0-64b9-4c57-8c3b-10df767f934b

https://github.com/user-attachments/assets/704f195a-2194-434b-86e8-8f36290e5cc4

### Selected styles

<table>
  <tr>
    <td width="50%">
      <img src="./img/preview-fume.png" alt="Fume preview" />
    </td>
    <td width="50%">
      <img src="./img/preview-lumi.png" alt="Luminous preview" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>Fume</strong></td>
    <td align="center"><strong>Luminous</strong></td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./img/preview-cad.png" alt="Mindscape preview" />
    </td>
    <td width="50%">
      <img src="./img/preview-pat.png" alt="Partita preview" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>Mindscape</strong></td>
    <td align="center"><strong>Partita</strong></td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./img/preview-cappella.jpg" alt="Cappella preview" />
    </td>
    <td width="50%">
      <img src="./img/preview-tilt.png" alt="Tilt preview" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>Cappella</strong></td>
    <td align="center"><strong>Tilt</strong></td>
  </tr>
    <tr>
    <td width="50%">
      <img src="./img/preview-diorama.png" alt="Diorama preview" />
    </td>
    <td width="50%">
      <img src="./img/preview-pendolo.png" alt="Pendolo preview" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>Diorama</strong></td>
    <td align="center"><strong>Pendolo</strong></td>
  </tr>
</table>

Each lyric animation has its own typography, mood, and tunable parameters, giving full-screen lyrics the richness of a lyric video while staying responsive to any window size.

## Features

| Feature | Description |
| --- | --- |
| Online search and playback | Search for songs, artists, or albums and play them; covers and lyrics load automatically. |
| Local music | Import local audio files. Folia stores the index locally and never uploads file contents. See [Local Library Management](docs/local-library-management.md) (Chinese). |
| Smart lyric matching | Local songs are matched to online lyrics and covers automatically; you can correct matches by hand. |
| Local lyric files | Loads `.lrc`, `.vtt`, `.ttml`, `.qrc`, `.yrc`, and `.krc` files with the same name in the same folder, as well as embedded LRC lyrics. Supports the enhanced word-by-word formats produced by LDDC. |
| Now Playing integration | Connects to a local [Now Playing](https://github.com/Widdit/now-playing-service/) service to take song, timeline, and lyric data from external players and drive Folia's stage view and full-screen lyrics. |
| AI themes | Generates immersive backgrounds and visual parameters from a song's mood and lyrics. |
| Multi-platform | Deploy as a web app or install the packaged desktop app. |
| Mods | On desktop, Folium mods can add lyric animations, backgrounds, player-page layers, commands, music sources, and more. The mod market lives in **Settings → Mods**, where you install, update, and uninstall mods. See [Mods](#mods-folium-2). |

## Get Folia

> [!IMPORTANT]
> This section prioritizes **this fork (with Apple Music library sorting)**. Upstream official releases, Quark/Baidu cloud drives, and Vercel/Cloudflare one-click deploy buttons produce **official upstream builds** that do **not** contain this fork's sorting features.

### Download this fork (desktop installers)

- **Windows / macOS / Linux**: Visit [this repository's Releases](https://github.com/BilKalC/folia-major/releases) to download published installers.
- **Build it yourself**: Clone this repository and run `npm ci`, then use the desktop packaging scripts in `package.json` (`npm run build:electron*`). You can also run `Publish Cielo Canary` manually in this fork's GitHub Actions to produce installers in the cloud.
- **Apple Music support**: Apple Music relies on a native local companion (WebView2 host on Windows, native helper on macOS), which ships only with desktop builds.

<details>
<summary>Official upstream downloads / cloud drives / Web deployment (NO fork sorting features — click to expand)</summary>

### Official upstream direct download

- **Windows / macOS / Linux**: Latest installers on the [official Releases page](https://github.com/chthollyphile/folia-major/releases/latest).
- **Arch Linux**: [folia-major-bin](https://aur.archlinux.org/packages/folia-major-bin) via AUR.
- **Flatpak**: Third-party community Flatpak on [Flatpark](https://flatpark.org/apps/top.izuna.foliamajor/).

> [!IMPORTANT]
> For mainland China users with slow GitHub downloads, the upstream provides [Quark](https://pan.quark.cn/s/6e4c6fa3bc6f) or [Baidu](https://pan.baidu.com/s/1f0x3g-8PMcNCO-TJ5z1rPw?pwd=flia) (code `flia`). These host **official** installers only (Windows & Apple silicon), without this fork's changes.

### Official Web deployment (Vercel / Cloudflare / Docker)

Web builds do not include the desktop Apple Music companion, so they cannot run this fork's desktop Apple Music library flow. If you only want web playback for other sources (Kugou, QQ Music, etc.), refer to the official web deployment guides:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/chthollyphile/folia-major)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/chthollyphile/folia-major)

- [Vercel guide](https://folia-site.cielaniska.top/guide/deploy-vercel) (replace the repository URL with your own fork if deploying your fork)
- [Docker Compose](deploy/docker/README.md)

</details>

### General troubleshooting

> [!WARNING]
> **Kaspersky installed, and Folia opens to a black window with a crash dialog?**
>
> Kaspersky does not recognize unsigned `Folia.exe` binaries and blocks page processes via System Watcher.
>
> Fix: in Kaspersky, add `Folia.exe` to "Trusted applications" and tick "Do not monitor application activity", then quit Folia and reopen it.

- For Linux packages, Wayland / Hyprland details, and mobile community ports (Android PWA etc.), see upstream [Technical Notes](docs/technical.md) (Chinese) and [official Get Folia](https://github.com/chthollyphile/folia-major#获取方式). Mobile community ports cannot use the desktop Apple Music companion service.
## Documentation and development

For the full user guide, visit [Folia Guide](https://folia-site.cielaniska.top/guide/).

Deployment, environment variables, local development, the Stage API, common scripts, and the tech stack are covered in [Technical Notes](docs/technical.md) (Chinese).

Before contributing, read the [Contributing Guide](CONTRIBUTING.en.md).

## Mods (Folium 2)

> [!NOTE]
> Mods are available in the desktop app only. From Folium 2 the mod system is on by default but installs and runs only officially signed source mods; turn on **Community mods** in **Settings → Mods** for the others.

Folium is Folia's mod platform. Mods can add lyric animation modes and background types, overlay content on the player page, add buttons and markers to the progress bar, register commands and settings sections, rewrite lyrics before they are displayed, and use native capabilities such as ffmpeg through a Node entry point. Mods run as trusted code: you confirm each mod in a native window before it is enabled, and confirm again after its files change.

- **Mod market**: **Settings → Mods** shows your installed mods and the [mod market](https://folium-compound.cielaniska.top) in one view: find mods by category or keyword, and install, update, or uninstall them in one click (an uninstalled mod's folder goes to the trash). You can also download a zip from the site and drag it into the Mods page.
- **Reporting problems**: Each mod is maintained by its author. When a mod misbehaves, use **Report a problem** in its detail to reach the author's repository instead of filing it with Folia.
- **Third-party sources and other works**: Third-party source mods, system plugins, and external programs are not kept in the market's repository; they are listed as links in Awesome-Folia and still show up in the in-app market.
- **Mods with an expired version range**: A mod whose manifest caps Folia (say `<0.8.0`) is not loaded on a newer Folia, but it still installs, and you can choose **Try loading anyway** in its detail.
- **Verification**: Every mod in the market carries a Folium signature and shows as **Verified** after install. Early-access mods that passed only the security review show as **Preview**. Third-party mods without a signature show as **Unverified** and still work.
- **Developing and contributing**: The [mod development and contribution guide](docs/folium/contributing.md) walks from your first mod and local debugging through submitting to the market, review and signing, and publishing updates.
- **API reference**: The [Folium API reference](docs/folium/api.md) is generated from the contract file and organized by registries, contexts, events, and services.
- **Platform spec**: The [Folium spec](mods/README.md) covers manifest fields, permissions, registry semantics, events, the security model, and versioning.
- **Example mods**: The repository's [`mods/`](mods/) folder covers lyric animations, tuning, the progress bar, player-page layers, and transparent video export.

## Sync Server

Folia offers an optional official sync server, `sync-server`, that syncs appearance settings and the AI theme library across devices. You host it yourself; it suits anyone who wants their color themes on every device.

Deployment options:

- **Cloudflare Workers / D1**: Serverless, no servers to maintain. Recommended.
  [![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/chthollyphile/folia-major/tree/main/sync-server)
- **Docker**: See the [Docker deployment folder](deploy/docker/README.md) for the image and Compose setup.
- **Self-hosted Node.js**: Uses SQLite; suits local machines or environments where Docker is inconvenient.

For environment variables, token setup, and deployment steps, see the [Sync Server deployment guide](https://folia-site.cielaniska.top/guide/deploy-sync). Once deployed, enter the server URL and `SYNC_TOKEN` in **Settings → Connections** to turn on sync.

## Local music and matching

Folia reads audio metadata plus lyrics and covers from the same folder, and can fill in song details from the online sources you have on (QQ Music, Kugou, and others). Automatic matching tries them in the sources' order. When a match is wrong, you can pick another candidate, restore the local data from the first import, or merge and split artist and album entries.

For importing, rescanning, matching, entry editing, playlists, caching, and troubleshooting, see [Local Library Management](docs/local-library-management.md) (Chinese).

## Community

Join the Discord to chat and get help.

[![Discord](https://img.shields.io/discord/1541051241822687232?logo=discord&logoColor=white&label=Join%20our%20Discord)](https://discord.gg/dMDBTHxeKd)

## Contributors

Thanks to everyone who has filed issues, reported bugs, suggested ideas, tested, or written code. Contributions are tracked under the all-contributors specification.

The list is long, so see [Contributors](CONTRIBUTORS.md).

## Legal and disclaimer

This project was developed with extensive AI assistance and may still contain subtle or hard-to-spot problems. We apologize for any inconvenience.

The project mainly showcases playback animation, interface design, and the engineering behind them. Copyright in the online streams, lyrics, album art, and other content shown in the app belongs to the respective rights holders.

This repository and its source code are for personal study, technical exchange, and non-profit testing only. Do not use them for commercial purposes. Users bear sole responsibility for any copyright dispute or other liability arising from distributing, modifying, or redistributing online resources; the developers accept no liability.

Please respect digital rights and support licensed music through official platforms whenever you can.

## Acknowledgements

Special thanks to these projects and resources:

- [chenmozhijin/LDDC](https://github.com/chenmozhijin/LDDC)
- [NeteaseCloudMusicApiEnhanced](https://github.com/NeteaseCloudMusicApiEnhanced/api-enhanced) (formerly Folia's NetEase Cloud Music backend)
- [chenglou/pretext](https://github.com/chenglou/pretext)
- [MakcRe/KuGouMusicApi](https://github.com/MakcRe/KuGouMusicApi)
- [paper-design/shaders](https://github.com/paper-design/shaders)
- [yakult-green-tea/qq-music-api](https://github.com/yakult-green-tea/qq-music-api)

Folia uses the [Apple Music-like Lyrics TTML word-by-word lyrics database](https://github.com/amll-dev/amll-ttml-db) for high-quality lyric files. Thanks to its authors and contributors.

## Modification & licensing notes

- Original project [Folia](https://github.com/chthollyphile/folia-major) belongs to its original author and contributors, licensed under `AGPL-3.0`. This modified fork is also distributed under `AGPL-3.0`; full change history is available in [Commits](https://github.com/BilKalC/folia-major/commits/main).
- **Auto-updates**: Builds from this fork point their updater feed to the upstream official repository. To avoid being auto-updated back to the official version (which lacks this sorting feature), turn off automatic update checks in **Settings** after installing.
- **Third-party models & assets**: The bihua stroke-order models (`full6`/`own2`) are licensed under CC BY-NC-ND 4.0, and their special distribution grant covers **official Folia releases only**. This unofficial fork claims and grants no rights to redistribute those weights. If they are absent from a package, only stroke-order lyric effects such as "雾笺" are unavailable — music playback, Apple Music sign-in, and library sorting are unaffected.
- Streaming audio, lyrics, and cover art belong to Apple and their respective rights holders. This fork does not bypass DRM or paywalls; you must have your own valid Apple Music subscription.

## License

This fork and Folia are open source under the `AGPL-3.0` license.
