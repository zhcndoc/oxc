---
title: "从 Prettier 迁移 | Oxfmt"
description: 从 Prettier 切换到 Oxfmt，包括配置迁移和已知的输出差异。
---

# 从 Prettier 迁移

本指南涵盖从 Prettier 迁移到 Oxfmt 的内容。

## 何时从 Prettier 迁移

如果你想保留类似 Prettier 的工作流，同时获得更快的格式化速度和内置格式化功能，就迁移到 Oxfmt。若你希望 Oxfmt 成为更大的一体化工具链的一部分，则改用 [Vite+](https://npmx.dev/package/vite-plus)。

- 使用 Oxfmt 进行专用格式化。
- 使用 [Vite+](https://npmx.dev/package/vite-plus) 获得集成化工作流。
- 如果仍然需要精确的插件行为，则继续使用 Prettier。

## 快速开始

对于简单的设置，只需一条命令即可迁移：

::: code-group

```bash [npm]
$ npm add -D oxfmt@latest && npx oxfmt --migrate=prettier && npx oxfmt
```

```bash [pnpm]
$ pnpm add -D oxfmt@latest && pnpm oxfmt --migrate=prettier && pnpm oxfmt
```

```bash [yarn]
$ yarn add -D oxfmt@latest && yarn oxfmt --migrate=prettier && yarn oxfmt
```

```bash [bun]
$ bun add -D oxfmt@latest && bunx oxfmt --migrate=prettier && bunx oxfmt
```

:::

## 使用 Skills 迁移

[`migrate-oxfmt`](https://skills.sh/oxc-project/oxc/migrate-oxfmt) 技能提供交互式、由 agent 引导的迁移。将其安装到你的编码 agent 中：

```bash
npx skills add https://github.com/oxc-project/oxc --skill migrate-oxfmt
```

安装完成后，运行 `/migrate-oxfmt` 来执行迁移。

## 迁移之前

对于许多配置，Oxfmt 与 Prettier v3.10.1 兼容。

主要区别：

- 默认 `printWidth` 为 100（Prettier 使用 80）
- 不支持 Prettier 插件（尽管一些流行的插件已原生实现）
- 不支持某些选项（参见 [配置参考](/docs/guide/usage/formatter/config-file-reference.html)）

详见 [不支持的功能](/docs/guide/usage/formatter/unsupported-features)，文件类型支持参见 [兼容性矩阵](/compatibility)。

### 已知差异 {#known-divergences}

Oxfmt 以 Prettier 的输出为基线，但在输出改变代码含义或相似情况的格式不一致时，会采用不同输出。参见 [超越 Prettier](/docs/guide/usage/formatter/beyond-prettier)，了解原因、示例和 [全部差异](/docs/guide/usage/formatter/beyond-prettier#all-divergences)。

如果迁移后发现的差异已列出，则是预期行为，无需恢复原格式。其他差异均按缺陷处理，请 [报告](https://github.com/oxc-project/oxc/issues)。

## 第 1 步：升级到 Prettier v3.10.1（可选） {#step-1-upgrade-prettier-to-v3-10-1-optional}

Oxfmt 的输出与 Prettier v3.10.1 最接近。先升级可以尽量减少格式差异。

## 步骤 2：安装 Oxfmt

::: code-group

```bash [npm]
$ npm add -D oxfmt@latest
```

```bash [pnpm]
$ pnpm add -D oxfmt@latest
```

```bash [yarn]
$ yarn add -D oxfmt@latest
```

```bash [bun]
$ bun add -D oxfmt@latest
```

```bash [deno]
$ deno add -D npm:oxfmt@latest
```

:::

<a id="step-3-migrate-configuration"></a>

## 步骤 3：迁移配置

Oxfmt 使用 `.oxfmtrc.json`、`.oxfmtrc.jsonc`、`oxfmt.config.ts` 或 `oxfmt.config.mts`。基本示例：

```jsonc [.oxfmtrc.jsonc]
{
  "$schema": "./node_modules/oxfmt/configuration_schema.json",
  "printWidth": 80,
}
```

运行 `oxfmt --migrate prettier` 自动转换你的 Prettier 配置。

它会读取当前目录的 Prettier 配置，并创建 `.oxfmtrc.json`：

- 支持的配置格式：
  - `package.json` 中的 `prettier` 字段，包括可共享配置
  - `.prettierrc`（仅 JSON）、`.prettierrc.json`
  - JS/TS 配置（`.prettierrc.*`、`prettier.config.*`）
- YAML、JSON5 和 TOML 配置不受支持。请先转换为 JSON 或 JS。
- 只迁移与 Prettier 兼容的选项。其他选项会跳过，并给出警告。
- 迁移 `overrides` 时会将 `overrides[].options.parser` 转为 [`associations`](./config#associations)。
- 将 `.prettierignore` 中的模式迁移到 `ignorePatterns`。
- `prettier-plugin-tailwindcss`、`prettier-plugin-svelte`、`prettier-plugin-astro` 和 `prettier-plugin-packagejson` 的选项会迁移到对应的内置功能。其他插件会跳过，并给出警告。
- 未指定时会将 `printWidth` 设置为 `80`，以保留 Prettier 的默认值。
  - 如果改为使用 `.editorconfig` 中的 `max_line_length`，则不设置该项，因为 Oxfmt 也会读取它。

需要手动处理的事项：

- JS/TS 配置会求值，并作为静态值迁移。请将所有逻辑（例如按环境分支）移植到 `oxfmt.config.ts`。
- 迁移不会查找嵌套配置。请在每个包含 Prettier 配置的目录下运行 `oxfmt --migrate prettier`。
- 检查最后输出的警告。

### `prettierrc.js` 示例

之前：

```js [prettierrc.js]
module.exports = {
  singleQuote: true,
  jsxSingleQuote: true,
};
```

之后（`oxfmt.config.ts`）：

```ts [oxfmt.config.ts]
import { defineConfig } from "oxfmt";

export default defineConfig({
  singleQuote: true,
  jsxSingleQuote: true,
  printWidth: 80,
});
```

### `prettierrc.yaml` 示例

之前：

```yaml [prettierrc.yaml]
trailingComma: "es5"
tabWidth: 4
semi: false
singleQuote: true
```

之后（`.oxfmtrc.jsonc`）：

```jsonc [.oxfmtrc.jsonc]
{
  "$schema": "./node_modules/oxfmt/configuration_schema.json",
  "trailingComma": "es5",
  "tabWidth": 4,
  "semi": false,
  "singleQuote": true,
  "printWidth": 80,
}
```

## 步骤 4：更新脚本

### `package.json` 脚本

```diff
{
  "scripts": {
-   "format": "prettier --write .",
+   "format": "oxfmt",
-   "format:check": "prettier --check ."
+   "format:check": "oxfmt --check"
  }
}
```

### CI 工作流

```diff
  - name: Check formatting
-   run: yarn prettier --check .
+   run: yarn oxfmt --check
```

### Git 钩子（husky、lint-staged）

在 `package.json` 中：

```diff
"lint-staged": {
- "*": "prettier --write --no-error-on-unmatched-pattern"
+ "*": "oxfmt --no-error-on-unmatched-pattern"
}
```

## 步骤 5：运行格式化程序

```sh
npm run format
```

如果不再需要，请卸载 Prettier。

## 可选步骤

### 更新编辑器集成

参见 [设置编辑器](./editors)。

### 更新文档

如果适用，更新 `CONTRIBUTING.md`、`AGENTS.md` 和 `CLAUDE.md` 中对 Prettier 的引用。

### 更新 lint 规则

如果存在，请移除 `eslint-plugin-prettier`。如果需要，可以在 CI 流水线中用 `oxfmt --check` 任务替换它。

请注意，如果你打算继续使用 ESLint，你 _应该_ 保留或添加 [`eslint-config-prettier`](https://github.com/prettier/eslint-config-prettier) 以禁用可能与 Oxfmt 冲突的样式相关 ESLint 规则。`eslint-config-prettier` 不同于 `eslint-plugin-prettier`，因为它没有新的 lint 规则。它只是一个配置。

此外，考虑迁移到 [Oxlint](../linter.md)。

### 更新 `.git-blame-ignore-revs`

将重新格式化的提交 SHA 添加到 `.git-blame-ignore-revs` 以在 `git blame` 中隐藏它。

### 将 `.prettierignore` 替换为 `"ignorePatterns"`

如果已不再使用 Prettier，可以将 `.prettierignore` 的内容迁移到 Oxfmt 配置的 `"ignorePatterns"`。`oxfmt --migrate prettier` 已自动进行这项迁移，因此之后可删除 `.prettierignore`。请注意，`.prettierignore` 全局生效，而 `ignorePatterns` 的作用域由所在配置文件决定。在 [嵌套配置](./config#create-a-config-file) 中，这可能改变被忽略的文件。详情见 [忽略文件](/docs/guide/usage/formatter/ignore-files)。

### 更新 `// prettier-ignore` 注释

Oxfmt 支持 `// prettier-ignore` 注释，同时也支持 `// oxfmt-ignore` 注释。

不过，`// oxfmt-ignore` 仅适用于 JS 和 TS 文件。更多信息请参见 [行内忽略注释](/docs/guide/usage/formatter/ignore-comments)。
