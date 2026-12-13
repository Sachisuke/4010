// index.html の __ITEMS__ / __LINKS__ に data/*.json を埋め込みます。
// 使い方: node build.mjs   （JSONを編集したら毎回実行）
import { readFileSync, writeFileSync, mkdirSync, existsSync, cpSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));

// data/items/*.json を1件ずつ読み込み、1つの一覧にまとめる
const itemDir = join(root, "data/items");
const itemFiles = readdirSync(itemDir).filter(f => f.endsWith(".json")).sort();
const rawItems = itemFiles.map(f => {
  const it = JSON.parse(readFileSync(join(itemDir, f), "utf8"));
  if (it.id + ".json" !== f) throw new Error("ファイル名と id が一致しません: " + f + " (id=" + it.id + ")");
  return it;
});
rawItems.sort((a, c) => String(a.id).localeCompare(String(c.id)));
const items = {
  updated_at: rawItems.reduce((max, it) => (it.updated_at && it.updated_at > max ? it.updated_at : max), ""),
  items: rawItems
};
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

for (const dir of [dist, docs]) {
  cpSync(join(root, "assets"), join(dir, "assets"), { recursive: true });
  cpSync(join(root, "admin.html"), join(dir, "admin.html"));
}
console.log("✅ built: dist/index.html, dist/admin.html, docs/index.html, docs/admin.html  (items=" + items.items.length + ", links-groups=" + links.groups.length + ")");