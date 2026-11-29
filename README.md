# CFSGE Seasonal Giving 网页预览

本地查看：双击 index.html，或在此目录运行 npm start 并打开 http://localhost:4173 。无需安装依赖、无需编译。

## 页面地址

| 页面 | 地址后缀 |
|---|---|
| CFSGE 首页 | #home |
| 手机访问提示 | #connect |
| A1 Welcome | #welcome |
| A2 Stories 引导 | #stories |
| A3 NFC coin 引导 | #coin |
| B Winter | #projects/winter |
| C Spring | #projects/spring |
| D Summer | #projects/summer |
| E Fall | #projects/fall |
| F Winter 项目详情 | #project/winter |

项目状态来自 Figma 设计，是演示内容，不会随真实日期自动改变。

真实捐款、邮件、账号、语音播放和 NFC 读写尚未接入。二维码保留为空白。其他项目的完整详情和 Stories 列表待下一阶段制作。

## 文件

- index.html：入口和公共弹窗。
- app.js：官网页面、引导页和路由。
- projects.js：项目数据、四季列表、冬季详情和交互。
- styles.css：原有页面样式及引导页固定底部布局。
- projects.css：项目页面和轻动画。
- assets/：本地图片与字体，不依赖临时 Figma 链接。
- UPDATE-NOTES.md：本轮变更及安装说明。

## GitHub Pages

把本目录内容放在仓库根目录，确保 index.html 和 assets 直接可见。在 Settings → Pages 选择 Deploy from a branch、main、/ (root)。提交并推送修改后，等待 GitHub Pages 更新。

所有素材路径均为相对路径，页面使用 hash 导航，适用于 GitHub Pages 的项目子目录。尚未替你执行 Git 提交或推送。
