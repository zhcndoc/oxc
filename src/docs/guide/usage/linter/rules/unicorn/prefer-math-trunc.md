---
title: "unicorn/prefer-math-trunc | Oxlint"
rule: "unicorn/prefer-math-trunc"
category: "Pedantic"
version: "0.0.18"
default: false
type_aware: false
fix: "fixable_suggestion"
upstream: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-math-trunc.md"
---

<!-- 此文件由 tasks/website_linter/src/rules/doc_page.rs 自动生成。请勿手动编辑。 -->

<script setup>
import { data } from '../version.data.js';
const source = `https://github.com/oxc-project/oxc/blob/${ data }/crates/oxc_linter/src/rules/unicorn/prefer_math_trunc.rs`;
</script>

<RuleHeader />

### 作用

Prefers use of [`Math.trunc()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/trunc) instead of bitwise operations or `parseInt(String(x), 10)` for clarity and more reliable results.

It prevents the use of the following patterns:

- `x | 0` ([`bitwise OR`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_OR) 与 0)
- `~~x`（两个 [`bitwise NOT`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_NOT)）
- `x >> 0` ([`Signed Right Shift`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Right_shift) 与 0)
- `x << 0` ([`Left Shift`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Left_shift) 与 0)
- `x ^ 0` ([`bitwise XOR Shift`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR) 与 0)
- `parseInt(String(x), 10)` and `Number.parseInt(String(x), 10)`

### 为什么这不好？

Using bitwise operations or `parseInt(String(x), 10)` to truncate numbers is not clear and does not work reliably in [some cases](https://stackoverflow.com/a/34706108/11687747).

### 示例

此规则的**错误**代码示例：

```javascript
const foo = 1.1 | 0;
const bar = parseInt(String(foo), 10);
```

此规则的**正确**代码示例：

```javascript
const foo = Math.trunc(1.1);
const bar = Math.trunc(foo);
```

## 如何使用

<RuleHowToUse />

## 版本

此规则在 v0.0.18 中添加。

## 参考

<RuleReferences />
