# 网页工具目录

个人 GitHub Pages 工具入口，目前收录排班日历闹钟、今日排班桌面组件和墨水屏月排班。

访问页面：<https://laibao101.github.io/pages-toolbox/>

工具页面和对应源码仓库链接维护在 `index.html`。向 `main` 推送后会通过 GitHub Actions 自动部署。

## 创作 Skills

首页入口：<https://laibao101.github.io/pages-toolbox/>

首页以三张独立卡片列出 TinySnow 生图与修图、通用视频剪辑、旅行 Vlog 剪辑，每张卡片直接提供对应私有仓库和登录后下载链接。`skills/` 页面保留详细的技能介绍、可复制调用示例和安装命令。三个技能的源码仍保存在各自的私有仓库；本 Pages 项目仅包含介绍页，不包含技能源码、API 密钥或用户素材。

新增技能时在 `index.html` 增加独立卡片并同步技能数量，按需补充 `skills/index.html` 的介绍和安装区域。页面为原生 HTML、CSS 和 JavaScript，无额外构建依赖。

## 版本显示

工具卡片显示已确认的发布版本，并通过 `versions.js` 自动读取对应详情站点的发布元数据。闹钟复用下载页的 `versions.json` 最新记录；排班日历和墨水屏网页读取各自的 `version.json`。单个站点加载失败时保留卡片上的版本，并提示无法核对最新版本。

两个 Android 源码仓库当前为私有，入口标明需登录有权限的 GitHub 账号；没有权限时 GitHub 会显示 404。
