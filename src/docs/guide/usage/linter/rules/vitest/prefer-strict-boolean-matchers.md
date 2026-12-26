---
title: "vitest/prefer-strict-boolean-matchers | Oxlint"
rule: "vitest/prefer-strict-boolean-matchers"
category: "Style"
version: "1.57.0"
default: false
type_aware: false
fix: "fixable_suggestion"
upstream: "https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/prefer-strict-boolean-matchers.md"
---

<!-- 此文件由 tasks/website_linter/src/rules/doc_page.rs 自动生成。请勿手动编辑。 -->

<script setup>
import { data } from '../version.data.js';
const source = `https://github.com/oxc-project/oxc/blob/${ data }/crates/oxc_linter/src/rules/vitest/prefer_strict_boolean_matchers.rs`;
</script>

<RuleHeader />

### 作用

This rule warns when `toBeTruthy()` or `toBeFalsy()` is used with `expect` or `expectTypeOf`.
With `--fix-suggestions`, it will be replaced with `toBe(true)` or `toBe(false)`.

### 为什么这不好？

Truthy/falsy matchers coerce values to boolean and can hide type mistakes.
Strict boolean assertions make intent explicit and avoid accidental coercion.
The replacement is a suggestion because it changes which values pass the assertion.

### 示例

以下是此规则的**错误**代码示例：

```javascript
expect(foo).toBeTruthy();
expectTypeOf(foo).toBeTruthy();
expect(foo).toBeFalsy();
expectTypeOf(foo).toBeFalsy();
```

以下是此规则的**正确**代码示例：

```javascript
expect(foo).toBe(true);
expectTypeOf(foo).toBe(true);
expect(foo).toBe(false);
expectTypeOf(foo).toBe(false);
```

## 如何使用

<RuleHowToUse />

## 版本

此规则于 v1.57.0 中添加。

## 参考资料

<RuleReferences />
