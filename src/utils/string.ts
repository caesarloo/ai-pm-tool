/** 把来自 frontmatter/LLM 输出的 unknown 值安全地转成字符串（对象不再拼成 "[object Object]"）。 */
export function asString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return fallback;
}
