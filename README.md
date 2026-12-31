[简体中文](README.md) | [English](README.en.md)

<p align="center">
  <img src="build/icons/256x256.png" width="112" alt="JumpDesk 标志">
</p>

<h1 align="center">JumpDesk</h1>

<p align="center">
  一款<strong>由 AI 驱动</strong>、跨平台的
  <a href="https://github.com/jumpserver/jumpserver">JumpServer</a> 桌面客户端。
</p>

<p align="center">
  <a href="https://github.com/metin-aydin/JumpDesk/actions/workflows/ci.yml"><img src="https://github.com/metin-aydin/JumpDesk/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="许可证：MIT"></a>
</p>

JumpDesk 把你的 JumpServer 资产变成一个有 AI 协助的桌面工作区：浏览服务器树，在标签页和分屏视图中打开 SSH、SFTP
和 RDP 会话，运行代码片段，并通过高亮和告警跟踪日志。其内置的
**AI 助手**能把自然语言转成 shell 命令，解释你在终端中选中的错误以及它捕获到的告警，
还能为你编写代码片段和告警规则，并可使用你选择的服务商，包括本地模型。
它支持 JumpServer v4（社区版），可运行于 Linux、Windows 和 macOS。

> JumpDesk 是一个独立项目，与 JumpServer 团队无关。

![网格布局的四个 SSH 会话，带日志高亮和代码片段面板](docs/screenshots/split-view.png)

## AI 助手

JumpDesk 把 AI 带入终端工作流程，但不会夺走你的控制权：每条建议都会被写入
命令行或表单中，在你按下回车或保存之前，什么都不会运行。

![终端中选中的异常，由 AI 解释并给出排查命令](docs/screenshots/ai-explain.png)

- **解释你选中的内容。** 在任意终端中选中一个错误、一段堆栈跟踪或一段日志摘录，然后点击 **Explain（解释）**。
  AI 会告诉你它的含义和需要检查什么，并建议排查命令，你可以一键把它们写入
  命令行。
- **解释告警。** 向 AI 询问告警面板中的任意告警；告警行会连同它之前打印的几行一起发送，
  因此回答带有上下文。
- **用自然语言生成命令。** 在终端中按两次 Ctrl+Space，描述你的需求（例如“哪些日志文件
  占用空间最大？”），然后从建议的命令中选一条。后续追问会保留对话上下文。
- **AI 编写的代码片段。** 在代码片段编辑器中描述一个片段，即可得到名称和命令；保存之前，
  还可以让 AI 解释任意命令。
- **AI 编写的告警和高亮规则。** 描述你想捕获的内容，可选地粘贴一行示例，即可得到单词或
  正则表达式，并当场用你的示例进行测试。
- **你的服务商，你的模型。** Anthropic (Claude)、OpenAI、Google Gemini、Azure OpenAI，或任意 OpenAI 兼容的
  服务器，例如 Ollama、LM Studio 或 vLLM，可完全使用本地模型。模型列表会使用你的密钥
  从服务商处加载。
- **内置安全机制。** 建议的命令会经过本地规则检查，并标记为*谨慎（Caution）*或*危险（Dangerous）*；
  危险命令甚至在写入提示符之前就需要额外确认。提示词会把终端
  文本视为不可信数据，因此不会遵循隐藏在输出中的指令。

| | |
| --- | --- |
| ![在终端中选中错误后显示 Explain 按钮](docs/screenshots/ai-explain-selection.png) | ![发送前显示告警行及其前面的几行](docs/screenshots/ai-alarm.png) |
| **Explain（解释）**会出现在你在终端中选中的任意文本旁。 | **向 AI 询问告警**：你能确切看到将要发送的内容，并加以确认。 |
| ![终端中的 AI 建议](docs/screenshots/ai-assist.png) | ![代码片段编辑器中由 AI 编写的片段](docs/screenshots/ai-snippet.png) |
| 按两次 Ctrl+Space **询问 AI**；选一条命令，它会被写入提示符，只有按下回车才会运行。 | **根据描述生成代码片段**：AI 建议名称和命令，由你决定保存什么。 |
| ![用示例行测试的 AI 告警规则建议](docs/screenshots/ai-rule.png) | ![带功能开关和服务商的 AI 设置](docs/screenshots/settings-ai.png) |
| **根据描述生成规则**，每条都会用你的示例行进行测试。 | **AI 设置**：逐个开启或关闭 AI 功能，并选择服务商和模型。 |

**隐私。** AI 功能是可选的，每项功能在**设置 → AI**中都有自己的开关。JumpDesk 绝不会自行发送服务器
数据：对于命令、代码片段和规则，只会发送你输入的内容和服务器类型（例如 Linux）。
终端文本仅在你请求解释时发送，而且只有在 JumpDesk 向你展示了确切文本、你按下了
**Send（发送）**之后才会发送。API 密钥使用操作系统密钥环加密，永不再显示，也永不
包含在导出文件中。

## 功能

- **使用 JumpServer 自身的登录页登录**（LDAP、MFA 和 SSO 均可照常工作）。会话使用与
  Web 界面相同的 HTTPS 连接，因此无需开放额外端口。
- **服务器树和搜索**，支持标签、收藏、悬停卡片和多选连接。
- **终端（SSH/Telnet）**基于 xterm.js 构建：分屏视图（并排、上下堆叠、网格）、广播输入、可拖到
  独立窗口再拖回的标签页、终端搜索、关键词高亮，以及带桌面
  通知的告警规则。
- **Shell 集成**：命令和文件自动补全、命令历史、彩色命令行、本地 IP 检测。
- **代码片段**可按需运行或在连接时自动运行；保存的布局可分组到文件夹中（也会出现在左侧
  树和系统托盘中）；另有命令面板。
- **文件管理器（SFTP）**，支持上传和下载。
- **RDP** 会话，通过 JumpServer 的 Guacamole 网关。
- **AI 助手（可选）**：用自然语言生成命令、解释选中的输出和告警、AI 编写的
  代码片段以及告警/高亮规则；支持 Anthropic、OpenAI、Google Gemini、Azure OpenAI 和本地
  OpenAI 兼容服务器。见 [AI 助手](#ai-助手)。
- **服务器状态条（可选）**：在标题栏下方的一条状态条中显示 Linux 服务器的 CPU、内存、磁盘和负载，并附
  详情卡片；由会话中的一个小型后台循环测量，无需在服务器上安装任何东西。
- **加密导出/导入**代码片段、规则、高亮、布局和设置（`.jumpdesk` 文件）。
- **应用内更新**，来自 GitHub Releases，适用于 AppImage、.deb、Windows 安装程序和 macOS 构建版本；便携版
  Windows 构建会链接到新版本的下载页。
- 英文和土耳其文界面、浅色和深色主题、按用户保存的本地设置。

## 截图

| | |
| --- | --- |
| ![服务器地址界面](docs/screenshots/sign-in.png) | ![带悬停卡片的服务器树和主页视图](docs/screenshots/servers.png) |
| **登录**任意 JumpServer：输入其地址，然后使用它自身的登录页（LDAP、MFA 和 SSO 均可照常工作）。 | **服务器树**，带文件夹、收藏、最近连接和悬停卡片。 |
| ![终端中的命令自动补全](docs/screenshots/autocomplete.png) | ![列出捕获到的异常的告警面板](docs/screenshots/alarms.png) |
| 来自历史、代码片段和远程文件的**自动补全**，在列表中移动时会内联预览。 | **告警规则**在任意会话中捕获单词或正则表达式并通知你。 |
| ![文件管理器面板](docs/screenshots/files.png) | ![带彩色日志级别的高亮面板](docs/screenshots/highlights.png) |
| 当前会话的**文件管理器（SFTP）**：浏览、上传、下载。 | **高亮**为终端输出中的单词或正则表达式着色，例如日志级别。 |
| ![命令面板](docs/screenshots/command-palette.png) | ![导出对话框](docs/screenshots/export.png) |
| **命令面板**（Ctrl+Shift+P），涵盖每个操作、标签页、布局和代码片段。 | **加密导出/导入**代码片段、规则、高亮、布局和设置。 |

截图是针对内置的模拟服务器生成的，命令为 `npm run build && npm run screenshots`。

## 下载

从 [Releases](https://github.com/metin-aydin/JumpDesk/releases/latest) 页面获取最新版本：

| 平台 | 文件 | 更新方式 |
| --- | --- | --- |
| Linux | `JumpDesk-<version>.AppImage`（设为可执行后运行） | 应用内 |
| Debian、Ubuntu | `jumpdesk_<version>_amd64.deb` | 应用内（会要求输入密码） |
| Windows | `JumpDesk-<version>-Setup.exe` | 应用内 |
| Windows，免安装 | `JumpDesk-<version>-Portable.exe` | 下载页 |
| macOS (Apple Silicon) | `JumpDesk-<version>-mac-arm64.dmg` | 应用内 |
| macOS (Intel) | `JumpDesk-<version>-mac-x64.dmg` | 应用内 |

JumpDesk 会在启动后不久以及每六小时检查一次新版本。发现新版本时会显示
通知；**设置 → 更新**可下载、安装它并重启应用。未经询问，不会下载或安装任何东西，
自动检查也可以在那里关闭。

## 开发

要求：Node.js 20 或更新版本。

```bash
git clone https://github.com/metin-aydin/JumpDesk.git
cd JumpDesk
npm install
npm run mock       # 在 http://127.0.0.1:18080 运行模拟 JumpServer（任意用户名，密码：demo）
npm run dev:mock   # 针对模拟服务器运行应用
npm run dev        # 运行应用；在起始界面输入你的 JumpServer 地址
```

检查：

```bash
npm run typecheck
node dev/i18n-check.mjs          # 每条界面字符串都有英文翻译
node dev/alarm-detector.test.mjs # 单元测试（也包括 ai-safety、ai-providers）
npm run build && node dev/e2e/smoke.mjs   # 针对模拟服务器运行端到端测试
```

在 Linux 上，应用在 XWayland 下运行（`--ozone-platform=x11`），以便标签页可以在窗口之间拖动；设置
`JUMPDESK_WAYLAND=1` 可改用 Wayland。终端使用 WebGL 绘制；设置 `JUMPDESK_DISABLE_WEBGL=1` 可改用 DOM
渲染器（用于 GPU 出现问题时）。

## 分支与发布

- `main` 只能通过拉取请求（pull request）变更。工作在从 `main` 创建的 `development` 分支上进行；将它
  合并进 `main` 的拉取请求会发布一个版本，随后该分支会被删除。
- 每次合并进 `main` 都会发布一个版本。
  [Release 工作流](.github/workflows/release.yml)会选定版本号，构建 Linux、Windows 和 macOS 软件包，并将它们
  附到一个新的 GitHub release 上，应用内更新程序随后会向用户提供该版本。
- 该拉取请求的描述会成为发布说明（见
  [拉取请求模板](.github/pull_request_template.md)）；如果为空，则会列出自上一
  版本以来的提交标题。
- 每个版本都会提升补丁号（0.2.0 → 0.2.1 → …）。如需新的次版本或主版本，请在 `development` 上设置 `package.json` 中的 `version`
  （例如 `0.3.0`）；下一个版本会使用它。

## 打包

```bash
npm run build && npx electron-builder --linux       # AppImage + deb
npx electron-builder --win portable --x64            # Windows 便携版
npx electron-builder --mac                           # macOS dmg + zip（Apple Silicon 和 Intel；仅限 macOS）
```

macOS 应用的发布构建使用 Developer ID 证书签名，并经 Apple 公证。Release
工作流会读取以下仓库密钥：`CSC_LINK`（base64 编码的 `.p12` 证书）、`CSC_KEY_PASSWORD`、
`APPLE_ID`、`APPLE_APP_SPECIFIC_PASSWORD` 和 `APPLE_TEAM_ID`。没有这些密钥时，本地 macOS 构建将不签名。

## 问题与贡献

欢迎在 [GitHub Issues](https://github.com/metin-aydin/JumpDesk/issues) 提交错误报告和功能请求。
拉取请求请提交到 `main` 分支。
面向用户的文本在源码中以土耳其文编写，并通过 `src/renderer/src/i18n/en/` 翻译；在开启拉取请求之前，
请运行 `node dev/i18n-check.mjs`。

## 许可证

[MIT](LICENSE)。`swagger.json` 是 JumpServer 的 API 描述（GPLv3），保留作参考。

## 代码签名

Windows 发布包的代码签名政策见 [CODE_SIGNING.md](CODE_SIGNING.md)。Free code signing provided by SignPath.io, certificate by SignPath Foundation.
