# Five Nights at Lust 简体中文补丁

沿用游戏内置的 1,299 个简中对白块，默认启用简体中文。修订序章口吻、机械人偶称呼、任务文案及残留外语，修正字号标签。

**适配游戏版本 0.4.2.3** · Windows x64 · Android · 汉化日期 2026-12-19 · 非官方汉化 · 仅限成年人

游戏更新后，我可能没法及时跟进汉化。如果新版本用不了补丁，或发现漏译、错译，欢迎[提交 Issue](https://github.com/QianLieXian/Five-Nights-at-Lust-Chinese-Patch/issues/new)。请写明游戏版本、补丁版本和遇到问题的位置，有截图更好。请勿上传游戏本体或存档。

## Android 版 · 0.4.2.3

1. 在 **Windows x64 电脑** 上下载 [Five-Nights-at-Lust-Android-ZH-CN.bat](https://github.com/QianLieXian/Five-Nights-at-Lust-Chinese-Patch/releases/download/v1.0.0/Five-Nights-at-Lust-Android-ZH-CN.bat)，与对应的原版 APK 放在同一可写文件夹。不要在手机上运行 BAT。
2. 安装 [JDK 17 或更高版本](https://adoptium.net/temurin/releases/)，确保命令行能运行 java 和 keytool。双击 BAT。缺少 Node.js 24 或 Android Build Tools 35.0.0 时，可按提示输入 y 下载并校验。建议预留 4 GB 空间。
3. 看到 OK 后，把同目录的 **Five-Nights-at-Lust-0.4.2.3-ZH-CN.apk** 传到手机安装。原版 APK 保持不变。此补丁不含游戏、签名私钥或存档。

**安装前先备份存档。** 中文包与原版包名相同、签名不同，通常不能覆盖安装。卸载原版可能清空本地存档，无法确认备份可用时请保留原版。补丁首次运行会在 **%LOCALAPPDATA%\ItchChinesePatch** 创建本机签名文件。请私下备份其中的 Five-Nights-at-Lust.p12 和配套密码文件，后续更新要沿用相同密钥。不要把它们发到 Issues。

适配的原版 APK SHA-256 为 **4dc22bfac5c61b0c5d4d11da45b8b8a21d7caaf817b139280ae0afa3129d89f2**。

安卓 BAT SHA-256 为 **4f96eaddbad77b392abf7b837c296d8f4f3fb5f4373bb533af0919f9849e4ba5**。

已验证打包、签名和对齐，未在安卓真机上完整试玩。

安卓源码在 android 目录。运行 powershell -NoProfile -File .\build-android.ps1 可重新生成安卓 BAT。

## Windows 版下载与安装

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
