---
title: "类型感知 Lint | Oxlint"
description: 使用类型信息进行 lint。
---

# 类型感知 Lint

类型感知检查会启用依赖 TypeScript 类型系统的规则，例如检测未处理的 Promise 或不安全的赋值。Oxlint 为这些规则提供两个后端：[`tsgolint`](https://github.com/oxc-project/tsgolint) 和 [`tsrs`](https://github.com/oxc-project/tsrs)。两者使用相同的 Oxlint CLI 标志和配置。

类型感知检查目前支持 typescript-eslint 的 [62 条类型感知规则中的 60 条](https://github.com/oxc-project/tsgolint/tree/main?tab=readme-ov-file#implemented-rules)。规则覆盖率、性能和兼容性仍在持续改进。

## 概览

Oxlint 将职责划分给两个组件：

- **Oxlint（Rust）**
  负责文件遍历、忽略逻辑、配置、非类型感知规则以及报告输出。

- **类型感知后端（`tsgolint` 或 `tsrs`）**负责构建 TypeScript 程序、执行类型感知规则，并向 Oxlint 返回结构化诊断信息。

<a id="installation"></a>

## 安装

::: tip 使用 tsrs 代替 tsgolint
要试用基于 Rust 的后端，请升级 Oxlint 并安装 `tsrs` 代替 `oxlint-tsgolint`，例如运行 `pnpm add -D oxlint@latest tsrs@latest`。安装后 Oxlint 会自动使用 `tsrs`。可照常使用 `--type-aware` 或 `options.typeAware: true`。详情见 [tsrs 发布公告](/blog/2026-11-17-faster-type-aware-linting-with-tsrs#try-it)。
:::

要将 `tsgolint` 用作后端，请安装 `oxlint-tsgolint`：

::: code-group

```sh [npm]
npm add -D oxlint-tsgolint@latest
```

```sh [pnpm]
pnpm add -D oxlint-tsgolint@latest
```

```sh [yarn]
yarn add -D oxlint-tsgolint@latest
```

```sh [bun]
bun add -D oxlint-tsgolint@latest
```

:::

## 运行类型感知 lint

你可以在以下任一位置启用类型感知 lint：

- CLI 标志：`--type-aware`
- 根配置：`options.typeAware: true`

CLI：

```bash
oxlint --type-aware
```

根配置：

::: code-group

```json [.oxlintrc.json]
{
  "options": {
    "typeAware": true
  }
}
```

```ts [oxlint.config.ts]
import { defineConfig } from "oxlint";

export default defineConfig({
  options: {
    typeAware: true,
  },
});
```

:::

启用后，Oxlint 会运行标准规则以及 `typescript/*` 命名空间下的类型感知规则。

`--type-aware` 的优先级高于配置文件。例如，`oxlint --type-aware -c .oxlintrc.json` 即使该配置将 `options.typeAware` 设为 `false`，也会启用类型感知 lint。

`options.typeAware` 和 `options.typeCheck` 仅支持在根配置文件中使用。嵌套配置不应设置这些字段。

在 VS Code 等基于编辑器和 LSP 的集成中，可以通过将 `typeAware` 选项设置为 `true` 来启用类型感知 lint，更多信息请参见 [编辑器](./editors) 页面。

### 单仓库和构建产物

类型感知 lint 需要已解析的类型信息。

在单仓库中：

- 构建依赖包，以便 `.d.ts` 文件可用
- 确保在运行前已安装依赖

```bash
pnpm install
pnpm -r build
oxlint --type-aware
```

### 类型检查诊断

启用类型检查，以便在 lint 结果之外同时报告 TypeScript 错误：

```bash
oxlint --type-aware --type-check
```

或者在根配置中启用：

::: code-group

```json [.oxlintrc.json]
{
  "options": {
    "typeAware": true,
    "typeCheck": true
  }
}
```

```ts [oxlint.config.ts]
import { defineConfig } from "oxlint";

export default defineConfig({
  options: {
    typeAware: true,
    typeCheck: true,
  },
});
```

:::

`--type-check` 的优先级高于配置文件中的 `options.typeCheck`。要使用它，须先用 `--type-aware` 或 `options.typeAware: true` 启用类型感知检查。

Oxlint 遵循你的 [忽略模式](./ignore-files)：`--type-check` 只报告 Oxlint 检查范围内的文件的类型错误。要检查整个 TypeScript 项目（包括 Oxlint 忽略的文件），请单独运行 `tsc --noEmit`。

## 配置类型感知规则

类型感知规则的配置方式与其他 Oxlint 规则相同。

::: code-group

```json [.oxlintrc.json]
{
  "plugins": ["typescript"],
  "rules": {
    "typescript/no-floating-promises": "error",
    "typescript/no-unsafe-assignment": "warn"
  }
}
```

```ts [oxlint.config.ts]
import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["typescript"],
  rules: {
    "typescript/no-floating-promises": "error",
    "typescript/no-unsafe-assignment": "warn",
  },
});
```

:::

规则支持与其 `typescript-eslint` 对应项相同的选项。

::: code-group

```json [.oxlintrc.json]
{
  "plugins": ["typescript"],
  "rules": {
    "typescript/no-floating-promises": ["error", { "ignoreVoid": true }]
  }
}
```

```ts [oxlint.config.ts]
import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["typescript"],
  rules: {
    "typescript/no-floating-promises": ["error", { ignoreVoid: true }],
  },
});
```

:::

## 规则耗时

使用 `--debug timings` 查找配置中耗时最多的规则：

```bash
oxlint --type-aware --debug timings
```

报告会按总耗时对规则排序，并包含其相对占比、调用次数和执行来源：

```text
Rule timings:
Rule                                                         Time (ms)  Relative  Calls  Source
----------------------------------------------------------  ----------  --------  -----  ----------
typescript/unbound-method                                      108.620     46.5%  12450  type-aware
typescript/no-floating-promises                                 65.606     28.1%   7327  type-aware
eslint/no-unused-vars                                            2.187      0.9%    372  native
typescript/no-duplicate-type-constituents                        1.505      0.6%    870  type-aware
typescript/no-meaningless-void-operator                          1.445      0.6%    383  type-aware
vitest/no-standalone-expect                                      0.978      0.4%    372  native
vitest/expect-expect                                             0.951      0.4%   4682  native
typescript/no-implied-eval                                       0.401      0.2%  13809  type-aware
oxc/no-map-spread                                                0.383      0.2%  12545  native
react/no-did-update-set-state                                    0.382      0.2%  12545  native
eslint/no-misleading-character-class                             0.380      0.2%  13524  native
typescript/no-redundant-type-constituents                        0.371      0.2%    870  type-aware
unicorn/no-single-promise-in-promise-methods                     0.362      0.2%  12545  native
eslint/no-useless-backreference                                  0.360      0.2%  13524  native
typescript/no-useless-default-assignment                         0.258      0.1%   3110  type-aware
eslint/no-console                                                0.256      0.1%  12484  native
eslint/no-caller                                                 0.253      0.1%  11603  native
...
```

`native` 规则在 Oxlint 中执行，由类型感知后端执行的规则则标记为 `type-aware`。只有开启计时才会产生额外开销。启用后，可用报告比较同一次运行中的规则，不宜将报告当作端到端基准测试。

## TypeScript 兼容性

`tsgolint` 使用 TypeScript 7.0 的 Go 实现。[`tsrs`](/docs/guide/usage/typechecker) 是基于 TypeScript 7.1 的 Rust 移植版。使用任一后端均无需单独安装 TypeScript。

两个后端都遵循 TypeScript 7 的配置规则：

- 某些旧版 `tsconfig` 选项不受支持（例如 `tsconfig.json` 中的 `baseUrl`）
- 如果你使用的是在 TypeScript 6.0 中已弃用或在 TypeScript 7.0 中已移除的配置选项/功能，你需要先迁移代码库
- 在启用 `--type-check` 时会报告无效选项

更多详情请参见 [TypeScript 迁移指南](https://github.com/microsoft/TypeScript/issues/62508#issuecomment-3348649259)，并考虑使用 [ts5to6](https://github.com/andrewbranch/ts5to6) 来升级你的 tsconfig 文件。

## 稳定性说明

类型感知 lint：

- 规则覆盖不完整（但已非常接近）
- 超大型代码库可能会遇到较高的内存使用
- 性能仍在持续改进。

## 故障排查

### 性能与调试

如果类型感知 lint 很慢或占用过多内存：

1. 更新两个工具：

- `oxlint`
- `oxlint-tsgolint`

2. 启用调试日志：

```bash
OXC_LOG=debug oxlint --type-aware
```

示例输出（显示关键时间节点）：

```
2026/01/01 12:00:00.000000 开始 tsgolint
2026/01/01 12:00:00.001000 开始将文件分配到程序。文件总数：259
2026/01/01 12:00:01.000000 完成文件分配到程序。程序总数：8。未匹配文件：75
2026/01/01 12:00:01.001000 使用 12 个 worker 启动 linter
2026/01/01 12:00:01.001000 工作负载分布：8 个程序
2026/01/01 12:00:01.002000 [1/8] 正在程序上运行 linter：/path/to/project/jsconfig.json
...
2026/01/01 12:00:01.100000 [4/8] 正在程序上运行 linter：/path/to/project/tsconfig.json
2026/01/01 12:00:02.500000 已创建程序，包含 26140 个源文件
2026/01/01 12:00:14.000000 /path/to/project/oxlint-plugin.mts
...
2026/01/01 12:00:14.100000 [5/8] 正在程序上运行 linter：/path/to/project/apps/tsconfig.json
...
2026/01/01 12:00:15.000000 Lint 完成
在 12 个线程上，针对 259 个文件使用 161 条规则，耗时 16.4s。
```

**如何解读日志：**

- **文件分配阶段**（`Starting to assign files...` → `Done assigning files...`）：将源文件映射到各自的 tsconfig 项目。此阶段应当很快。如果很慢，请提交 issue。
- **程序 lint 阶段**（`[N/M] Running linter on program...`）：每个 TypeScript 项目会单独进行 lint。耗时明显更长的程序可能表示类型解析开销很大，或者项目规模过大。
  - 注意源文件数量异常高的程序（例如 `Program created with 26140 source files`）。这可能说明 tsconfig 的 `includes`/`excludes` 配置不正确，导致把 `node_modules` 等不必要的文件也包含进来了。
  - 日志中每个文件路径的出现表示该文件正在被 lint。文件之间出现较大的时间间隔，可能表示某些文件的类型解析成本很高。

### 常见性能问题

#### 根 tsconfig 包含了过多文件

如果根 `tsconfig.json` 的 `include` 模式过于宽泛，可能会无意中把仓库中的所有文件都包含进来，从而导致明显变慢：

```json [tsconfig.json]
{
  "include": ["**/*"] // ❌ 捕获所有内容
}
```

这种配置会把构建产物和其他不应进行类型检查的文件也纳入进来。

**修复方法：** 明确限定 `include` 模式，并添加适当的 `exclude` 条目：

```json [tsconfig.json]
{
  "include": ["src/**/*"], // ✅ 仅源文件
  "exclude": ["dist", "build", "coverage"] // node_modules 默认已排除
}
```

对于单仓库，请确保根 `tsconfig.json` 不会直接包含源文件：

```json [tsconfig.json]
{
  "files": []
}
```

**问题诊断：** 启用调试日志，并查看是否有源文件数量异常高的程序：

```
2026/01/01 12:00:02.500000 Program created with 26140 source files
```

如果你看到单个程序中有成千上万个文件，请检查 tsconfig 的 `include`/`exclude` 设置。

## 下一步

- 查看 [已实现规则](https://github.com/oxc-project/tsgolint/tree/main?tab=readme-ov-file#implemented-rules)
- 将问题报告到 [https://github.com/oxc-project/tsgolint](https://github.com/oxc-project/tsgolint)。
