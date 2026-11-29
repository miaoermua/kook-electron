# AGENTS.md

## 项目关系

`miaoermua/kook-electron` 与 `miaoermua/oopz-electron` 是**同源项目**：两者都是把网页版客户端用 Electron 包装成桌面应用，代码结构相同，只有品牌相关内容不同。

对应关系：

| kook-electron | oopz-electron |
|---|---|
| `appId: cn.kook.app` | `appId: cn.oopz.app` |
| `productName: kook-electron` | `productName: oopz-electron` |
| `KOOK` / `kookapp.cn` | `Oopz` / `oopz.cn` |
| `persist:kook` | `persist:oopz` |
| 图标 `icon.png` | 图标 `icon.png`（内容不同） |

## 同步规则（重要）

**修改 Electron 相关代码时，必须同步修改到另一个项目。** 需要同步的内容包括：

- `build.js` —— 构建配置（除 appId / productName 外应完全一致）
- `main.js` —— 主进程逻辑（除品牌字符串与 URL 外应完全一致）
- `.github/workflows/*.yml` —— **必须逐字节一致**，不得出现一边有、另一边没有的情况
- `package.json` 的 `scripts` / `devDependencies` 字段
- `pnpm-workspace.yaml` 与 `pnpm-lock.yaml`（依赖与构建脚本白名单）
- `AGENTS.md` 本身

同步时只替换品牌相关内容，其余保持相同的内容、顺序与格式。

## 版本号约定

**项目适配版本独立于官方客户端版本，两者不要混用。**

- **适配版本号**（`package.json` 的 `version`、PKGBUILD 的 `pkgver`）—— 包装项目自身的版本，两个仓库当前统一为 `2.0.0`。
- **官方客户端版本**（上游网页版本）—— 仅供参考，**不记录到任何版本文件，不触发自动 bump、构建或 Release**。

版本变更规则：

- **上游客户端网页更新不构成项目更新事件**，绝不因此 bump 版本、构建或发布 Release。
- **仅代码 / 功能适配变更才考虑 bump version**（如新增平台支持、修改 `main.js` / `build.js` 的功能逻辑）。
- **仅打包脚本修复**（PKGBUILD 或打包配置的问题修复）按原规则调整 `pkgrel`，不改 `pkgver`。
- 新适配版本发布时 `pkgrel` 重置为 `1`。
- 不设置 `upstreamVersion` 字段，除非出现实际使用场景。

## 依赖管理

**强制使用 pnpm 管理依赖，不要使用 npm 或 yarn。**

- 依赖树以 `pnpm-lock.yaml` 为准，提交时一并更新；不要生成 `package-lock.json`。
- `package.json` 声明 `packageManager`（pnpm 版本），CI 通过 `pnpm/action-setup` 读取它。
- pnpm 11+ 的构建脚本白名单写在 `pnpm-workspace.yaml` 的 `allowBuilds`（旧字段 `onlyBuiltDependencies` 已失效）。
- CI 安装使用 `pnpm install --frozen-lockfile`，构建使用 `pnpm run build`。
- CI 中禁止 electron-builder 自行发布（build.js 设 `publish: 'never'`），Release 由 workflow 的 `action-gh-release` 统一处理。

## 修改前检查

1. 先确认另一个项目对应文件的当前内容，避免覆盖对方已有的改动。
2. 改完后用 `diff` 或 `cmp` 核对：workflow 必须字节一致；`build.js` / `main.js` 除品牌字段外应一致。
3. 两个项目各自独立提交，不要在一个仓库里改另一个仓库的文件。
