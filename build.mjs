// index.html の __ITEMS__ / __LINKS__ に data/*.json を埋め込みます。
// 使い方: node build.mjs   （JSONを編集したら毎回実行）
import { readFileSync, writeFileSync, mkdirSync, existsSync, cpSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));

const items = read("data/items.json");
const links = read("data/links.json");

// 簡易バリデーション
const ids = new Set();
for (const it of items.items) {
  if (!it.id || !it.title || !it.type) throw new Error("id/title/type は必須です: " + JSON.stringify(it));
  if (ids.has(it.id)) throw new Error("id が重複しています: " + it.id);
  ids.add(it.id);
  for (const [k, v] of Object.entries(it.schedule || {})) {
    if (v && !/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)?)?$/.test(v))
      throw new Error(it.id + " の schedule." + k + " の日付形式が不正です: " + v);
  }
}

const template = readFileSync(join(root, "index.html"), "utf8");
if (!template.includes("__ITEMS__")) {
  console.log("index.html はすでにビルド済みです（__ITEMS__ が見つかりません）。データだけ再埋め込みする場合は src/index.template.html から作り直してください。");
  process.exit(0);
}
const out = template
  .replace("__ITEMS__", JSON.stringify(items))
  .replace("__LINKS__", JSON.stringify(links));

const dist = join(root, "dist");
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, "index.html"), out, "utf8");

// GitHub Pages で /docs を公開する場合用に docs/index.html にもコピー
const docs = join(root, "docs");
mkdirSync(docs, { recursive: true });
writeFileSync(join(docs, "index.html"), out, "utf8");

for (const dir of [dist, docs]) cpSync(join(root, "assets"), join(dir, "assets"), { recursive: true });
console.log("✅ built: dist/index.html, docs/index.html  (items=" + items.items.length + ", links-groups=" + links.groups.length + ")");