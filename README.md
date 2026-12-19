# Five Nights at Lust 简体中文补丁

沿用游戏内置的 1,299 个简中对白块，默认启用简体中文。修订序章口吻、机械人偶称呼、任务文案及残留外语，修正字号标签。

**适配游戏版本 0.4.2.3** · Windows x64 · 汉化日期 2026-12-19 · 非官方汉化 · 仅限成年人

游戏更新后，我可能没法及时跟进汉化。如果新版本用不了补丁，或发现漏译、错译，欢迎[提交 Issue](https://github.com/QianLieXian/Five-Nights-at-Lust-Chinese-Patch/issues/new)。请写明游戏版本、补丁版本和遇到问题的位置，有截图更好。请勿上传游戏本体或存档。

## 下载与安装

1. 从 [最新正式版](https://github.com/QianLieXian/Five-Nights-at-Lust-Chinese-Patch/releases/latest) 下载 **Five-Nights-at-Lust-ZH-CN.bat**，无需下载 Source code。
2. 关闭游戏，把 BAT 放到原版 FiveNightsatLust.exe 同一目录。请使用可写目录，勿以管理员身份运行。
3. 双击 BAT，看到安装完成后运行 **CN-Patch\Play-CN.bat**。

## 运行环境

需要 Windows PowerShell 5.1 和 Node.js 24 或更新版。缺少 Node.js 时，安装器会询问是否从 nodejs.org 下载便携版 24.14.0，校验 SHA-256 后仅在临时目录使用。也可以预先安装 [Node.js](https://nodejs.org/) 后离线运行。 需要原版自带的简中翻译和 NotoSansSC.ttf。

## 版本核对与卸载

安装器校验 game/prologue.rpy 的 SHA-256。不同版本请勿强装。

    5276215d5815341b661c19ca362600500b3719450ec2978ff50cd3914f41ceb8

补丁在本机从原版生成独立副本，请预留至少一份游戏的空间。原版文件不改动，游戏可能共用用户存档。卸载或升级前请备份存档，再移走 CN-Patch 文件夹。安装中断时可检查同级 CN-build- 开头的临时目录。

## 维护译文

修改 [中文源文件](src/zh-CN.json) 的译文，保留键名、占位符与控制标记。 键为序章对白序号，术语和界面修订见 src/install.js。 在仓库根目录执行 powershell -NoProfile -File .\build.ps1 生成 BAT。提交问题时请提供游戏版本、场景及文字截图，勿上传游戏包或私人存档。

本仓库仅提供非官方翻译与安装工具，不含游戏本体、原版资源、字体或存档。请自行取得正版游戏。译文使用 AI 辅助制作，未逐条实机通关验证，图片内文字可能保留原文。
