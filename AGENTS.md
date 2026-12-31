# JumpDesk 维护说明（CollinChan002 fork）

这是 metin-aydin/JumpDesk 的中文维护 fork，服务于 JumpServer v4 社区版，连接 Windows 资产走 Lion/Guacamole，不绕过堡垒机。

## 不可回退的改动
- RDP 键盘布局 `en-us-qwerty`（`src/renderer/src/features/rdp/RdpPane.tsx`），上游写死土耳其布局 `tr-tr-qwerty` 是 bug，不要同步回来。
- 简体中文界面：`src/renderer/src/i18n/zh/` 词典与 en 键对齐，默认语言中文，`README.md` 默认中文（英文在 `README.en.md`）。
- 自动更新指向自有 Release（CollinChan002/JumpDesk，`src/main/updater.ts` 的 `REPO` 与 `electron-builder.yml` publish 一致），不要指回上游。只打包 Setup（NSIS）安装版，不再编译 Portable 便携版（用户 2026-12-31 定；工作流 `electron-builder --win nsis`）。旧版（updater 为 no-op）升到带自动更新的版本需手动装一次。
- 版本自动递增：CI 打包前按最新 Release tag `vX.Y.Z`（忽略 `v0.2.12-zh` 这类后缀 tag）计算 patch+1 写入 `package.json`（`npm version <v> --no-git-tag-version --allow-same-version`），保证 >= 仓库内版本且 tag 不冲突；Release tag `v<version>`，名称 `JumpDesk <version> 中文版`，资产含 `dist/*.exe`、`dist/latest.yml`、`dist/*.blockmap`（electron-updater 靠 latest.yml 检查更新）。
- 只打包 Windows：`.github/workflows/build-windows.yml`，push main 触发，打包后发布到版本化 Release。上游全平台 `release.yml` 已在仓库 Actions 里禁用，不要重新启用（macOS 签名/runner 问题）。

## 维护流程
1. 改代码后跑 `npm run typecheck`、`npm run build`、`node dev/i18n-check.mjs`。
2. 提交信息中文或英文均可；不想触发打包时带 `[skip ci]`。
3. push 到 origin（CollinChan002/JumpDesk）main 后 Actions 自动打 Windows 包并发 Release；核对 Release 资产大小/SHA256。
4. 新包同步上传 https://openlist.bxsn.cn/JumpDesk （游客可写，OpenList `/api/fs/put`，File-Path 头 URL 编码）。
5. 同步上游时先看 upstream 新提交，冲突优先保留上面不可回退的改动。

## 环境
- 本地副本：沙箱 `~/workspace/jumpdesk`（origin=fork，upstream=metin-aydin/JumpDesk）。
- 维护执行：Codex CLI `~/workspace/tools/codex/codex-magpie`（默认 DeepSeek 1214 经 ECS magpie）。
