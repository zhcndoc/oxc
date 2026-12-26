---
title: 类型检查器
description: 使用 tsrs 为 TypeScript 项目执行类型检查和构建，为编辑器提供支持，并配合 Oxlint 进行类型感知检查。
outline: deep
---

# 类型检查器

::: info TypeScript 兼容性
[tsrs 7.1](/blog/2026-12-18-tsrs-7-1) 是首个稳定版，面向 TypeScript 7.1。请参阅 [兼容性状态](https://github.com/oxc-project/tsrs/blob/main/docs/COMPATIBILITY.md)，了解已支持的功能和尚有差距的部分。
:::

[`tsrs`](https://github.com/oxc-project/tsrs) 是 TypeScript 编译器和语言服务器的 Rust 移植版，由 Oxc 孵化。Cloudflare、VoidZero 和 Max Schwenk 正与 TypeScript 团队合作开发。

我们的目标是在保留上游 TypeScript 行为的同时加快类型检查、降低内存用量。Rust 也使编译器能够通过 WebAssembly 在浏览器和其他环境中运行。

## 快速开始 {#quickstart}

安装 [`tsrs`](https://npmx.dev/package/tsrs)，然后用现有的 `tsconfig.json` 运行它。

::: code-group

```sh [npm]
npm add -D tsrs
npm exec -- tsrs --noEmit
```

```sh [pnpm]
pnpm add -D tsrs
pnpm exec tsrs
```

```sh [yarn]
yarn add -D tsrs
yarn run tsrs
```

```sh [bun]
bun add -D tsrs
bun run tsrs
```

:::

## 使用 Oxlint 进行 lint 和类型检查 {#lint-and-type-check-with-oxlint}

安装 `tsrs` 后，Oxlint 1.92.0 及更高版本会自动使用它进行类型感知检查。添加 `--type-check` 以报告 Oxlint 所检查文件的 TypeScript 编译器诊断信息。两项检查会共享一次 TypeScript 分析。配置详情见 [类型感知检查指南](./linter/type-aware)。

```sh
pnpm add -D oxlint tsrs
pnpm exec oxlint --type-aware --type-check
```

当 CI 需要 TypeScript 项目中每个文件（包括 Oxlint 跳过的文件）的诊断信息时，请单独运行 `tsrs --noEmit`。[在 lint 过程中进行类型检查](https://github.com/oxc-project/tsrs/blob/main/tools/tsgolint/README.md#type-checking-in-the-lint-run)

在类型感知检查的基准测试中，Oxlint 使用 `tsrs` 的速度最高达到使用 `tsgolint` v7.0.2007 的 5 倍，内存占用减少约 70%。参见 [发布公告中的基准测试](/blog/2026-11-17-faster-type-aware-linting-with-tsrs#performance)。

## 快速模式 {#fast-mode}

独立编译器默认使用所移植 TypeScript 发行版的检查器设置。传入 `--fast` 可启用自适应检查器数量、额外缓存以及内存优化。该预设仍遵循 `strict` 和 `skipLibCheck` 等编译器选项的原配置。

```sh
pnpm exec tsrs --noEmit --fast
```

快速模式可能会改变对检查顺序或类型实例化限制敏感的程序的诊断信息。排查差异时，可尝试对同一命令传入 `--fast false`。Oxlint 后端默认启用快速模式，可用 `TSRS_FAST=0` 禁用。请参阅 [性能选项](https://github.com/oxc-project/tsrs/blob/main/docs/USAGE.md#performance-options) 和 [基准测试结果](https://github.com/oxc-project/tsrs/blob/main/bench/RESULTS.md)。

## 在编辑器中使用 tsrs {#use-tsrs-in-your-editor}

`tsrs` 包含支持诊断、补全和导航的语言服务器。在 macOS 和 Linux 上，请为 VS Code 安装 [TypeScript Native Preview 扩展](https://marketplace.visualstudio.com/items?itemName=TypeScriptTeam.native-preview)，并在 `.vscode/settings.json` 中将其指向项目依赖所提供的 SDK。

```json
{
  "js/ts.experimental.useTsgo": true,
  "js/ts.tsdk.path": "./node_modules/tsrs/tsdk"
}
```

对于 Windows 和其他编辑器，请参阅 [语言服务器设置指南](https://github.com/oxc-project/tsrs/blob/main/docs/LSP.md#editor-setup)。

## 排查兼容性问题 {#troubleshoot-compatibility}

- 如果配置使用 `baseUrl` 等旧版选项，请查阅 TypeScript 7 移除的选项及其迁移方法。参见 [TypeScript 迁移指南](https://github.com/microsoft/TypeScript/issues/62508#issuecomment-3348649259)。
- 使用已有配置，或手动创建 `tsconfig.json`。目前不支持 `tsrs --init`。参见 [与上游 TypeScript 的差异](https://github.com/oxc-project/tsrs/blob/main/docs/DEFAULTS.md)。
- 如果启动器找不到原生二进制文件，请确认安装时包含可选依赖。受支持的平台见 [兼容性表](https://github.com/oxc-project/tsrs/blob/main/docs/COMPATIBILITY.md)。
- 请按 `tsrs --version` 显示的 TypeScript 版本比较诊断信息。补丁版本号可能不同：`tsrs@7.1.0` 移植自 `typescript@7.1.2`。如果发现差异，请在 [缺陷报告](https://github.com/oxc-project/tsrs/issues) 中附上两个版本、所执行的命令和最小复现。

## 相关链接 {#links}

- [`tsrs` 仓库](https://github.com/oxc-project/tsrs)
- [CLI 用法](https://github.com/oxc-project/tsrs/blob/main/docs/USAGE.md)
- [Node.js API](https://github.com/oxc-project/tsrs/blob/main/docs/NODE_API.md)
- [适用于 Node.js 和浏览器的 WebAssembly](https://github.com/oxc-project/tsrs/blob/main/npm/tsrs-wasm/README.md)
- [浏览器 Playground](https://tsrs-playground.void.app)
- [介绍 tsrs：TypeScript 的 Rust 移植版](https://blog.cloudflare.com/typescript-rust-port/)
