# Code signing policy / 代码签名政策

Free code signing provided by SignPath.io, certificate by SignPath Foundation.

## English

JumpDesk (Chinese maintenance fork) Windows binaries are code-signed so users can verify the publisher and that the download has not been tampered with.

- **What is signed**: only Windows artifacts (installer and portable executables) built by GitHub Actions from this repository (`CollinChan002/JumpDesk`). No locally built or third-party binaries are signed.
- **Approval**: every signing request is manually approved by the maintainer before the signed artifact is published. There is no automatic signing of arbitrary builds.
- **Maintainer / approver**: CollinChan002 (repository owner).
- **Source**: all signed releases are built from the public source code in this repository under the MIT license; the build workflow is `.github/workflows/build-windows.yml`.
- **Attribution**: Free code signing provided by SignPath.io, certificate by SignPath Foundation.

## 简体中文

JumpDesk（中文维护 fork）的 Windows 程序经代码签名，用户可验证发布者身份，并确认下载文件未被篡改。

- **签名对象**：仅限由 GitHub Actions 从本仓库（`CollinChan002/JumpDesk`）构建的 Windows 产物（安装版与便携版 exe）。不为本地构建或第三方二进制签名。
- **人工批准**：每次签名请求都由维护者人工批准后才发布签名产物，不存在对任意构建的自动签名。
- **维护者 / 批准人**：CollinChan002（仓库所有者）。
- **源码**：所有签名发布均由本仓库公开源码（MIT 协议）构建，构建工作流为 `.github/workflows/build-windows.yml`。
- **归属**：Free code signing provided by SignPath.io, certificate by SignPath Foundation.
