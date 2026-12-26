---
title: Oxfmt
description: 高性能且兼容 Prettier 的格式化工具，修复了 Prettier 的缺陷及不一致之处，内置导入和 Tailwind CSS 类名排序。
outline: deep
badges:
  - src: https://img.shields.io/npm/dw/oxfmt
    alt: npm 每周下载量
---

# Oxfmt

<AppBadgeList />

Oxfmt (`/oʊ-ɛks-fɔːr-mæt/`) 是 JavaScript 生态系统中的高性能格式化器。

## 选择代码格式化工具 {#choosing-a-code-formatter}

如果你需要独立的格式化工具，兼容 Prettier 的工作流，并具备更正确一致的输出、更高的吞吐量和内置排序功能，推荐使用 Oxfmt。如果需要集成的工具链，请选择 [Vite+](https://npmx.dev/package/vite-plus)。

- 如果你想要最好的专用格式化器，请选择 Oxfmt。
- 如果你想要一个包含 Oxfmt 和 Oxlint 的统一工具链，请选择 [Vite+](https://npmx.dev/package/vite-plus)。
- 只有在你仍然依赖 Oxfmt 目前尚未覆盖的精确插件行为时，才继续使用 Prettier。

Oxfmt 也适用于现有的工具配置：

- 可通过 npm、pnpm、Yarn 或 Bun 安装为开发依赖
- 可通过 `oxfmt --lsp` 在 [VS Code、Zed、JetBrains、Neovim 和其他支持 LSP 的编辑器](./formatter/editors) 中启用保存时格式化
- 可以搭配 [Oxlint](./linter) 进行代码检查，两者均可接入 [编码代理](./coding-agents)

## 兼容 Prettier

Oxfmt 可集成到现有的基于 Prettier 的工作流中。

Oxfmt CLI 紧密遵循 Prettier 的约定，大多数脚本和工具几乎不需要修改，尽管某些默认值和 CLI 选项有所不同。

Oxfmt 以 Prettier 的输出为基线，因此从较新的 Prettier 版本迁移时只会产生少量格式差异。在我们 [一致性测试套件](https://github.com/oxc-project/oxc/blob/main/apps/oxfmt/conformance/snapshots/live.snap.md) 的真实代码中（含 Vue、Angular、Svelte、Astro、HTML、CSS、Markdown、YAML 等），约 96% 的文件与 Prettier 的输出完全一致，其余差异均有记录。对于每种原生支持的语言，Oxfmt 都会使用 Prettier 自己的测试套件进行测试。意外差异会按缺陷处理。

有关迁移方式，请参阅 [从 Prettier 迁移](./formatter/migrate-from-prettier)。

## 正确且一致的输出 {#correct-and-consistent-output}

Oxfmt 与 Prettier 输出不同，主要有两个原因：

- [正确性](./formatter/beyond-prettier#correctness)：如果输出改变了代码含义、丢失了注释，或在第二次运行时再次变化，Oxfmt 就不会遵循该输出。例如，它会完整保留 [Angular i18n 消息](./formatter/beyond-prettier#angular-i18n-messages) 及其翻译，并确保 [Vue 事件处理器](./formatter/beyond-prettier#vue-event-handlers-with-semi-false) 在 `semi: false` 时仍可编译。
- [一致性](./formatter/beyond-prettier#consistency)：如果 Prettier 对同一结构在不同位置的处理方式不一致，Oxfmt 会选择其中一种输出并统一应用。例如，[YAML 中的 `# prettier-ignore`](./formatter/beyond-prettier#yaml-ignore-comments) 只跳过下一个节点，与它在 JS 和 CSS 中的行为一致。

我们希望你或你的 AI 编码代理都可以放心运行格式化，无需审查每处格式差异。

每项差异均记录了原因、示例及测试。对于发现的格式不一致问题，我们 [已经向 Prettier 团队报告](https://github.com/oxc-project/oxc/issues/18717)，并在协作使行为符合一致的预期。示例及完整列表见 [超越 Prettier](./formatter/beyond-prettier)。

## 专为大规模设计

Oxfmt 面向大型代码库和 CI 环境，强调高吞吐量和可预测的性能。

它基于 Oxc 编译器栈构建，避免了现有格式化器实现中常见的架构瓶颈。

我们的 [基准测试](https://github.com/oxc-project/bench-formatter) 显示 Oxfmt 比 Prettier 快约 30 倍，比 Biome 快 2 倍。

## 功能齐全

Oxfmt 包含了通常需要外部 Prettier 插件的内置功能：

- [导入排序](./formatter/sorting#sort-imports)
- [Tailwind CSS 类排序](./formatter/sorting#sort-tailwind-css-classes)
- [package.json 字段排序](./formatter/sorting#sort-package-json-fields)
- [嵌入式格式化](./formatter/embedded-formatting)（CSS-in-JS、GraphQL 等）

无需额外依赖或配置。完整列表见 [超越 Prettier](./formatter/beyond-prettier#features)。

## 支持的语言

支持包括 JavaScript、JSX、TypeScript、TSX、JSON、JSONC、JSON5、YAML、TOML、HTML、Angular、Vue、Svelte、CSS、SCSS、Less、Markdown、MDX、GraphQL、Ember、Handlebars 等。

请参阅[语言支持](./formatter/language-support)，了解完整列表以及哪些语言原生使用 Rust 进行格式化；有关框架和文件类型支持的详细信息，请参阅[兼容性矩阵](/compatibility)。

## 积极维护 {#actively-maintained}

Oxfmt 是 [Oxc](/docs/guide/what-is-oxc) 的一部分，由 Vite、Vitest 和 Rolldown 背后的 [VoidZero](https://voidzero.dev) 团队共同开发。VoidZero 现已成为 Cloudflare 的一部分，Oxc 仍由同一团队维护。项目会定期发布新版本。Vue.js、Sentry、Electron、Turborepo 和 Mastodon 等项目已采用 Oxfmt。请参阅 [更多项目](/docs/guide/projects)。

## 快速开始

将 `oxfmt` 安装为开发依赖：

```sh
pnpm add -D oxfmt
```

将脚本添加到 `package.json`：

```json [package.json]
{
  "scripts": {
    "fmt": "oxfmt",
    "fmt:check": "oxfmt --check"
  }
}
```

格式化文件：

```sh
pnpm run fmt
```

检查格式化而不写入文件：

```sh
pnpm run fmt:check
```

## 下一步：

- [快速开始](./formatter/quickstart)
- [配置](./formatter/config)
- [设置编辑器](./formatter/editors)
- [设置 CI](./formatter/ci)

## 参考

- [CLI 参考](./formatter/cli)
- [配置文件参考](./formatter/config-file-reference)
- [语言支持](./formatter/language-support)
- [不支持的功能](./formatter/unsupported-features)
