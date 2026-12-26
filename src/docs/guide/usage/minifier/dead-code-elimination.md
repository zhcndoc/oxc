# Dead Code Elimination

Oxc 压缩器支持消除死代码。例如，它会移除 `if (false)` 块内的语句及未使用的私有类字段。

默认启用死代码消除。设置 `compress: false` 可将其关闭。

::: tip Useful features in the transformer

Other than the options below, you can also use [the `define` feature in the transformer](/docs/guide/usage/transformer/global-variable-replacement#define) to replace global identifiers with constant expressions to remove more dead code.

:::

## Drop Console

`dropConsole` 会移除 `console.log(...)` 之类的直接调用，即使 `console` 是局部绑定。它不会移除可选链调用。

```js
// input
const bar = window.bar();
console.log("foo", bar, baz());

// output
const bar = window.bar();
```

```js
// Example
import { minify } from "oxc-minify";

const result = await minify("lib.js", code, {
  compress: {
    dropConsole: true,
  },
});
```

::: warning The whole call expression is removed

移除调用也会移除其参数及其副作用。要在结果未使用时保留参数的副作用，请改用 [`compress.treeshake.manualPureFunctions: ['console']`](#define-pure-functions)。

:::

## Drop Debugger

You can remove all `debugger` statements by enabling the `dropDebugger` option. This option is enabled by default. This option behaves similar to [Terser](https://terser.org/)'s `drop_debugger` option and [esbuild's `drop: ['debugger']` option](https://esbuild.github.io/api/#drop).

```js
// input
debugger;

// output
```

```js
// Example
import { minify } from "oxc-minify";

const result = await minify("lib.js", code, {
  compress: {
    dropDebugger: true,
  },
});
```

## Drop Labels

You can remove all labeled statements with specified labels by enabling the `dropLabels` option. This option behaves similar to [esbuild's `dropLabels` option](https://esbuild.github.io/api/#drop-labels).

```js
// input
DEV: console.log("foo");
console.log("bar");

// output
console.log("bar");
```

```js
// Example
import { minify } from "oxc-minify";

const result = await minify("lib.js", code, {
  compress: {
    dropLabels: ["DEV"],
  },
});
```

## Unused Declarations

设置 `compress.unused: false` 可保留未使用的声明。`"keep_assign"` 设置仍会移除未使用的声明，但将简单赋值计为一次使用。

```js
import { minify } from "oxc-minify";

const code = "function unused() {}";

const defaults = await minify("lib.mjs", code);
console.log(defaults.code); // ""

const kept = await minify("lib.mjs", code, {
  compress: { unused: false },
  mangle: false,
});
console.log(kept.code); // "function unused(){}"
```

## Keep `name` Property Values

压缩可能删除函数名和类名，名称缩短也可能重命名它们。可配置 `compress.keepNames` 和 [`mangle.keepNames`](./mangling#keep-name-property-values) 来保留这些名字。

```js
import { minify } from "oxc-minify";

const code = "export const bar = function foo() {};";
const result = await minify("lib.mjs", code, {
  compress: {
    keepNames: { function: true, class: true },
  },
  mangle: { keepNames: true },
});
console.log(result.code); // "export const bar=function foo(){};"
```

## Controlling Side Effect Detection

There are multiple options to control the side effect detection.

### Pure Annotations

By default, Oxc minifier respects pure annotations. Pure annotations are annotation comments that marks expressions that can be safely removed if their return values are not used. See [the draft specification proposal](https://github.com/javascript-compiler-hints/compiler-notations-spec) for more information.

This can be disabled by setting `compress.treeshake.annotations` option to `false`.

#### `#__PURE__` / `@__PURE__`

The `#__PURE__` annotation is used to mark function calls that can be safely removed if their return values are not used. Note that it only marks the function call itself and does not cover the arguments of it.

If you want to mark other expressions or the cover the arguments, you can wrap them with a IIFE and put the `#__PURE__` annotation on it.

```js
// input
/* #__PURE__ */ foo();
/* #__PURE__ */ new Foo();
/* #__PURE__ */ foo(bar());
/* #__PURE__ */ (() => {
  foo(bar());
})();
console.log(/* #__PURE__ */ foo());
console.log(/* #__PURE__ */ new Foo());

// output
bar();
console.log(foo());
console.log(new Foo());
```

::: tip The function does not have to be pure

Despite the name, the function does not have to be pure ([Pure function - Wikipedia](https://en.wikipedia.org/wiki/Pure_function)). It does not indicate that the calls can be cached. In other words, the function does not have to be referentially transparent ([Referential transparency - Wikipedia](https://en.wikipedia.org/wiki/Referential_transparency)).

:::

#### `#__NO_SIDE_EFFECTS__` / `@__NO_SIDE_EFFECTS__`

The `#__NO_SIDE_EFFECTS__` annotation is used to mark a function declaration that all calls of it can be safely removed if their return values are not used. This is useful if you have a function call of that function in multiple places.

```js
// input
/* #__NO_SIDE_EFFECTS__ */
export function foo() {}
/* #__NO_SIDE_EFFECTS__ */
export const bar = () => {};
foo();
bar();

// output
export function foo() {}
export const bar = () => {};
```

### Define Pure Functions

Instead of marking functions with pure annotations, you can also mark functions via the `compress.treeshake.manualPureFunctions` option. This option is an array of function names. This feature is similar to [Rollup's `treeshake.manualPureFunctions` option](https://rollupjs.org/configuration-options/#treeshake-manualpurefunctions) and [Terser](https://terser.org/)'s `pure_funcs` option.

```js
// input
foo();
foo.bar();
bar();
bar.baz();
new foo();
foo``;

// output
bar();
```

```js
// Example
import { minify } from "oxc-minify";

const result = await minify("lib.js", code, {
  compress: {
    treeshake: {
      manualPureFunctions: ["foo", "bar.baz"],
    },
  },
});
```

### Ignoring Property Read Side Effects

By default, Oxc minifier assumes that property reads have side effects. This is because the accessing a property of null throws an error. Also there's a case where a property is a getter and the getter might have a side effect. You can tell Oxc minifier to ignore those possibilities by setting `compress.treeshake.propertyReadSideEffects` option to `false`. This feature is similar to [Rollup's `treeshake.propertyReadSideEffects` option](https://rollupjs.org/configuration-options/#treeshake-propertyreadsideeffects) and [Terser](https://terser.org/)'s `pure_getters` option.

```js
// input
const foo = {
  get bar() {
    console.log("effect");
    return "bar";
  },
};
foo.bar;

// output (with `compress.treeshake.propertyReadSideEffects: false`)
```

### Ignoring Global Variable Access Side Effects

By default, Oxc minifier assumes that global variable accesses have side effects. This is because accessing a non-existent global variable throws an error. Also there's a case where a global variable is a getter and the getter might have a side effect. You can tell Oxc minifier to ignore those possibilities by setting `compress.treeshake.unknownGlobalSideEffects` option to `false`. This feature is similar to [Rollup's `treeshake.unknownGlobalSideEffects` option](https://rollupjs.org/configuration-options/#treeshake-unknownglobalsideeffects).

```js [lib.mjs]
// input
const jQuery = $;

// output (with `compress.treeshake.unknownGlobalSideEffects: false`)
```

### Ignoring Invalid Import Statement Side Effects

默认情况下，Oxc 可从普通导入中去除未使用的说明符。如果一个说明符都不剩，则只保留副作用导入。这样可以消除缺少导出的错误，但仍会报告模块解析错误。设置 `compress.treeshake.invalidImportSideEffects: true` 可保留这些说明符。

```js
// input (assume ./dependency.js exists but does not export `missing`)
import { missing } from "./dependency.js";
import { unused } from "missing-package";

// output (with `compress.treeshake.invalidImportSideEffects: true` and `mangle: false`)
import { missing } from "./dependency.js";
import { unused } from "missing-package";

// output (with `compress.treeshake.invalidImportSideEffects: false`)
import "./dependency.js";
import "missing-package";
```
