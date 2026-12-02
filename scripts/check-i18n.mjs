// Verifies every Chinese UI string has an English translation.
// Chinese text must appear only inside string literals ("…" / '…'), which are the
// translation keys; Chinese in JSX text or template literals is reported too.
// Usage: node --no-warnings scripts/check-i18n.mjs
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const dictDir = path.join(root, "src/lib/i18n/en")
const en = {}
const from = {}
const conflicts = []
for (const f of fs.readdirSync(dictDir)) {
  if (f === "index.ts") continue
  for (const [k, v] of Object.entries((await import(path.join(dictDir, f))).default)) {
    if (k in en && en[k] !== v) conflicts.push(`conflict: ${JSON.stringify(k)} is ${JSON.stringify(en[k])} in ${from[k]} but ${JSON.stringify(v)} in ${f}`)
    en[k] = v
    from[k] = f
  }
}

const CJK = /[一-鿿　-〿＀-￯]/
const skip = [/src\/components\/ui\//, /src\/hooks\//, /src\/lib\/i18n\//]
const files = fs
  .readdirSync(path.join(root, "src"), { recursive: true })
  .map((f) => path.join("src", f))
  .filter((f) => /\.(ts|tsx)$/.test(f) && !skip.some((r) => r.test(f)))

const problems = [...conflicts]
for (const file of files) {
  const src = fs.readFileSync(path.join(root, file), "utf8")
  const lineOf = (i) => src.slice(0, i).split("\n").length
  // Tokenise just enough: comments, string literals, template literals.
  const re = /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g
  let rest = ""
  let last = 0
  for (const m of src.matchAll(re)) {
    rest += src.slice(last, m.index).replace(/[^\n]/g, (c) => c)
    last = m.index + m[0].length
    const tok = m[0]
    if (tok.startsWith("/")) continue // comment
    if (!CJK.test(tok)) continue
    if (tok.startsWith("`")) {
      problems.push(`${file}:${lineOf(m.index)} template literal with Chinese: ${tok.slice(0, 60)}`)
      continue
    }
    const key = JSON.parse(tok.startsWith("'") ? `"${tok.slice(1, -1).replace(/"/g, '\\"')}"` : tok)
    if (!(key in en)) problems.push(`${file}:${lineOf(m.index)} missing translation: ${JSON.stringify(key)}`)
  }
  rest += src.slice(last)
  rest.split("\n").forEach((l, i) => {
    if (CJK.test(l)) problems.push(`${file}:${i + 1} Chinese outside a string literal: ${l.trim().slice(0, 60)}`)
  })
}

for (const [k, v] of Object.entries(en)) {
  const ph = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join()
  if (ph(k) !== ph(v)) problems.push(`placeholder mismatch: ${JSON.stringify(k)} -> ${JSON.stringify(v)}`)
}

if (problems.length) {
  console.log(problems.join("\n"))
  console.log(`\n${problems.length} problem(s)`)
  process.exit(1)
}
console.log(`i18n OK: ${Object.keys(en).length} strings`)
