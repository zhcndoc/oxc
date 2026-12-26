# React 编译器

Oxc 的 [React Compiler](https://react.dev/learn/react-compiler) 支持已可用于生产环境。编译器会自动对 React 组件和钩子进行记忆化。

Oxc 采用 [React Compiler 的 Rust 移植版](https://github.com/react/react/pull/36173)，它直接在 Oxc 的 AST 上运行。该移植版已迁到 GitHub 的 React 组织，位于 [react/compiler](https://github.com/react/compiler)。

## 通用用法

安装专用的 React 转换软件包：

```sh
pnpm add -D oxc-transform-react
```

```js
import { transform } from "oxc-transform-react";

// React Compiler is enabled by default with a React 19 target.
const result = await transform("App.jsx", sourceCode);

// Or configure it explicitly.
const configuredResult = await transform("App.jsx", sourceCode, {
  reactCompiler: {
    // React 运行时版本目标。`'17'` 和 `'18'` 需要
    // `react-compiler-runtime` 包；`'19'` 将运行时包含在 `react` 中。
    target: "19", // '17' | '18' | '19'
  },
});
```

传入 `reactCompiler: false` 可禁用 React Compiler。省略此选项将使用默认配置启用它。

文件名包含 `node_modules` 的文件默认会被跳过。提供 `reactCompiler.sources` 白名单会替换默认过滤器，因此可以显式选择依赖项。

## 当 React Compiler 无法工作时

React Compiler [需要原始源代码](https://react.dev/learn/react-compiler/installation)：它必须在任何其他转换之前看到 JSX。会先重写 JSX 的插件会破坏这一点。示例：

- [`@emotion/babel-plugin`](https://emotion.sh/docs/@emotion/babel-plugin) 以及其他 `css` prop / JSX pragma 转换。
- [`@babel/plugin-transform-react-constant-elements`](https://babeljs.io/docs/babel-plugin-transform-react-constant-elements) 和 `-inline-elements`，它们会提升或内联 JSX。

这就是为什么 Oxc 会在自身的 JSX 转换之前运行 React Compiler。

违反 [React 规则](https://react.dev/reference/rules)的代码也会被跳过，而不是进行优化——例如内部可变性，或基于可观察变更构建的库（如 MobX 的 `observer()`）。

要定位这类代码，可以使用 Oxlint 提供的 [由 React Compiler 支持的规则](/blog/2026-08-18-react-compiler-support#oxlint)。这些规则会以仅 lint 模式运行同样的分析，并报告特定类别的违规。
