# 「40までにしたい10のこと」リリース＆予約カレンダー

関連商品・イベントの発売日、予約開始日、予約締切、チケット受付、当落発表、開催初日／最終日を
カレンダーとタイムラインで確認できる、ファンによる非公式のまとめサイトです。
静的サイト（HTML/CSS/JS のみ）＋ JSON データ管理で、GitHub Pages にそのまま公開できます。

## できること

- **カレンダー表示**：月間カレンダーに、予定の種類ごとに色分けしたバッジを表示（受付開始・締切・当落・発売/初日・開催中・最終日）
- **タイムライン表示**：月別のリストで全予定を時系列に確認
- **注目の予定**：7日以内の締切、開催中のイベント、日付未定のアイテムを上部にハイライト
- **フィルター／検索**：商品・イベントの種別切り替え、予定の種類のオン・オフ、名前で検索
- **詳細モーダル**：日時一覧、販売形態、会場、購入・申込リンク、一次ソース、Googleカレンダー追加
- **公式リンク集**：公式サイト／SNS／通販／チケットへのポータル
- **画像フォールバック**：`image_url` 未設定・読み込み失敗時はプレースホルダーを表示
- **スマホ対応**：狭い画面ではカレンダーのマスを色付きラベルに圧縮
- **JST 固定**：端末の時刻設定に依存せず、日本時間で「今日」「締切間近」を判定

## ディレクトリ構成

```
.
├─ index.html          # テンプレート（__ITEMS__ / __LINKS__ にデータを埋め込む）
├─ build.mjs           # data/*.json を読み込み、検証して dist/ と docs/ に出力
├─ admin.html          # 管理画面（GitHub API 経由でアイテムを追加・編集・削除）
├─ data/
│  ├─ items/           # 商品・イベントのデータ（1アイテム = 1ファイル: <id>.json）
│  └─ links.json       # 公式リンク集
├─ dist/               # ビルド成果物（index.html / admin.html / assets）
├─ docs/               # GitHub Pages 公開用（Settings → Pages → /docs）
├─ .github/workflows/validate.yml  # push 時にデータを検証し、dist/docs を再ビルドして自動コミット
└─ .nojekyll           # GitHub Pages で Jekyll を無効化
```

## 使い方

1. `data/items/<id>.json`（アイテムを追加するときはファイルを1つ増やす）または `data/links.json` を編集
2. ビルド

   ```bash
   node build.mjs
   ```

3. `dist/index.html`（または `docs/index.html`）をブラウザで開く

> データはビルド時に HTML へ埋め込まれるため、`file://` で直接開いても表示できます。
> 公開 URL では `fetch` で読む構成にも変更できますが、CORS を避けるため現在は埋め込み方式です。

## データ項目

`data/items/<id>.json` の 1 件（商品・イベント共通スキーマ。ファイル名は `<id>.json`）：

```json
{
  "id": "bluray-box-2027",
  "type": "goods",
  "category": "disc",
  "subcategory": "Blu-ray",
  "title": "ドラマ「40までにしたい10のこと」Blu-ray BOX",
  "image_url": null,
  "image_credit": null,
  "sales_type": "初回生産限定版あり／店舗別特典あり",
  "location": null,
  "schedule": {
    "entry_start": "2026-11-20T10:00:00+09:00",
    "entry_end": "2026-12-20T23:59:00+09:00",
    "lottery_result": null,
    "start_date": "2027-01-21",
    "end_date": null
  },
  "urls": { "official": "https://…", "store": "https://…", "ticket": null, "x": "https://…" },
  "sources": [
    { "media": "公式X", "label": "告知内容", "url": "https://…", "checked_at": "2026-12-10", "image_url": "https://…" }
  ],
  "note": "備考",
  "updated_at": "2026-12-10"
}
```

- `schedule` の日付は `YYYY-MM-DD` または `YYYY-MM-DDTHH:mm:ss+09:00`。未定は `null`。
- 日付キーからカレンダーの予定を自動生成します：
  `entry_start`→受付開始 / `entry_end`→締切 / `lottery_result`→当落発表 / `start_date`→発売・初日 / `end_date`→最終日
- イベント（`type: "event"`）で `start_date` と `end_date` の両方がある場合、会期中の毎日を「開催中」としてカレンダーに表示します（タイムラインは初日・最終日のみ）。
- `type` は `goods`（商品）か `event`（イベント）。イベントは `location` を持てます。
- `urls`（購入・申込）と `sources`（情報の根拠）は分けて管理します。
- `sources[].image_url` は一次ソースの画像URLです。アイテムの `image_url` が未設定のとき、詳細モーダルのサムネイルに最初のソース画像が使われます。

## 管理画面（サイト上で更新）

公開サイトの `admin.html`（例: `https://<user>.github.io/<repo>/admin.html`）から、アイテムの追加・編集・削除ができます。

1. GitHub の fine-grained personal access token を作成（対象リポジトリの **Contents: Read and write** のみ許可）
2. owner / repo / branch / トークンを入力して「読み込む」
3. フォームで編集して「保存」または「削除」

- 保存時は `data/items/<id>.json` が GitHub API 経由で直接更新されます。
- トークンは `sessionStorage`（「この端末に保存」を選ぶと `localStorage`）にのみ保存し、api.github.com 以外へ送信しません。共用 PC では保存しないでください。
- 保存後、GitHub Actions がサイトを再ビルドして自動コミットします（数十秒〜数分で公開サイトに反映）。
- トークンを使わず、フォームの「JSONをダウンロード」でファイルを書き出すこともできます。

## 注意

- 現在登録しているサンプルデータの URL は `example.com` のプレースホルダーです。実際の公式・販売ページ URL に差し替えてください。
- 公式画像の無断転載は避け、`image_url` には権利上問題のない画像のみ設定してください。
- 掲載内容はファンのまとめです。最新・正確な情報は公式サイトをご確認ください。