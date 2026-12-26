---
title: "行内忽略注释 | Oxfmt"
description: 通过 oxfmt-ignore 注释跳过 JS/TS、CSS、HTML、JSON、YAML 等语言中的特定代码，也可忽略 Markdown 中的范围或 HTML 中的属性。
---

# 行内忽略注释

对于 JS/TS 文件，使用 `oxfmt-ignore` 跳过下一条语句的格式化：

<!-- prettier-ignore-start -->
```js
// oxfmt-ignore
const a    = 42;

/* oxfmt-ignore */
const x = () => { return 2; };

<>
  {/* oxfmt-ignore */}
  <span   ugly   format=""   />
</>;
```
<!-- prettier-ignore-end -->

对于 Vue、Svelte 和 Astro 文件中的 JS，请在 `<script>` 标签内或 Astro 的 `---` front matter 中使用 `oxfmt-ignore`：

<!-- prettier-ignore-start -->
```vue
<script>
// oxfmt-ignore
const a    = 42;
</script>
```
<!-- prettier-ignore-end -->

其他 [原生支持](./language-support#native) 的语言也支持通过各自的注释语法使用 `oxfmt-ignore`：

- HTML、Vue、Angular、Svelte 和 Markdown 使用 `<!-- oxfmt-ignore -->`
- Astro 使用 `<!-- oxfmt-ignore -->` 或 `{/* oxfmt-ignore */}`
- CSS、SCSS 和 Less 使用 `/* oxfmt-ignore */`
- JSON、JSONC 和 JSON5 使用 `// oxfmt-ignore` 或 `/* oxfmt-ignore */`
- YAML、GraphQL 和 TOML 使用 `# oxfmt-ignore`

对于 [由 Prettier 支持的](./language-support#prettier-backed) 文件，请使用 `prettier-ignore` 注释。参阅 Prettier 的 [忽略文档](https://prettier.io/docs/ignore)。

## 在 Markdown 中忽略一个范围 {#ignore-a-range-in-markdown}

在 Markdown 中，`<!-- oxfmt-ignore-start -->` 和 `<!-- oxfmt-ignore-end -->` 会将之间的所有内容原样保留：

<!-- prettier-ignore-start -->
```md
<!-- oxfmt-ignore-start -->
| Option | Default |
|-|-|
| `semi` | `true` |
<!-- oxfmt-ignore-end -->
```
<!-- prettier-ignore-end -->

它们可用于文档顶层，也可直接放在 `:::` 容器指令中。在其他位置（例如列表项内），它们仅作为普通 HTML 注释处理。

## 在 HTML 中忽略属性 {#ignore-attributes-in-html}

在 HTML、Vue、Angular、Astro 和 Svelte 中，`<!-- oxfmt-ignore-attribute -->` 会原样保留下一个元素的属性。元素的其余部分（包括子元素）仍会格式化。

如果只想保留部分属性，可在指令后列出它们的名称：

<!-- prettier-ignore-start -->
```html
<!-- input -->
<!-- oxfmt-ignore-attribute class -->
<div   class="a   b"   style="color:red"></div>

<!-- output -->
<!-- oxfmt-ignore-attribute class -->
<div class="a   b" style="color: red"></div>
```
<!-- prettier-ignore-end -->

## Prettier 兼容性

- 同样支持 `prettier-ignore` 注释，包括 `prettier-ignore-start`、`prettier-ignore-end` 和 `prettier-ignore-attribute` 等形式
