---
title: "编码代理｜Oxlint 和 Oxfmt"
description: 配置编码代理以使用 Oxlint 和 Oxfmt。
---

# 编码代理

配置编码代理，使其在编辑工作流中运行 Oxlint 和 Oxfmt。

这些示例使用 `npx` 运行本地安装的软件包。如有需要，将其替换为 `pnpm exec`、`yarn exec` 或 `bunx`。

## AGENTS.md

[Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) 和 [Claude Code](https://code.claude.com/docs/en/memory#agents-md) 会在开始工作之前读取 `AGENTS.md`。Claude Code 仅在没有 `CLAUDE.md` 时读取它，否则请在 `CLAUDE.md` 中用 `@AGENTS.md` 引入它。请将以下指引添加到项目根目录的 `AGENTS.md`：

```md [AGENTS.md]
## Linting and formatting

- After making code changes, run `npx oxlint --fix`, then run `npx oxfmt`.
- Before finishing, run `npx oxlint --deny-warnings --format=agent`.
```

代理会在会话开始时加载项目指引。添加或修改 `AGENTS.md` 后，请开启新会话。

## Claude Code

[Claude Code 钩子](https://code.claude.com/docs/en/hooks-guide#auto-format-code-after-edits)可以在 Claude 编辑文件后运行 Oxlint 和 Oxfmt。

安装 [Oxlint](./linter/quickstart)、[Oxfmt](./formatter/quickstart) 和 [`jq`](https://jqlang.org/download/)，然后将此项目钩子合并到 `.claude/settings.json`：

```json [.claude/settings.json]
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "file=$(jq -r '.tool_input.file_path'); npx oxlint --fix --no-error-on-unmatched-pattern \"$file\"; npx oxfmt --no-error-on-unmatched-pattern \"$file\""
          }
        ]
      }
    ]
  }
}
```

该钩子会应用安全的 lint 修复，并格式化已编辑的文件。不支持的文件会被跳过。在 Claude Code 中运行 `/hooks`，以确认钩子已注册。

## Oxfmt 注意事项 {#notes-on-oxfmt}

编码代理容易弄错的几点：

- 将格式化交给 Oxfmt：避免手动格式化文件或再运行 Prettier
- 部分输出有意与 Prettier 不同；请保留 [所有差异](./formatter/beyond-prettier#all-divergences) 列表中所列的格式
- `oxfmt` 默认就地改写文件；使用 `oxfmt --check` 可只检查而不写入
- 请在 [配置文件](./formatter/config)（`.oxfmtrc.json`、`.oxfmtrc.jsonc` 或 `oxfmt.config.ts`）中设置选项。CLI 不支持 `--no-semi` 等选项，也不会读取 `.prettierrc`
- 将 glob 模式加上引号，例如 `oxfmt "src/**/*.ts"`，以免被 shell 展开
