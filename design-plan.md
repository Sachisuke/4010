kind: software (site-kind software) — ユーザー指定A: 分類を上げて演出を上限まで解禁
deal: hero=split / palette=brand(current colours: bg #FFFFFF ink #43343A accent #2E7D46 surface #FFF3F8) / type=client-specified Zen Kurenaido (Funnel Displayは不採用、ユーザーのfontベース指定を優先) / effect=silk-folds on hero frame / moments=line-carries-colour (section transition) + letters-assemble (statement) / hero moment=liquid-hover はsplit heroの規定として同梱扱い
palette why: 現行の白地+パステルピンク+緑グラデは作品の世界観とぬいぐるみ画像に直結するため、抽選のsoot-pale-lime等は採用せずクライアントカラーをbrand生成した

sections:
1. hero (split, 1 screen): 左にh1+lead+CTA(カレンダーへ/公式リンクへ)、右にbrand.pngを大配置しsilk-foldsを枠の地として敷く。浮動カード=直近締切1件(live fact)
2. highlights (注目の予定, 1 screen): 7日以内締切/開催中/日付未定の3カード。line-carries-colourの境界でこのセクションへ入る
3. calendar (カレンダー, 2 screens許容): 検索+種別+凡例toolbarと月グリッド。連続帯表示は現行ロジック維持
4. statement (letters-assemble, 1 screen): 「買い逃し防止。」等の短い宣言を巨大タイポで。Zen Kurenaidoで組む
5. timeline (月別タイムライン, 1 screen): 前月/今月へ/翌月ナビ+一覧
6. links (公式リンク集, 1 screen): official/collabグループ
footer closing: サイト名+公開区分+コピーライト1行

constraints:
- 機能・データ形式は現行維持: __ITEMS__/__LINKS__埋め込み、build.mjs契約、検索/絞込/カレンダー帯/ダイアログ/タイムライン月送りの動作は変更しない
- 画像は assets/brand.png のみ。アイコンは現行インラインSVGスプライトを維持(実色はロゴ系のみ画像)
- フォントは Zen Kurenaido のみ
- 検証: gate.mjs(software) / check.mjs / consistency / perf。分類上げによりeffects/scenes/momentsの上限(ビート3つまで)を適用
