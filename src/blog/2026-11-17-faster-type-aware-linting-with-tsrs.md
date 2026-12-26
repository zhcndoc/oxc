---
title: 使用 tsrs 加速类型感知检查
date: 2026-11-17
outline: deep
authors:
  - cameron
---

<AppBlogPostHeader />

我们正在为 Oxlint 的类型感知检查新增 `tsrs`，作为 `tsgolint` 的替代方案。它是 [Cloudflare 和 VoidZero 在 10 月发布](https://blog.cloudflare.com/typescript-rust-port/) 的 TypeScript Rust 移植版。Cloudflare、Owner.com 和 OpenAI 的团队已用它进行类型感知检查。

我们希望为开发者和代理打造尽可能好用的 Oxlint。tsrs 可带来最高 7 倍的速度以及 75% 的内存用量降幅，缩短编辑器、CI 和代理工作流中的反馈周期。

新后端随 `tsrs` npm 包提供，可沿用 Oxlint 的 CLI 和配置。它可直接用于已经使用 Oxlint 类型感知检查的项目。

<AgentPrompt title="在项目中试用 tsrs" prompt="评估在此项目中使用 Oxlint 的 tsrs 后端。背景见 https://oxc.rs/blog/2026-11-17-faster-type-aware-linting-with-tsrs。使用项目现有的包管理器和 lint 规则。先记录当前的诊断信息、用时和峰值内存，再配置 tsrs 并重复执行检查。调查结果差异，运行项目验证，并报告切换是否带来改善。">

让编码代理配置 tsrs，并在你的项目中测量效果。

</AgentPrompt>

## 性能 {#performance}

`tsrs` 的速度最高达到 tsgolint v7.0.2007 的 5 倍，内存用量减少约 70%。

与 typescript-eslint 相比差距更大。`tsrs` 的速度最高达到其 98 倍，峰值内存最多减少 82%。

![tsrs、tsgolint 和 typescript-eslint 的类型感知检查运行时间及内存用量比较](/blog/2026-11-17-faster-type-aware-linting-with-tsrs/lint-performance.png)

在 Oxlint 中使用 tsrs 时，可以通过一次 TypeScript 分析同时进行类型检查和类型感知检查，避免重复工作。这样一来，最大提速可达 7 倍，内存用量最多减少 75%。

与分别运行 typescript-eslint 和 `tsc` 相比，使用 tsrs 的 Oxlint 速度最高达到 122 倍，峰值内存最多减少 82%。

![同时执行类型检查和类型感知检查时，Oxlint 搭配 tsrs、Oxlint 搭配 tsgolint 和 tsgo，以及 typescript-eslint 搭配 tsc 的运行时间和内存用量比较](/blog/2026-11-17-faster-type-aware-linting-with-tsrs/typecheck-lint-performance.png)

[快速模式](https://github.com/oxc-project/tsrs#fast-mode) 默认启用。它会调整检查器数量，对相关工作分组，启用额外的缓存和内存优化，以提高性能。

## 兼容性 {#compatibility}

tsrs 实现了 tsgolint v7.0.2007 中的全部 61 条规则。目标是保留相同的配置选项、诊断信息、修复和建议，让现有项目以最小的改动完成迁移。

## 试用 {#try-it}

如果使用 Vite+：

```sh
$ vp upgrade # since v1.7.0
$ vp check # or vp lint
```

如果直接使用 Oxlint，请将 Oxlint 和 [`tsrs`](/docs/guide/usage/typechecker) 升级到最新版本。安装后，Oxlint 会自动使用 `tsrs` 进行类型感知检查和类型检查。有关独立类型检查、编辑器设置和快速模式的详情，请参阅 [类型检查器指南](/docs/guide/usage/typechecker)。

```sh
$ pnpm i -D oxlint tsrs
$ pnpx oxlint --type-aware
```

还可以在获取 lint 结果的同时请求类型检查诊断信息：

```sh
$ pnpx oxlint --type-aware --type-check
```

如果已通过 `options.typeAware` 启用类型感知检查，可以继续使用平常的 lint 命令。

## 反馈 {#feedback}

请尝试在某个项目中用 `tsrs` 类型感知检查直接替换 tsgolint，并告诉我们比较结果。欢迎 [报告](https://github.com/oxc-project/tsrs/issues) 输出、修复、运行时间或内存用量方面的差异，帮助我们完善稳定版。[加入 Oxc Discord](https://discord.gg/9uXCAwqQZW)，了解最新变化。

## 后续计划 {#what-s-next}

将 `tsrs` 引入 Oxlint，让 JavaScript 和 TypeScript 工具链更快且更紧密地集成。这两个工具均使用 Rust 编写，因此我们可以探索更深层的集成、减少重复工作，并在 lint 和类型检查中优化性能和内存用量。

我们已在多种项目中试用 tsrs 和 tsrs lint，并将继续提升兼容性和稳定性。我们会持续跟进上游 TypeScript 和 `tsgolint`，缩小差距，并寻找更多优化机会。我们希望为开发者和代理提供同样的体验：全面的检查足够快，可以在每次改动后运行。

## 致谢 {#acknowledgements}

感谢 [Max Schwenk](https://building.owner.com/tsrs) 创建 tsrs，感谢 TypeScript 团队持续提供支持并与我们合作，也感谢所有贡献者。
