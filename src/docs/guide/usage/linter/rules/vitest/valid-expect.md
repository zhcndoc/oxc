---
title: "vitest/valid-expect | Oxlint"
rule: "vitest/valid-expect"
category: "Correctness"
version: "0.0.14"
default: false
type_aware: false
fix: "fixable_suggestion"
upstream: "https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/valid-expect.md"
---

<!-- 此文件由 tasks/website_linter/src/rules/doc_page.rs 自动生成。请勿手动编辑。 -->

<script setup>
import { data } from '../version.data.js';
const source = `https://github.com/oxc-project/oxc/blob/${ data }/crates/oxc_linter/src/rules/vitest/valid_expect.rs`;
</script>

<RuleHeader />

### 它的作用

Checks that `expect()` is called correctly.
`vitest/valid-expect` also checks that `expectTypeOf()` calls use valid modifiers and invoke a matcher.

### 为什么这很糟糕？

`expect()` 是一个用于在测试中断言值的函数。
它应该只接受一个参数，也就是要测试的值。
如果你调用 `expect()` 时不传参数，或者传入多个参数，它将无法按预期工作。

### 示例

以下是此规则的**错误**代码示例：

```javascript
expect();
expect("something");
expect(true).toBeDefined;
expect(Promise.resolve("Hi!")).resolves.toBe("Hi!");
```

以下是此规则的**正确**代码示例：

```javascript
expect("something").toEqual("something");
expect(true).toBeDefined();
await expect(Promise.resolve("Hi!")).resolves.toBe("Hi!");
```

## 配置

此规则接受一个包含以下属性的配置对象：

### alwaysAwait

type: `boolean`

default: `false`

当为 `true` 时，异步断言在所有上下文中都必须被 `await`（不只是返回语句中）。

### asyncMatchers

type: `string[]`

default: `["toResolve", "toReject"]`

被视为异步、因此需要 `await` 的匹配器列表（例如 `toResolve`、`toReject`）。

### maxArgs

type: `integer`

default: `1`

`expect` 最多应传入的参数数量。

### minArgs

type: `integer`

default: `1`

`expect` 最少应传入的参数数量。

## 如何使用

<RuleHowToUse />

## 版本

此规则新增于 v0.0.14。

## 参考资料

<RuleReferences />
