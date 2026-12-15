# 网页工具目录

个人 GitHub Pages 工具入口，目前收录排班日历闹钟、今日排班桌面组件和墨水屏月排班。

访问页面：<https://laibao101.github.io/pages-toolbox/>

工具页面和对应源码仓库链接维护在 `index.html`。向 `main` 推送后会通过 GitHub Actions 自动部署。

## 版本显示

工具卡片显示已确认的发布版本，并通过 `versions.js` 自动读取对应详情站点的发布元数据。闹钟复用下载页的 `versions.json` 最新记录；排班日历和墨水屏网页读取各自的 `version.json`。单个站点加载失败时保留卡片上的版本，并提示无法核对最新版本。

两个 Android 源码仓库当前为私有，入口标明需登录有权限的 GitHub 账号；没有权限时 GitHub 会显示 404。
