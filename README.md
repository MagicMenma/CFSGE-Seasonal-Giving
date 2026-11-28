# CFSGE Seasonal Giving — 第一阶段网页

本项目根据 Figma **high-fi prototype 2** 制作，包含五个页面：

1. CFSGE Homepage / Seasonal Giving integrated：`#home`
2. CFSGE Connect Page：`#connect`
3. 0 · Seasonal Giving welcome：`#welcome`
4. 0b · Intro · Stories：`#stories`
5. 0c · Intro · Story coin：`#coin`

## 本地查看

直接双击 `index.html` 即可打开。也可以在此文件夹打开终端，运行：

```sh
npm start
```

然后打开 http://localhost:4173 。无需安装依赖，也无需编译。

## 本轮范围

- 首页的 Seasonal Giving 按钮进入手机访问提示，再进入三页引导。
- 引导支持 Next、底部分页、手机左右滑动，以及键盘左右方向键。
- 支持浏览器前进、后退和直接打开页面链接。
- 最后的 See projects 显示预览结束提示；项目列表将在下一阶段加入。
- 二维码保留为空白，不是可扫描二维码。确定公开访问地址后再补充。
- 语音播放器与 Read more 为引导示意，不播放音频、不跳转故事详情。
- 捐款、邮件、账号、NFC 读写等真实功能尚未接入。
- 官网原有的活动入口通向 CFSGE 官网；本文件不是对官网的线上修改。

## GitHub Pages 发布

推荐将 **website 文件夹里面的内容** 上传到一个新的 GitHub 仓库根目录，让 `index.html` 在仓库根目录。

1. 在 GitHub 创建仓库，上传本文件夹内容，包括 `assets`。
2. 打开仓库 Settings → Pages。
3. 选择 Deploy from a branch，分支选择 main，目录选择 / (root)，然后 Save。
4. 等待 GitHub 显示网站地址。

若把本文件夹作为仓库里的 `website` 子目录上传，需要另行配置部署；不要直接把该目录当作 Pages 根目录。

页面使用相对素材路径和 hash 导航，适用于 `用户名.github.io/仓库名/` 地址。当前尚未创建仓库或发布。

## 文件

- `index.html`：网页入口和预览结束弹窗
- `app.js`：页面内容和导航
- `styles.css`：桌面、手机布局和颜色
- `assets/`：Figma 图片、本地字体、官网内容图片
- `serve.cjs`：可选的本地预览服务

字体采用本地存储的 Inter、Lato、Merriweather、Plus Jakarta Sans，无需连接 Google Fonts。字体按各自开源许可提供；图片和品牌素材来自用户指定 Figma，仅用于此项目。
