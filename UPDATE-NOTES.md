# 本轮更新

更新对象：high-fi prototype 2 中选中的八个页面。

- A1 Welcome：保留新版标题与按钮位置、底部固定布局。
- A2 Stories：故事示意卡片按最新设计上移 20px。
- A3 Story coin：更换为最新带厚度和挂环的硬币，删除旧的 tap 提示，并更新 NFC 文案。
- B–E：加入 Winter、Spring、Summer、Fall 四季项目列表，使用 Figma 中的项目照片、状态和文案。
- F：加入冬季项目详情，包括筹款进度、故事、邻居留言与底部导航。

## 可操作内容

- See projects 进入 Winter 项目列表。
- 四季切换，包括滑动的选中背景。
- Winter 项目卡片进入详情；返回按钮回到 Winter。
- 其他项目卡片打开对应的简介弹窗。
- Read more 打开已提供故事的阅读弹窗。
- 赠品推广打开 NFC coin 介绍入口。
- 进度条进入动画、卡片图片轻缩放、按钮点击反馈和页面淡入。
- 系统设置为减少动态效果时，关闭相关动画。

## 尚未接入

真实捐款、邮件、NFC 写入、完整 Stories 列表、全部 23 条留言与其他项目的完整详情。相应入口会明确提示预览范围。

## 安装到现有网站

将本更新包解压，把文件复制到网站目录中并替换同名文件。不要删除现有的 .git 文件夹。

主要改动文件为 app.js、index.html，新增 projects.js、projects.css 和 assets 中的项目素材；保留了现有 styles.css 的底部固定布局。

先在本地打开 index.html 检查，确认后再提交并推送到 GitHub。此更新包尚未执行 Git 提交或线上发布。
