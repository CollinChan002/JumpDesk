# JumpDesk 维护说明（CollinChan002 fork）

这是 metin-aydin/JumpDesk 的中文维护 fork，服务于 JumpServer v4 社区版，连接 Windows 资产走 Lion/Guacamole，不绕过堡垒机。

## 不可回退的改动
- RDP 键盘布局 `en-us-qwerty`（`src/renderer/src/features/rdp/RdpPane.tsx`），上游写死土耳其布局 `tr-tr-qwerty` 是 bug，不要同步回来。
- 简体中文界面：`src/renderer/src/i18n/zh/` 词典与 en 键对齐，默认语言中文，`README.md` 默认中文（英文在 `README.en.md`）。
- 自动更新已禁用，避免上游覆盖修复。
- 只打包 Windows：`.github/workflows/build-windows.yml`，push main 触发，打包后发布到 Release `v0.2.12-zh`。上游全平台 `release.yml` 已在仓库 Actions 里禁用，不要重新启用（macOS 签名/runner 问题）。

## 维护流程
1. 改代码后跑 `npm run typecheck`、`npm run build`、`node dev/i18n-check.mjs`。
2. 提交信息中文或英文均可；不想触发打包时带 `[skip ci]`。
3. push 到 origin（CollinChan002/JumpDesk）main 后 Actions 自动打 Windows 包并发 Release；核对 Release 资产大小/SHA256。
4. 新包同步上传 https://openlist.bxsn.cn/JumpDesk （游客可写，OpenList `/api/fs/put`，File-Path 头 URL 编码）。
5. 同步上游时先看 upstream 新提交，冲突优先保留上面四项改动。

## 环境
- 本地副本：沙箱 `~/workspace/jumpdesk`（origin=fork，upstream=metin-aydin/JumpDesk）。
- 维护执行：Codex CLI `~/workspace/tools/codex/codex-magpie`（默认 DeepSeek 1214 经 ECS magpie）。
