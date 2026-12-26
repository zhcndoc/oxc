---
title: "超越 Prettier | Oxfmt"
description: 介绍 Oxfmt 在何处及为何采用与 Prettier 不同的输出，以及 Prettier 缺少或需要插件才能提供的功能，例如内置排序和原生 TOML 支持。
---

# 超越 Prettier

Oxfmt 以 Prettier 的输出为基线。如果你已习惯 Prettier 的排版，Oxfmt 的输出几乎总是相同：[一致性测试套件](https://github.com/oxc-project/oxc/blob/main/apps/oxfmt/conformance/snapshots/live.snap.md) 中的真实代码约有 96% 与 Prettier 的输出完全一致。

主要出于两个原因，Oxfmt 会采用不同于 Prettier 的输出：

- [正确性](#correctness)：Prettier 的输出损坏了代码或注释
- [一致性](#consistency)：Prettier 会根据语言或上下文，以不同方式格式化同一结构

本页只挑选了一部分示例。目前已记录超过 300 种情况，请参阅 [所有差异](#all-divergences)。

此外，Oxfmt 提供 Prettier 缺少或需安装插件才能获得的 [功能](#features)。

## 正确性 {#correctness}

我们希望格式化无需审查其差异。因此，出现下列情形时，Oxfmt 不会遵循 Prettier 的输出：

- 改变代码含义，或使其无法编译或无法照常渲染
- 丢失注释，或使注释与适用的代码分离，例如 `eslint-disable-next-line`
- 第二次运行时再次发生变化

这些问题容易被忽视，因为人们通常认为格式化差异不会改变行为。无论是你在审查代码时，还是 AI 编码代理格式化其改动时，都不会预期出现此类变化。

### CSS：值中的 lint 指令 {#css-linter-directives-in-values}

位于值中某一行开头的注释会留在原行：

<!-- oxfmt-ignore-start -->
```css
/* input (unchanged by Oxfmt) */
.card {
  transition:
    opacity 0.2s,
    /* stylelint-disable-next-line value-no-vendor-prefix */
    -webkit-transform 0.2s;
}

/* Prettier, printWidth: 80 */
.card {
  transition:
    opacity 0.2s,
    /* stylelint-disable-next-line value-no-vendor-prefix */ -webkit-transform
      0.2s;
}
```
<!-- oxfmt-ignore-end -->

Prettier 会把下一个值移到注释所在行。此时指令将应用于 `0.2s;`，`-webkit-transform` 则不再受该指令影响。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_css/DIVERGENCES.md#block-comment-ending-line)。

### Angular：i18n 消息 {#angular-i18n-messages}

带有 `i18n` 标记的元素内容将原样保留，其开始标签仍会格式化。

<!-- oxfmt-ignore-start -->
```html
<!-- input -->
<p i18n>
  Welcome back, <b>{{ user.name }}</b>!
  You have {{ count }} unread messages.
</p>

<!-- Oxfmt -->
<p i18n>
  Welcome back, <b>{{ user.name }}</b>!
  You have {{ count }} unread messages.
</p>

<!-- Prettier -->
<p i18n>
  Welcome back, <b>{{ user.name }}</b>! You have {{ count }} unread messages.
</p>
```
<!-- oxfmt-ignore-end -->

Angular 使用消息文本（包括空白字符）的哈希来识别消息。Prettier 会重排内容，从而更改消息 ID，导致现有翻译被静默丢弃。Prettier 还会重新格式化标记为 `i18n-*` 的属性中的 `{{ }}`，并产生同样的效果。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_htmlish/DIVERGENCES.md#angular-i18n-content-as-written)。

### Vue：设置 `semi: false` 时的事件处理器 {#vue-event-handlers-with-semi-false}

设置 `semi: false` 时，Vue 事件处理器中语句之间的 `;` 会保留：

<!-- oxfmt-ignore-start -->
```vue
<!-- input -->
<template>
  <button @click="count++; if (count > 10) { reset(); notify() }">Click</button>
</template>

<!-- Oxfmt, semi: false -->
<template>
  <button
    @click="
      count++;
      if (count > 10) {
        reset()
        notify()
      }
    "
  >
    Click
  </button>
</template>

<!-- Prettier, semi: false -->
<template>
  <button
    @click="
      count++
      if (count > 10) {
        reset()
        notify()
      }
    "
  >
    Click
  </button>
</template>
```
<!-- oxfmt-ignore-end -->

Vue 将含有 `;` 的处理器读取为一组语句，而将不含该符号的处理器读取为单个表达式。Prettier 会丢弃每个 `;`，使模板无法编译。参见 [详情](https://github.com/oxc-project/oxc/blob/main/apps/oxfmt/DIVERGENCES.md#js-in-vue-handler-statements)。

### Vue：元素之间的空白 {#vue-whitespace-between-elements}

在 Vue 模板中，两个行内元素间的空格会保留为一个空格，换行也会保留：

<!-- oxfmt-ignore-start -->
```vue
<!-- input -->
<template>
  <p><strong>Free shipping</strong> <em>on all orders over $50 placed before the end of this month</em></p>
</template>

<!-- Oxfmt, printWidth: 80 -->
<template>
  <p>
    <strong>Free shipping</strong> <em
      >on all orders over $50 placed before the end of this month</em
    >
  </p>
</template>

<!-- Prettier, printWidth: 80 -->
<template>
  <p>
    <strong>Free shipping</strong>
    <em>on all orders over $50 placed before the end of this month</em>
  </p>
</template>
```
<!-- oxfmt-ignore-end -->

Vue 编译器会移除元素间含有换行的空白。Prettier 将空格变为换行，导致页面渲染为 "Free shippingon all orders"。为了保留空格，Oxfmt 会在标签内换行；在其他对空白敏感的 HTML 位置，Prettier 也会这样处理。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_htmlish/DIVERGENCES.md#vue-element-gap-kind)。

### Svelte：属性中的引号 {#svelte-quotes-in-attributes}

含有 `"` 的属性值会保留 `'` 引号：

<!-- oxfmt-ignore-start -->
```svelte
<!-- input (unchanged by Oxfmt) -->
<input placeholder='Try "hello world"' />

<!-- Prettier -->
<input placeholder="Try "hello world"" />
```
<!-- oxfmt-ignore-end -->

Prettier 始终写入 `"`，使属性值提前结束，导致组件无法编译。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_htmlish/DIVERGENCES.md#svelte-attribute-quotes)。

### Markdown：GitHub 提醒块 {#markdown-github-alerts}

设置 `proseWrap: "always"` 或 `"never"` 时，`[!NOTE]` 等提醒标记仍独占一行：

<!-- oxfmt-ignore-start -->
```md
<!-- input -->
> [!NOTE]
> Highlights information that users should take into account.

<!-- Oxfmt, proseWrap: "always" -->
> [!NOTE]
> Highlights information that users should take into account.

<!-- Prettier, proseWrap: "always" -->
> [!NOTE] Highlights information that users should take into account.
```
<!-- oxfmt-ignore-end -->

只有标记独占一行时，GitHub 才会将其渲染为提醒。Prettier 会把它与下一行合并，使提醒变成普通引用块。VitePress 的 `<<<` 片段导入和 `<Badge />` 等组件标签同样保留在独立的行上。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_markdown/DIVERGENCES.md#line-shapes)。

### Markdown：容器指令 {#markdown-container-directives}

`:::` 容器指令（VitePress、Docusaurus、remark-directive、Pandoc）会被解析为块。围栏所在行原样保留，仅格式化其中的内容。

<!-- oxfmt-ignore-start -->
```md
<!-- input -->
:::warning
Some **text** that is
long.
:::

<!-- Oxfmt, proseWrap: "always" -->
:::warning
Some **text** that is long.
:::

<!-- Prettier, proseWrap: "always" -->
:::warning Some **text** that is long. :::
```
<!-- oxfmt-ignore-end -->

设置 `proseWrap: "always"` 或 `"never"` 时，Prettier 会将围栏当作纯文本合入段落，破坏容器。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_markdown/DIVERGENCES.md#container-directive)。

## 一致性 {#consistency}

代码库往往涵盖多种语言和框架，格式化应遵守同一套规则。Prettier 在跨语言时，甚至在单一语言内，输出也可能不一致。

如果 Prettier 对同一结构在不同位置的处理不同，Oxfmt 会选择其中一种输出并统一应用。

### JavaScript：测试调用 {#javascript-test-calls}

和 Prettier 一样，Oxfmt 将测试调用的描述和回调放在一行，即使它超出 `printWidth`。Prettier 仅为 Jest / Jasmine / Playwright 风格的调用这样做（`it`、`describe`、`test` 搭配 `.only` / `.skip` 等）。Oxfmt 还识别：

- Vitest: `.concurrent`, `.sequential`, `.fails`, `.shuffle`, `bench`
- `Deno.test`

<!-- oxfmt-ignore-start -->
```js
// Oxfmt, printWidth: 80
it.concurrent("does something really long and descriptive with the formatter output", async () => {
  expect(1).toBe(1);
});

// Prettier, printWidth: 80
it.concurrent(
  "does something really long and descriptive with the formatter output",
  async () => {
    expect(1).toBe(1);
  },
);
```
<!-- oxfmt-ignore-end -->

参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter/DIVERGENCES.md#vitest-test-call)。

### JavaScript：`this` 的成员 {#javascript-members-of-this}

`this` 或 `super` 的成员与所属对象保持在同一行，与 Prettier 处理标识符成员的方式一致：

<!-- oxfmt-ignore-start -->
```js
// input (unchanged by Oxfmt)
class Users {
  find(id) {
    const a = db.sql`SELECT * FROM users WHERE id = ${id} AND deleted_at IS NULL`;
    const b = this.sql`SELECT * FROM users WHERE id = ${id} AND deleted_at IS NULL`;
  }
}

// Prettier, printWidth: 80
class Users {
  find(id) {
    const a = db.sql`SELECT * FROM users WHERE id = ${id} AND deleted_at IS NULL`;
    const b = this
      .sql`SELECT * FROM users WHERE id = ${id} AND deleted_at IS NULL`;
  }
}
```
<!-- oxfmt-ignore-end -->

Prettier 保持 `db.sql` 连在一起，却会将 `this` 与 `.sql` 拆开。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter/DIVERGENCES.md#single-level-member-no-break)。

### CSS：字体族列表 {#css-font-family-lists}

以 `-` 开头的名称（例如 `-apple-system`）的处理方式与其他名称相同：

<!-- oxfmt-ignore-start -->
```css
/* input (unchanged by Oxfmt) */
a {
  font-family: -apple-system, Arial;
  font-family: Arial, -apple-system;
}

/* Prettier */
a {
  font-family: -apple-system, Arial;
  font-family:
    Arial,
    -apple-system;
}
```
<!-- oxfmt-ignore-end -->

如果名称不是列表首项，Prettier 会将 `-` 当作减号。随后名称会被当成两个词处理，如同 `transition: opacity 0.2s, color 0.2s` 这样的列表，Prettier 会把每一项都放到各自的一行。这会影响常见的系统字体栈（`system-ui, -apple-system, "Segoe UI", ...`）。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_css/DIVERGENCES.md#signed-value-resplit)。

### CSS：`@layer` 列表 {#css-layer-lists}

`@layer` 名称列表的格式与 Prettier 格式化 `@media` 查询列表的方式相同：

<!-- oxfmt-ignore-start -->
```css
/* input (unchanged by Prettier) */
@layer reset,base,
  components,utilities;

/* Oxfmt */
@layer reset, base, components, utilities;
```
<!-- oxfmt-ignore-end -->

Prettier 未单独处理 `@layer`，会保留原样。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_css/DIVERGENCES.md#layer-comma-list)。

### CSS-in-JS：属性名中的 `${}` {#css-in-js-in-property-names}

在 CSS-in-JS 模板（styled-components、Emotion 等）中，属性名里的 `${}` 不会中断格式化：

<!-- oxfmt-ignore-start -->
```js
// input (unchanged by Prettier)
const Box = styled.div`
  color:red;
  margin-${side}:   4px;
  padding:0 8px;
`;

// Oxfmt
const Box = styled.div`
  color: red;
  margin-${side}: 4px;
  padding: 0 8px;
`;
```
<!-- oxfmt-ignore-end -->

Prettier 会格式化以 `${}` 开头的属性名，但当 `${}` 出现在后面时，它会保留整个模板的原状。类似地，遇到没有 `;` 的 `${}` 行（例如 mixin）时，Prettier 会保留后续声明的原状，而 Oxfmt 会格式化它。参见 [属性名](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_css/DIVERGENCES.md#placeholder-property-name) 和 [mixin 行](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_css/DIVERGENCES.md#placeholder-swallow-run) 的详情。

### Angular：控制流参数 {#angular-control-flow-parameters}

`@for` 的 `let` 别名会被格式化，与 Prettier 对 `@for` 的其他参数的处理方式一致：

<!-- oxfmt-ignore-start -->
```html
<!-- input -->
@for (item of items;track item.id;let i=$index,last=$last) {
  <li>{{ item.name }}</li>
}

<!-- Oxfmt -->
@for (item of items; track item.id; let i = $index, last = $last) {
  <li>{{ item.name }}</li>
}

<!-- Prettier -->
@for (item of items; track item.id; let i=$index,last=$last) {
  <li>{{ item.name }}</li>
}
```
<!-- oxfmt-ignore-end -->

Prettier 会将这些别名原样保留。类似地，`@defer` 参数中的触发器和条件也会被格式化，与 Prettier 格式化 `@if` 条件的方式一致。参见 [`@for`](https://github.com/oxc-project/oxc/blob/main/apps/oxfmt/DIVERGENCES.md#js-in-angular-for-let-formatted) 和 [`@defer`](https://github.com/oxc-project/oxc/blob/main/apps/oxfmt/DIVERGENCES.md#js-in-angular-defer-parameters-formatted) 的详情。

### Svelte：过长的块条件 {#svelte-long-block-conditions}

`{#if}` 或 `{#each}` 等块超出 `printWidth` 时会换行，与 Prettier 对 Angular 的 `@if (...)` 的处理方式一致：

<!-- oxfmt-ignore-start -->
```svelte
<!-- input (unchanged by Prettier) -->
{#if user?.isAdmin && !user.suspended && organization.plan === "enterprise" && features.auditLog}
  <AuditLog />
{/if}

<!-- Oxfmt, printWidth: 80 -->
{#if
  user?.isAdmin &&
  !user.suspended &&
  organization.plan === "enterprise" &&
  features.auditLog
}
  <AuditLog />
{/if}
```
<!-- oxfmt-ignore-end -->

无论多长，Prettier 都会将它保留在一行。参见 [详情](https://github.com/oxc-project/oxc/blob/main/apps/oxfmt/DIVERGENCES.md#svelte-block-head-breaks)。

### JS 内的 HTML：动态结束标签 {#html-in-js-dynamic-end-tags}

在 `html` 标签模板（Lit、Solid 等）中，以 `${}` 表达式作结束标签的元素会被格式化，与 Prettier 格式化以 htm 的 `<//>` 闭合的元素的方式一致：

<!-- oxfmt-ignore-start -->
```js
// input
const view = html`
  <${Show} when=${loggedIn}>
      <p>Welcome back!</p>
   <button   onclick=${logout}>Log out</button>
  </${Show}>
`;

// Oxfmt
const view = html`
  <${Show} when=${loggedIn}>
    <p>Welcome back!</p>
    <button onclick=${logout}>Log out</button>
  </${Show}>
`;
```
<!-- oxfmt-ignore-end -->

Prettier 无法解析结束标签，会保留整个模板的原状。参见 [详情](https://github.com/oxc-project/oxc/blob/main/apps/oxfmt/DIVERGENCES.md#dynamic-tag-name-end-tag)。

### YAML：忽略注释 {#yaml-ignore-comments}

`# prettier-ignore`（或 `# oxfmt-ignore`）只跳过下一个节点，其行为与在 JS、CSS 和 GraphQL 中一致：

<!-- oxfmt-ignore-start -->
```yaml
# input
# prettier-ignore
matrix:   [  1,  2,  3  ]
name:   build
steps:   [  checkout,  test  ]

# Oxfmt
# prettier-ignore
matrix:   [  1,  2,  3  ]
name: build
steps: [checkout, test]

# Prettier
# prettier-ignore
matrix:   [  1,  2,  3  ]
name:   build
steps:   [  checkout,  test  ]
```
<!-- oxfmt-ignore-end -->

Prettier 会跳过同一映射或序列中后面的每一项，使它们被静默地保留为未格式化状态。参见 [详情](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_yaml/DIVERGENCES.md#prettier-ignore-range)。

## 所有差异 {#all-divergences}

上面只列出了一些示例。目前已发现的情况在各语言中共有 300 多种，每种都有原因、示例和测试。适用时，我们会向 Prettier 团队报告差异，并协作使行为符合一致的预期。与 Prettier 的差异如果未列出，就按缺陷处理，请 [报告](https://github.com/oxc-project/oxc/issues)。按语言列出的完整清单：

- [JavaScript / TypeScript](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter/DIVERGENCES.md)
- [CSS / SCSS / Less](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_css/DIVERGENCES.md)
- [JSON](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_json/DIVERGENCES.md)
- [GraphQL](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_graphql/DIVERGENCES.md)
- [YAML](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_yaml/DIVERGENCES.md)
- [Markdown](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_markdown/DIVERGENCES.md)
- [HTML / Vue / Angular / Astro / Svelte](https://github.com/oxc-project/oxc/blob/main/crates/oxc_formatter_htmlish/DIVERGENCES.md)
- [嵌入式格式化](https://github.com/oxc-project/oxc/blob/main/apps/oxfmt/DIVERGENCES.md)

## 功能 {#features}

### 内置插件 {#built-in-plugins}

常用的 Prettier 插件已内置，无需额外安装：

- [`sortImports`](./sorting#sort-imports)
  - 基于 `eslint-plugin-perfectionist/sort-imports`
  - 默认禁用
- [`sortTailwindcss`](./sorting#sort-tailwind-css-classes)
  - 基于 `prettier-plugin-tailwindcss`
  - 默认禁用
- [`sortPackageJson`](./sorting#sort-package-json-fields)
  - 基于 `prettier-plugin-packagejson`
  - 默认启用
- [`jsdoc`](./config-file-reference#jsdoc)
  - 基于 `prettier-plugin-jsdoc`
  - 默认禁用

`oxfmt --migrate prettier` 也会转换对应的选项。有关详情，请参阅 [从 Prettier 迁移](./migrate-from-prettier#step-3-migrate-configuration)。

### TOML

`.toml` 文件支持原生格式化。Prettier 需要安装插件才能格式化 TOML。

Markdown 中的 `+++` front matter 和 `toml` 代码块同样会被格式化：

<!-- oxfmt-ignore-start -->
````md
<!-- input -->
+++
a   =   1
+++

```toml
b   =  [1,2]
```

<!-- Oxfmt -->
+++
a = 1
+++

```toml
b = [1, 2]
```
````
<!-- oxfmt-ignore-end -->

Prettier 会将两者原样保留。

### 选项 {#options}

- [`insertFinalNewline`](./config-file-reference#insertfinalnewline)
  - 是否在文件末尾插入换行。
  - 也遵循 `.editorconfig` 中的 `insert_final_newline`。
