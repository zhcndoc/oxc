# FAQ

## Top level variables are removed

压缩可移除 ES 模块和 CommonJS 文件中未使用、也未导出的顶层绑定。`module: true` 会强制使用 ES 模块模式，设置 `module: false` 无法强制使用脚本模式。Oxc 仍会根据文件名和（适用时的）源代码语法判断源文件类型。

设置 [`compress.unused: false`](./dead-code-elimination#unused-declarations) 以保留未使用的声明。如果还需保留原有名称，请设置 [`mangle.toplevel: false`](./mangling#top-level-variables) 或用 `mangle: false` 关闭名称缩短。

## New lines in strings are not removed

It may be surprising that new lines in strings are not removed and replaced with `\n` in minified code. This behavior is because the character escape sequences `\n` is two bytes long while the new line character is one byte long.

<!-- prettier-ignore-start -->

```js
// this code is 16 bytes
const foo="a\nb"

// this code is 15 bytes
const foo=`a
b`
```

<!-- prettier-ignore-end -->
