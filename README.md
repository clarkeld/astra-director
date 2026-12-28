# Astra Director

一个给 Codex 用的中文剪辑 Skill，适合家庭日常、旅行和舞台录像。

**把本地素材文件夹路径发给 Codex 就能开始。** 它会先确认可以看哪些内容，再从动作、原声和互动里找故事。你选好方向后，它会制作待审版，并把修改意见定位到成片时间。

## 安装

在 Codex 中打开剪辑项目，把下面这句话发给 Codex。

> 请从 https://github.com/clarkeld/astra-director 安装 `skills/astra-director` 到当前项目的 `.agents/skills/astra-director`。请一起安装 22 个预览 MP4，并保留我的已有修改，检查 FFmpeg 和 ffprobe 能否实际使用。缺少依赖先告诉我。

也可以下载 ZIP，解压后把 `skills/astra-director` 整个文件夹复制到项目的 `.agents/skills/`。确认文件路径为 `.agents/skills/astra-director/SKILL.md`。重新打开项目并新建对话，在技能列表中查找 `astra-director`。

## 先看风格

下载并解压[完整安装包](https://github.com/clarkeld/astra-director/archive/refs/heads/main.zip)，用本地浏览器打开 `skills/astra-director/审片台.html`。GitHub 文件页只显示源码。想看转场，可以先试「列车驶过，海出现了」的 0.5 倍慢放。

[海浪片头](skills/astra-director/预览/C01.mp4) · [玫瑰时间轴](skills/astra-director/预览/G03.mp4) · [列车遮挡](skills/astra-director/预览/T02.mp4) · [纸鹤谢幕](skills/astra-director/预览/S01.mp4) · [全部样片及署名](skills/astra-director/风格库.md)

## 你可以随时改变主意

- 只找故事时说“先看看，别剪”。
- 想比较视觉方向时说“先给我看两种片头”。
- 想全权交给它时说“你来选，直接剪一版”。
- 审片时说“第 12 秒换个镜头，保留原声，其他地方不动”。

[简明使用说明](skills/astra-director/使用说明.md) · [风格手法与出处](skills/astra-director/风格库.md)

## 本地工作台

安装后，打开 Skill 文件夹里的 `审片台.html`，可以筛选 22 张风格卡、标记喜好、整理本片清单。点击封面播放 22 段无声演示，支持慢放和「看关键处」。请保留同目录的 `预览` 文件夹。媒体约 18 MB，观看无需安装剪辑软件。选用风格只表示借鉴手法，使用第三方素材前请[核对相关权利](skills/astra-director/风格库.md#素材使用边界)。交付影片时，Codex 会在影片工作目录生成独立的审片页，支持按帧批注和版本对比。批注和喜好保存在当前浏览器，需主动交接，换设备前请备份。

## 工具与隐私

- 本机剪辑和检查使用 FFmpeg 与 ffprobe。定制片名可选用 Node.js、React、Remotion 和兼容浏览器。仓库不含这些软件。
- 看片、听音、生图和生成音效取决于当前会话的工具与授权。无法直接看听时会说明覆盖范围，可结合你的看片笔记继续。旁白默认交付文案，供真人录制或剪映朗读。
- 私人素材建议只给本地路径。工作流要求原片只读，传输画面、声音和衍生信息前另行征得同意。自动剪辑不包含付费、对外发布或删除原片。
- 请把素材、审片页、偏好和产物保存在公开仓库之外。不要将填入个人数据的审片页替换到仓库模板中。
