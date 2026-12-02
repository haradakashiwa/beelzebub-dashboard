// Tiny i18n: Chinese source strings are the keys; other languages map them.
// Shared by client and server. Placeholders look like {name}.
import en from "./en"

export type Lang = "zh" | "en"
export const LANGS: { value: Lang; label: string }[] = [
  { value: "en", label: "English" },
  { value: "zh", label: "中文" },
]
export const DEFAULT_LANG: Lang = "en"

export type Vars = Record<string, string | number>
export type T = (key: string, vars?: Vars) => string

export function translate(lang: Lang, key: string, vars?: Vars): string {
  let s = lang === "en" ? (en[key] ?? key) : key
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))
  return s
}

export const translator =
  (lang: Lang): T =>
  (key, vars) =>
    translate(lang, key, vars)

/** Identity (Chinese) translator, the default for shared helpers. */
export const zh: T = translator("zh")

export const localeOf = (lang: Lang) => (lang === "zh" ? "zh-CN" : "en-US")

export const isLang = (v: unknown): v is Lang => v === "zh" || v === "en"
