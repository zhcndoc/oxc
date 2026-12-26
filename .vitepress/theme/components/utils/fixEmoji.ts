const fixEmoji = (fix: string) => {
  switch (fix) {
    case "fixable_fix":
    case "conditional_fix":
      return "🛠️";
    case "fixable_suggestion":
    case "conditional_suggestion":
      return "💡";
    case "fixable_dangerous_fix":
    case "conditional_dangerous_fix":
      return "⚠️ 🛠️";
    case "fixable_dangerous_suggestion":
    case "conditional_dangerous_suggestion":
      return "⚠️ 💡";
    case "conditional_safe_fix_or_suggestion":
    case "fixable_safe_fix_or_suggestion":
      return "🛠️ 💡";
    case "fixable_dangerous_fix_or_suggestion":
    case "conditional_dangerous_fix_or_suggestion":
      return "⚠️ 🛠 💡";
    case "pending":
      return "🚧";
    case "none":
    default:
      return "";
  }
};

export const hasFix = (fix: string) => fix !== "none" && fix !== "pending";

export const fixMessage = (fix: string | undefined) => {
  const f = fix ?? "none";

  if (f === "none") {
    return "此规则没有可用的自动修复。";
  }
  if (f === "pending") {
    return "此规则计划支持自动修复，目前尚未实现。";
  }

  // Parse tokens after the prefix (e.g., "fixable_dangerous_fix_or_suggestion")
  const tokens = f.split("_");
  const prefix = tokens[0];
  const rest = tokens.slice(1);
  const isConditional = prefix === "conditional";
  const hasFix = rest.includes("fix");
  const hasSuggestion = rest.includes("suggestion");
  const isDangerous = rest.includes("dangerous");

  // Determine the noun per Rust logic
  let noun = "自动修复";
  if (hasFix && hasSuggestion) {
    noun = "自动修复和建议";
  } else if (hasFix) {
    noun = "自动修复";
  } else if (hasSuggestion) {
    noun = "建议";
  }

  const scope = isConditional ? "此规则的部分违规" : "此规则";
  const risk = isDangerous ? "危险的" : "";
  return `${scope}可使用${risk}${noun}。`;
};

export default fixEmoji;
