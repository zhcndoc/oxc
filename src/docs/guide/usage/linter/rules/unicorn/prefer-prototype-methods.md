---
title: "unicorn/prefer-prototype-methods | Oxlint"
rule: "unicorn/prefer-prototype-methods"
category: "Pedantic"
version: "0.0.21"
default: false
type_aware: false
fix: "conditional_fix"
upstream: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/prefer-prototype-methods.md"
---

<!-- 此文件由 tasks/website_linter/src/rules/doc_page.rs 自动生成。请勿手动编辑。 -->

<script setup>
import { data } from '../version.data.js';
const source = `https://github.com/oxc-project/oxc/blob/${ data }/crates/oxc_linter/src/rules/unicorn/prefer_prototype_methods.rs`;
</script>

<RuleHeader />

### 它的作用

此规则倾向于从原型而不是实例中借用方法。

### 为什么这不好？

“Borrowing” a method from an instance of `Array`, `Object`, or the global object is less clear than getting it from the corresponding prototype.

### 示例

此规则的**错误**代码示例：

```javascript
const array = [].slice.apply(bar);
const type = {}.toString.call(foo);
const globalType = globalThis.toString.call(foo);
Reflect.apply([].forEach, arrayLike, [callback]);
```

此规则的**正确**代码示例：

```javascript
const array = Array.prototype.slice.apply(bar);
const type = Object.prototype.toString.call(foo);
Reflect.apply(Array.prototype.forEach, arrayLike, [callback]);
const maxValue = Math.max.apply(Math, numbers);
```

## 如何使用

<RuleHowToUse />

## 版本

此规则在 v0.0.21 中添加。

## 参考资料

<RuleReferences />
