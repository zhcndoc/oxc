---
title: 什么是 Oxc？
description: 最快的 JavaScript 和 TypeScript 工具链。
---

# 什么是 Oxc？

/oʊ ɛks siː/

Oxidation Compiler 是一套用 Rust 编写的高性能 JavaScript 和 TypeScript 工具集合。

Oxc 是 [VoidZero](https://voidzero.dev) 对 JavaScript 统一、高性能工具链愿景的一部分。它为 [Rolldown](https://rolldown.rs)（[Vite 8 的 bundler](https://vite.dev/blog/announcing-vite8)）提供支持，并推动下一代超快开发工具无缝协作。

<sub>\* Oxidation 是产生锈的化学过程</sub>

## 全栈最快的工具

Oxc 专注于整个工具链的性能。这包括解析、模块解析、lint 检查、格式化、转换和压缩。

## 理念

Oxc 围绕几个核心理念构建。

### 性能是一项特性

Oxc 将速度视为产品需求。更快的工具可以改善本地反馈循环并降低 CI 成本。性能回归被视为缺陷。

### 一个工具链，共享构建块

Oxc 是一套套件。像 lint 工具、格式化工具、解析器、转换器、压缩器和解析器这样的工具都是基于共享组件构建的。这减少了重复工作，并使整个栈的行为更加一致。

### 正确性与清晰的边界

Oxc 旨在做到正确且可预测。当行为与其他工具不同时，应记录这些差异。兼容性是一项特性，而非偶然。

### 实用的开发者体验

Oxc 专注于适用于真实项目的工作流。默认值应当合理，配置应当易懂，输出应当稳定。

## 你能获得什么

Oxc 包括终端用户工具和可复用的编译器构建块：

- [Oxlint](/docs/guide/usage/linter) 是最快的 JavaScript 和 TypeScript 代码检查工具。它致力于兼容 ESLint 生态系统。
- [Oxfmt](/docs/guide/usage/formatter) 是最快的代码格式化工具。它致力于提供与 Prettier 兼容的格式化功能。
- [类型检查器](/docs/guide/usage/typechecker)（`tsrs`）是 TypeScript 7.1 编译器和语言服务器的 Rust 移植版。
- [Parser](/docs/guide/usage/parser) 是最快的 JavaScript 和 TypeScript 解析器，并为工具链提供 AST。
- [Transformer](/docs/guide/usage/transformer) 提供最快的 TypeScript、JSX 和现代 JavaScript 转换功能。
- [Minifier](/docs/guide/usage/minifier) 是用于生产环境输出的最快压缩器。
- [Resolver](/docs/guide/usage/resolver) 是面向 JavaScript 和 TypeScript 项目的最快模块解析器。
- [TypeScript Runner](/docs/guide/usage/oxc-node) 可直接在 Node.js 中运行 TypeScript 和 JSX。

你可以单独使用每个工具，也可以将它们作为一个工具链一起使用。

## Oxc 适合谁

- **应用和库开发者** 希望在本地和 CI 中拥有最快的 lint 和 format 循环。
- **工具链和平台团队** 希望拥有大规模的快速编译器级基础架构。
- **工具作者** 希望为 JS 工具获取快速可复用的 crates 或 npm 包。
