---
search: false
---

# Configuration options for Oxfmt.

大多数选项与 Prettier 的选项相同，但并非全部。
此外，有些选项是我们自己的扩展。

## arrowParens

类型：`"always" | "avoid"`

在唯一的箭头函数参数周围包含括号。

- 语言：JS、JSX、TS、TSX
- 默认值：`"always"`

## associations

类型：`array`

Format matched files as the given language, instead of detecting it from the file name.
e.g. Angular templates named `*.html`, or `*.wxml` files formatted as HTML.
When a file matches multiple associations, the later one takes precedence (array order matters).

- 默认：`[]`

### associations[n]

类型：`object`

#### associations[n].excludeFiles

类型：`string[]`

Glob patterns to exclude from this association.

一组 glob 模式。
这些模式会与相对于配置文件目录的路径进行匹配。

#### associations[n].files

类型：`string[]`

Glob patterns to match files for this association.

一组 glob 模式。
这些模式会与相对于配置文件目录的路径进行匹配。

#### associations[n].language

type: `"javascript" | "jsx" | "typescript" | "tsx" | "json" | "jsonc" | "json5" | "css" | "scss" | "less" | "graphql" | "yaml" | "markdown" | "toml" | "html" | "angular-html" | "vue" | "svelte" | "astro" | "handlebars" | "mdx"`

The language to format matched files as, named by its Shiki id (as in Markdown code fences).

## astro

类型：`object | boolean`

Options for Astro files, which are always formatted.
Setting `true` resets to defaults, dropping options inherited from a parent scope.

`true` or an object also enables ` ```astro ` code blocks in MDX, which Oxfmt formats through `prettier-plugin-astro`;
`false` disables them.

NOTE: For MDX, `prettier-plugin-astro` requires the `@astrojs/compiler-rs` package at runtime.
Oxfmt does NOT bundle it, so install it in your project, otherwise formatting fails.

- Languages: Astro, MDX
- Default: Astro files formatted with the defaults below, MDX code blocks disabled

### astro.allowShorthand

类型：`boolean`

Whether to normalize matching identifier attributes to shorthand or explicit form.
When unset, the form that was written stays as-is.

- Default: Unset

### astro.compressHTML

type: `"jsx" | "html" | "none"`

Mirror of Astro's `compressHTML` config.
Tells the formatter which whitespace the compiler will collapse, and so how the template lays out:
`"jsx"` as JSX (as `prettier-plugin-astro` prints it), `"html"` and `"none"` as HTML.

- Default: `"jsx"`

### astro.skipFrontmatter

类型：`boolean`

Whether to skip formatting the frontmatter.

- 默认值：`false`

## bracketSameLine

类型：`boolean`

Put the `>` of a multi-line element at the end of the last line,
instead of being alone on the next line (does not apply to self-closing elements).

- Languages: JSX, TSX, HTML, Angular, Vue, MJML, Svelte, Astro
- 默认值：`false`

## bracketSpacing

类型：`boolean`

在对象字面量的括号之间打印空格。

- 语言：JS、JSX、TS、TSX、JSON、JSONC、JSON5、GraphQL、YAML
- 默认值：`true`

## embeddedLanguageFormatting

类型：`"auto" | "off"`

Control whether to format embedded parts in the file.
For example:

- CSS-in-JS: template literal
- JS-in-Vue: `<script>` block
- JS-in-Markdown: code fence
- YAML-in-CSS/Markdown: front matter

With `"off"`, these parts are kept as-is.

NOTE: Some languages behave differently.
For Svelte, `{}` expressions and block heads are Svelte's own syntax and are still formatted; `<script>` and `<style>` are kept as-is.
For Astro, the frontmatter and `{}` expressions are Astro's own language and are still formatted
(use `astro.skipFrontmatter` to keep the frontmatter as-is); `<script>` and `<style>` are kept as-is.

- Languages: JS, JSX, TS, TSX, CSS, SCSS, Less, HTML, Vue, Angular, Svelte, Astro, Markdown, MDX
- 默认值：`"auto"`

## endOfLine

类型：`"lf" | "crlf" | "cr"`

应用哪种行尾字符。

注意：不支持 `"auto"`。

- 语言：全部
- 默认值：`"lf"`
- 覆盖 `.editorconfig.end_of_line`。

## experimentalOperatorPosition

类型：`"start" | "end"`

当表达式换行时，将运算符打印在新行的开头（`"start"`）
或上一行的末尾（`"end"`）。

- 语言：JS、JSX、TS、TSX
- 默认值：`"end"`

## htmlWhitespaceSensitivity

类型：`"css" | "strict" | "ignore"`

Specify the global whitespace sensitivity.

For Astro, it applies under `astro.compressHTML: "html"` and `"none"`; `"jsx"` lays out the template as JSX.

- Languages: HTML, Angular, Vue, Handlebars, Svelte, Astro
- 默认值：`"css"`

## ignorePatterns

类型：`string[]`

忽略匹配这些 glob 模式的文件。
模式使用 gitignore 风格的匹配方式，其根目录为包含配置文件的目录。
无法匹配该目录之外的文件；包含 `..` 的模式将被视为配置错误。

- 默认：`[]`

## insertFinalNewline

类型：`boolean`

是否在文件末尾插入最终换行符。

- 语言：全部
- 默认值：`true`
- 覆盖 `.editorconfig.insert_final_newline`

## jsdoc

类型：`object | boolean`

启用 JSDoc 注释格式化。

Normalizes JSDoc comments: tag aliases are canonicalized, descriptions are capitalized,
long lines are wrapped, and short comments are collapsed to single-line.

Pass `true` or an object to enable, `false` to disable.

- 语言：JS、JSX、TS、TSX
- 默认：禁用

### jsdoc.addDefaultToDescription

类型：`boolean`

将默认值附加到 `@param` 描述中（例如“默认值是 `value`”）。

- 默认：`true`

### jsdoc.bracketSpacing

类型：`boolean`

在 JSDoc 类型大括号内添加空格：`{string}` → `{ string }`。

- 默认：`false`

### jsdoc.capitalizeDescriptions

类型：`boolean`

将标签描述的首字母大写。

- 默认：`true`

### jsdoc.commentLineStrategy

类型：`"singleLine" | "multiline" | "keep"`

如何格式化注释块。

- `"singleLine"`: Convert to single-line `/** content */` when possible
- `"multiline"`: Always use multi-line format
- `"keep"`: Preserve original formatting

By default, comments are collapsed to a single line when possible.

- 默认：`"singleLine"`

### jsdoc.descriptionTag

类型：`boolean`

发出 `@description` 标签而不是内联描述。

- 默认：`false`

### jsdoc.descriptionWithDot

类型：`boolean`

在描述末尾添加尾随点。

- 默认：`false`

### jsdoc.keepUnparsableExampleIndent

类型：`boolean`

保留不可解析的 `@example` 代码中的缩进。

- 默认：`false`

### jsdoc.lineWrappingStyle

类型：`"greedy" | "balance"`

在打印宽度处换行描述行的策略。

- `"greedy"`: Always re-wrap text to fit within print width
- `"balance"`: Preserve original line breaks if all lines fit within print width

By default, description lines are always re-wrapped.

- 默认：`"greedy"`

### jsdoc.preferCodeFences

类型：`boolean`

对于没有语言标签的代码，使用围栏代码块（` ``` `）而不是 4 空格缩进。

- 默认：`false`

### jsdoc.separateReturnsFromParam

类型：`boolean`

在最后一个 `@param` 和 `@returns` 之间添加空行。

- 默认：`false`

### jsdoc.separateTagGroups

类型：`boolean`

在不同标签组之间添加空行（例如在 `@param` 和 `@returns` 之间）。

- 默认：`false`

## jsxSingleQuote

类型：`boolean`

在 JSX 中使用单引号而不是双引号。

For Astro, it applies to the template under `astro.compressHTML: "jsx"`, laid out as JSX.

- Languages: JSX, TSX, Astro
- 默认值：`false`

## objectWrap

类型：`"preserve" | "collapse"`

当对象字面量可以适合一行或跨多行时，如何换行。

默认情况下，如果第一个属性之前有换行符，则将对象格式化为多行。
作者可以使用此启发式方法在上下文中提高可读性，尽管它有一些缺点。

- 语言：JS、JSX、TS、TSX、JSON、JSONC、JSON5
- 默认值：`"preserve"`

## overrides

类型：`array`

特定于文件的覆盖。  
当文件匹配多个覆盖时，后面的覆盖优先（数组顺序很重要）。

- 默认：`[]`

### overrides[n]

类型：`object`

#### overrides[n].excludeFiles

类型：`string[]`

从此覆盖中排除的 Glob 模式。

一组 glob 模式。
这些模式会与相对于配置文件目录的路径进行匹配。

#### overrides[n].files

类型：`string[]`

Glob 模式，用于匹配此覆盖的文件。

一组 glob 模式。
模式会与相对于配置文件目录的路径进行匹配。

#### overrides[n].options

类型：`object`

应用于匹配文件的格式化选项。
接受与顶层格式化选项相同的选项。

## printWidth

类型：`integer`

指定打印时的行长度。

如果您不想在格式化 Markdown 时进行换行，可以将 `proseWrap` 选项设为禁用来关闭它。

- 语言：全部
- 默认值：`100`
- 覆盖 `.editorconfig.max_line_length`

## proseWrap

类型：`"always" | "never" | "preserve"`

如何包裹文本。

- `"always"`: Wrap prose to the print width
- `"never"`: Put each prose block on a single line, relying on editor/viewer soft wrapping
- `"preserve"`: Keep wrapping as-is

By default, wrapping is preserved, since some services use a linebreak-sensitive renderer (e.g. GitHub comments, BitBucket).

- 语言：Markdown、MDX、YAML
- 默认值：`"preserve"`

## quoteProps

类型：`"as-needed" | "consistent" | "preserve"`

更改对象中属性何时加引号。

- 语言：JS、JSX、TS、TSX
- 默认值：`"as-needed"`

## semi

类型：`boolean`

在语句末尾打印分号。

- 语言：JS、JSX、TS、TSX
- 默认值：`true`

## singleAttributePerLine

类型：`boolean`

Enforce single attribute per line.

- Languages: JSX, TSX, HTML, Angular, Vue, MJML, Svelte, Astro
- 默认值：`false`

## 单引号

类型：`boolean`

使用单引号代替双引号。

对于 JSX，您可以设置 `jsxSingleQuote` 选项。

- Languages: JS, JSX, TS, TSX, CSS, Less, SCSS, Markdown, MDX, YAML, Handlebars, Svelte, Astro
- 默认值：`false`
- 覆盖 `.editorconfig.quote_type`

## sortImports

类型：`object | boolean`

排序 import 语句。

Uses a similar algorithm to [eslint-plugin-perfectionist/sort-imports](https://perfectionist.dev/rules/sort-imports).

Pass `true` or an object to enable, `false` to disable.

- 语言：JS、JSX、TS、TSX
- 默认：禁用

### sortImports.customGroups

类型：`array`

定义您自己的组以匹配非常具体的导入。

The first matching definition is used, and custom groups take precedence over predefined groups.
To give a predefined group precedence, define an equivalent custom group and put it first.

When multiple conditions (`elementNamePattern`, `selector`, `modifiers`) are specified,
all of them must match.

注意：预定义的组名（例如 `side_effect`、`external`）和 `unknown` 是保留名称，不能用作 `groupName`。

- 默认值：`[]`

#### sortImports.customGroups[n]

类型：`object`

##### sortImports.customGroups[n].elementNamePattern

类型：`string[]`

默认值：`[]`

用于匹配此组导入源的 glob 模式列表。

##### sortImports.customGroups[n].groupName

类型：`string`

默认值：`""`

自定义组的名称，在 `groups` 选项中使用。

##### sortImports.customGroups[n].modifiers

类型：`array`

Modifiers to match the import characteristics.
All specified modifiers must match.

###### sortImports.customGroups[n].modifiers[n]

类型：`"side_effect" | "type" | "value" | "default" | "wildcard" | "named"`

用于匹配 `customGroups` 中导入特征的修饰符（语义请参阅 `sortImports.groups`）。

##### sortImports.customGroups[n].selector

类型：`"type" | "side_effect_style" | "side_effect" | "style" | "index" | "sibling" | "parent" | "subpath" | "internal" | "builtin" | "external" | "import"`

用于匹配导入种类的选择器。

### sortImports.groups

类型：`array`

List of import groups for sorting.

Each import is assigned to a single group (or `unknown` if none matches), and groups are ordered as listed.
Within a group, imports are sorted according to `order`, `ignoreCase`, etc.

A predefined group name is a single selector with optional modifiers, joined by `-` (e.g. `type-external`).
Modifiers can be in any order, but the selector must come last.

Selectors, from most to least important:

- `type`: TypeScript type imports.
- `side_effect_style`: Side effect style imports.
- `side_effect`: Side effect imports.
- `style`: Style imports.
- `index`: Main file from the current directory.
- `sibling`: Modules from the same directory.
- `parent`: Modules from the parent directory.
- `subpath`: Node.js subpath imports.
- `internal`: Your internal modules.
- `builtin`: Node.js Built-in Modules.
- `external`: External modules installed in the project.
- `import`: Any import.

Modifiers, from most to least important:

- `side_effect`: Side effect imports.
- `type`: TypeScript type imports.
- `value`: Value imports.
- `default`: Imports containing the default specifier.
- `wildcard`: Imports containing the wildcard (`* as`) specifier.
- `named`: Imports containing at least one named specifier.

Wrap groups in an array to sort them together as a single group.
The order within the array is only used to break ties between imports from the same source,
e.g. `["type-external", "value-external"]` puts `import type { T } from "a"` before `import { v } from "a"`.
Like the order of groups, it is not reversed by `order: "desc"`.

To override `newlinesBetween` at a specific group boundary,
put a `{ "newlinesBetween": boolean }` marker object at that position.

- 默认值：见下文

```json
["builtin", "external", ["internal", "subpath"], ["parent", "sibling", "index"], "style", "unknown"]
```

#### sortImports.groups[n]

类型：`object | array | string`

##### sortImports.groups[n].newlinesBetween

类型：`boolean`

### sortImports.ignoreCase

类型：`boolean`

Ignore case when sorting.

- 默认值：`true`

### sortImports.internalPattern

类型：`string[]`

Prefixes for identifying internal imports.

- 默认值：`["~/", "@/", "#"]`

### sortImports.newlinesBetween

类型：`boolean`

Add newlines between groups.

- 默认值：`true`

### sortImports.order

类型：`"asc" | "desc"`

Sort in ascending or descending order.

This applies to import sources only;
the order of `groups` (and of entries within a group) is kept as is.

- 默认值：`"asc"`

### sortImports.partitionByComment

类型：`boolean`

Use comments to separate imports into logical groups.

When `true`, all comments are treated as delimiters.

```js
import { b1, b2 } from "b";
// 分区
import { a } from "a";
import { c } from "c";
```

- 默认值：`false`

### sortImports.partitionByNewline

类型：`boolean`

Use empty lines to separate imports into logical groups.

When `true`, imports are not sorted across an empty line.

```js
import { b1, b2 } from "b";

import { a } from "a";
import { c } from "c";
```

- 默认值：`false`

### sortImports.sortSideEffects

类型：`boolean`

Sort side effect imports.

Disabled by default for safety reasons.

- 默认值：`false`。

## sortPackageJson

类型：`object | boolean`

排序 `package.json` 键。

The order is NOT compatible with [prettier-plugin-packagejson](https://github.com/matzkoh/prettier-plugin-packagejson),
but we believe it is clearer and easier to navigate.

- 语言：JSON（仅限 `package.json`）
- 默认值：`true`

### sortPackageJson.sortScripts

类型：`boolean`

按字母顺序排序 `scripts` 字段。

- 默认值：`false`

## sortTailwindcss

类型：`object | boolean`

排序 Tailwind CSS 类。

Uses the same algorithm as [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss).
Option names omit the `tailwind` prefix used in the original plugin (e.g. `config` instead of `tailwindConfig`).

Pass `true` or an object to enable, `false` to disable.

- Languages: JS, JSX, TS, TSX, HTML, Vue, Angular, Handlebars, CSS, SCSS, Less, Svelte, Astro
- 默认：禁用

### sortTailwindcss.attributes

类型：`string[]`

除了 `class` 和 `className`（精确匹配）之外，要排序的附加属性列表。

注意：尚不支持正则表达式模式。

- 默认值：`[]`
- 示例：`["myClassProp", ":class"]`

### sortTailwindcss.config

类型：`string`

您的 Tailwind CSS 配置文件（v3）的路径。

注意：路径是相对于 Oxfmt 配置文件解析的。

- 默认值：自动查找 `"tailwind.config.js"`

### sortTailwindcss.functions

类型：`string[]`

应排序其参数的自定义函数名称列表（精确匹配）。

注意：尚不支持正则表达式模式。

- 默认值：`[]`
- 示例：`["clsx", "cn", "cva", "tw"]`

### sortTailwindcss.preserveDuplicates

类型：`boolean`

保留重复的类。

- 默认值：`false`

### sortTailwindcss.preserveWhitespace

类型：`boolean`

保留类周围的空白。

- 默认值：`false`

### sortTailwindcss.stylesheet

类型：`string`

您的 Tailwind CSS 样式表（v4）的路径。

注意：路径是相对于 Oxfmt 配置文件解析的。

- 默认值：已安装 Tailwind CSS 的 `theme.css`。

## svelte

类型：`object | boolean`

Options for Svelte files, which are always formatted.
Setting `true` resets to defaults, dropping options inherited from a parent scope.

`true` or an object also enables ` ```svelte ` code blocks in MDX, which Oxfmt formats through `prettier-plugin-svelte`;
`false` disables them.

NOTE: For MDX, `prettier-plugin-svelte` requires the `svelte` package (`svelte/compiler`) at runtime.
Oxfmt does NOT bundle it, so install it in your project, otherwise formatting fails.

- Languages: Svelte, MDX
- Default: Svelte files formatted with the defaults below, MDX code blocks disabled

### svelte.allowShorthand

类型：`boolean`

Whether to allow attribute shorthand if attribute name and expression are the same.

- 默认值：`true`

### svelte.indentScriptAndStyle

类型：`boolean`

是否缩进 `<script>` 和 `<style>` 标签内的代码。

- 默认值：`true`

### svelte.sortOrder

type: `"options-scripts-markup-styles" | "options-scripts-styles-markup" | "options-markup-styles-scripts" | "options-markup-scripts-styles" | "options-styles-markup-scripts" | "options-styles-scripts-markup" | "scripts-options-markup-styles" | "scripts-options-styles-markup" | "markup-options-styles-scripts" | "markup-options-scripts-styles" | "styles-options-markup-scripts" | "styles-options-scripts-markup" | "scripts-markup-options-styles" | "scripts-styles-options-markup" | "markup-styles-options-scripts" | "markup-scripts-options-styles" | "styles-markup-options-scripts" | "styles-scripts-options-markup" | "scripts-markup-styles-options" | "scripts-styles-markup-options" | "markup-styles-scripts-options" | "markup-scripts-styles-options" | "styles-markup-scripts-options" | "styles-scripts-markup-options" | "none"`

The order in which Svelte component sections are printed:
`options`, `scripts`, `markup` and `styles` joined with `-` in the desired order,
or `none` to keep the original order.

- 默认值：`"options-scripts-markup-styles"`

## tabWidth

类型：`integer`

指定每个缩进级别的空格数。

- 适用语言：全部
- 默认值：`2`
- 覆盖 `.editorconfig.indent_size`（回退到 `.editorconfig.tab_width`）

## trailingComma

类型：`"all" | "es5" | "none"`

在多行逗号分隔的语法结构中，尽可能打印尾随逗号。

例如，单行数组永远不会带有尾随逗号。

- 语言：JS、JSX、TS、TSX、JSONC、JSON5、TOML、CSS、Less、SCSS、YAML
- 默认值：`"all"`

## useTabs

类型：`boolean`

使用制表符而不是空格进行缩进。

- 语言：全部
- 默认值：`false`
- 覆盖 `.editorconfig.indent_style`。

## vueIndentScriptAndStyle

类型：`boolean`

是否缩进 Vue 文件中 `<script>` 和 `<style>` 标签内的代码。

- 语言：Vue
- 默认值：`false`。
