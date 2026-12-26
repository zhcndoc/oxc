---
title: "不支持的功能 | Oxfmt"
description: Oxfmt 尚不支持的 Prettier 功能和选项。
---

# 不支持的功能

:::info
这些功能已在计划中。请关注我们的 [里程碑](https://github.com/oxc-project/oxc/milestone/19)。
:::

## 配置限制

目前不支持：

- `package.json` 中的 `prettier` 字段
- 子目录中的嵌套 `.editorconfig`
- `experimentalTernaries` 选项

注意：默认 `printWidth` 为 `100`（Prettier 使用 `80`）。

## Prettier 插件

不支持安装 Prettier 插件，但常用插件的功能已内置。参见 [超越 Prettier](./beyond-prettier#built-in-plugins)。

关于 Oxfmt 在不同框架和文件类型中支持的内容，请参阅 [兼容性矩阵](/compatibility)。
