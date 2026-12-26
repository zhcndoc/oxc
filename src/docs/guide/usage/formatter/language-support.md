---
title: "语言支持 | Oxfmt"
description: Oxfmt 支持使用原生 Rust 实现或内置的 Prettier 格式化这些语言和文件类型。
---

# 语言支持

Oxfmt 可格式化多种文件类型。大多数文件类型由 Oxfmt 自有的 **原生** 引擎处理，该引擎使用 Rust 编写。其余文件类型则交由 **内置的 Prettier** 处理，用于支持 Oxfmt 尚未原生重写的语言。我们正在积极将所有语言移植到 Rust，以实现最高性能，因此随着原生支持不断加入，由 Prettier 支持的语言列表也在持续缩短。

:::info
原生格式的处理全部在 Rust 中完成，无需与 Node.js 往返，因此速度最快。由 Prettier 支持的格式随 `oxfmt` 包提供，无需额外设置，但以下情况除外：

- ` ```svelte ` 代码块位于 `.mdx` 文件中时，需要安装 `svelte` 包并启用 [`svelte`](./config-file-reference#svelte) 选项。
- ` ```astro ` 代码块位于 `.mdx` 文件中时，需要安装 `@astrojs/compiler-rs` 包并启用 [`astro`](./config-file-reference#astro) 选项。

:::

<a id="native"></a>

## 原生支持

由 Oxfmt 直接格式化，无需依赖 Prettier：

| 语言                 | 扩展名                                         |
| -------------------- | --------------------------------------------- |
| JavaScript / JSX     | `.js`、`.jsx`、`.mjs`、`.cjs`，以及更多         |
| TypeScript / TSX     | `.ts`、`.tsx`、`.mts`、`.cts`、`.d.ts`        |
| JSON / JSONC / JSON5 | `.json`、`.jsonc`、`.json5`                   |
| CSS / SCSS / Less    | `.css`、`.scss`、`.less`、`.pcss`、`.postcss` |
| GraphQL              | `.graphql`、`.gql`、`.graphqls`               |
| TOML                 | `.toml`                                       |
| YAML                 | `.yml`、`.yaml`                               |
| Markdown   | `.md`、`.markdown`        |
| HTML | `.html`、`.htm`、`.xhtml` 等 |
| Vue                  | `.vue`                                        |
| Angular              | `.component.html`                             |
| Astro                | `.astro`                                      |
| Svelte               | `.svelte`                                     |

检测还涵盖许多按名称识别的常见配置文件。例如，`.babelrc` 和 `.swcrc` 会被视为 JSON 文件。

Oxfmt 原生支持 TOML，Prettier 则需要插件。参见 [超越 Prettier](./beyond-prettier#toml)。

要将其他文件按特定语言格式化（例如名为 `*.html` 的 Angular 模板），请使用 [`associations`](./config#associations)。

<a id="prettier-backed"></a>

## 基于 Prettier

委托给捆绑的 Prettier。无需单独安装 `prettier`。

:::warning
这些格式需要 Node.js，并且仅在 `oxfmt` npm 包中可用。GitHub Releases 提供的独立二进制文件会跳过这些文件。详情请参阅[快速开始](./quickstart#install)。
:::

:::tip
这些功能正在积极移植到 Rust。当每个原生格式化器上线后，其对应的语言会移至上方的[原生格式化器](#native)列表中，以获得最高性能。你无需进行任何更改。
:::

| 语言       | 扩展名                    |
| ---------- | --------------------- |
| MDX        | `.mdx`                |
| Handlebars | `.hbs`、`.handlebars`     |
| MJML       | `.mjml`               |

## 嵌入式语言

Oxfmt 也会格式化 JS/TS 模板字面量和 Markdown 代码块中的嵌入式代码。

同样按前面两种类型处理：[原生](#native) 列表中的语言由 Rust 格式化，[由 Prettier 支持的](#prettier-backed) 列表中的语言由 Prettier 处理。详情及示例见 [嵌入式格式化](./embedded-formatting)。

在 Prettier 支持的格式中嵌入的代码（例如 MDX 的代码块）也由 Prettier 格式化，即使该代码的语言属于原生格式。

## 另请参阅

- [兼容性矩阵](/compatibility)：快速了解各框架和文件类型的支持情况
- [不支持的功能](./unsupported-features)
