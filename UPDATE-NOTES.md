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

## 2026-11-29 — Community Stories
- Added Q1 list, R donor notes, S1 impact stories and S2 playback preview state.
- Stories navigation opens #community. Project tabs link #impact/winter and #community-notes/winter.
- Post supports anonymous notes, validates input and safely renders text. Notes live in memory only and reset on refresh; no server or browser storage.
- Audio controls demonstrate a 30-second playback state; no audio file is connected.
- Verified three viewport sizes, fixed navigation, posting, tab persistence, reload reset, text escaping and existing routes.


- Playback now expands into a seekable progress bar with remaining time. Separate waveform animates during playback and stops when paused; currently simulated until audio files are supplied. Verified seeking, pause, finish and replay.


- All three story players now use assets/Winter01.mp3. Progress, remaining duration, pause and seeking follow the real audio. Web Audio analysis drives the waveform on HTTP/HTTPS; file previews retain animated bars. Leaving a route stops playback. Verified actual playback and seeking using a local HTTP server.


- Added T (#completed/winter) and Q2 (#community/completed) from Figma. S1 Open now links to T. T back and Explore open projects both link to Q2. Q2 shows summer open at 0%, winter/games/fall completed at 100%. Existing Winter01.mp3 playback retained. Verified navigation, assets and fixed bottom navigation at three viewport sizes.


- Entering T enables summer mode for the current tab, retained on refresh: Winter/Games/Spring completed at 100%, Summer open at 0%, Fall opens Sep 30. Navigation uses Q2. T Finished resets winter mode and returns to S1. Verified all season tabs, reload persistence and reset.


- Added U1 confirmation overlay on Q2 summer favourite button, with cancel and local prototype linking. Added S3 (#summer-story) with three summer photos and stories; audio slots intentionally empty. Summer notes kept separate from winter notes. Verified modal actions, badges, S3 links, images, notes and mobile layout.


- Link to my NFC coin now calls NDEFReader.write with a URL record for https://magicmenma.github.io/CFSGE-Seasonal-Giving/#summer-story and overwrite enabled. Updates NFC badges only on successful hardware API completion. Includes unsupported/HTTPS guidance, permission and write errors, retry, cancel/route abort and 60-second timeout. Mock API tests passed; physical Android NFC test pending.


- Simplified NFC states: unsupported browser shows yellow warning and disabled write button; Apple devices attempt clipboard copy on click and show NFC Tools instructions with retry/manual fallback. Android waiting shows local guide-tap.png and focused instructions plus Cancel. Confirmed clipboard outcomes, mock NFC success/errors/retry/cancel, and mobile visuals.


- S3 audio enabled: Summer01.mp3 / The first float, Summer02.mp3 / A skill to share, Summer03.mp3 / A summer worth drawing. Each player uses its own real duration, seeking and audio-driven waveform; playback remains exclusive. Summer and winter playback tests passed.

