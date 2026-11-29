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

## G–K 捐款流程预览

- G：`#donation`，未选择金额。
- H：`#donation/selected`，默认 $30 选中；也可以通过预设按钮或自定义输入达到这个状态。
- I：`#handoff`，跳转提示与旋转动画，约 2.2 秒后进入支付演示；可以取消。
- J：`#checkout`，CanadaHelps 风格的支付演示。示例资料只读，银行卡字段禁用，不提交任何支付或个人资料，不发送收据。
- K：`#thank-you`，信封感谢页、匿名开关、分享入口，以及继续查看项目或了解 NFC 礼物的入口。

入口：Winter 项目详情 → Donate to this project。最低演示金额为 $15，支持最多两位小数。感谢页上的 Diana 是设计中的示例姓名。匿名开关只影响当前预览，不会修改公开 Honour List。

分享按钮在支持系统分享的浏览器中打开分享面板，否则复制公开网页链接；离线打开时会提示需要使用已发布的网址。

## L1–L3 与 M1–M3

- `#gift`：未选尺寸。
- `#gift/loonie`：Loonie 尺寸选中。
- `#gift/quarter`：Quarter 尺寸选中。
- `#coin-help/1`：免费赠礼介绍。
- `#coin-help/2`：手机 NFC 使用说明。
- `#coin-help/3`：购物车使用说明。

感谢页的 Get Free Gift 和项目页的赠礼推广进入尺寸选择。三个尺寸状态的问号均进入 M1；说明页支持底部分页和左右滑动。M3 Continue 返回原来的尺寸状态。下一步仅显示尺寸已选的演示提示，尚未提交领取、邮寄或自提申请。


## N–P 配送与确认流程

- #delivery/pickup：办公室自提（默认）。
- #delivery/mail：邮寄地址及双重邮箱输入。
- #pickup-confirmed：演示取件码、办公时间与导航入口。
- #coin-delivery：演示物流进度。

尺寸选择页下一步进入配送方式。表单检查必填信息、邮箱一致性与加拿大邮编。输入只保存在当前页面内存，不会发送、保存到服务器或创建实际订单；确认码和物流时间是原型示例。View project updates 返回冬季项目详情。
