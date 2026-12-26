---
title: "jest/prefer-to-be | Oxlint"
rule: "jest/prefer-to-be"
category: "Style"
version: "0.2.14"
default: false
type_aware: false
fix: "fixable_suggestion"
upstream: "https://github.com/jest-community/eslint-plugin-jest/blob/main/docs/rules/prefer-to-be.md"
---

<!-- 此文件由 tasks/website_linter/src/rules/doc_page.rs 自动生成。请勿手动编辑。 -->

<script setup>
import { data } from '../version.data.js';
const source = `https://github.com/oxc-project/oxc/blob/${ data }/crates/oxc_linter/src/rules/jest/prefer_to_be.rs`;
</script>

<RuleHeader />

### 作用

建议对原始字面量使用 `toBe` 匹配器，并对 `null`、`undefined` 和 `NaN` 使用特定的匹配器。

### 为什么这不好？

This rule recommends using the `toBe` matcher for primitive literals, as
it forms the most grammatically natural sentence. For `null`,
`undefined`, and `NaN` this rule recommends using their specific `toBe`
matchers, as they give better error messages as well.

### 示例

以下是此规则的**错误**代码示例：

```javascript
expect(value).not.toEqual(5);
expect(getMessage()).toStrictEqual("hello world");
expect(loadMessage()).resolves.toEqual("hello world");
```

以下是此规则的**正确**代码示例：

```javascript
expect(value).not.toBe(5);
expect(getMessage()).toBe("hello world");
expect(loadMessage()).resolves.toBe("hello world");
expect(didError).not.toBe(true);
expect(catchError()).toStrictEqual({ message: "oh noes!" });
```

## 如何使用

<RuleHowToUse />

## 版本

此规则在 v0.2.14 中加入。

## 参考资料

<RuleReferences />
