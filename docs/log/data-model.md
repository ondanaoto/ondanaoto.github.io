# Log データモデル

3つの粒度(週次/月次/四半期)で進捗を振り返るためのログデータを定義する。
複数の **トピック**(開発=`math4x` / 数理物理=`math-physics` 等)を同じスキーマで並列に運用する。

## ファイル構成

```
src/data/log/
├── weekly.schema.json     ← スキーマ(全トピック共通)
├── monthly.schema.json
├── quarterly.schema.json
├── math4x/                ← トピック「Math4X」(開発)
│   ├── weekly.json
│   ├── monthly.json
│   └── quarterly.json
└── math-physics/          ← トピック「数理物理」(学習)
    ├── weekly.json
    ├── monthly.json
    └── quarterly.json
```

トピックごとにディレクトリを切り、`weekly.json` / `monthly.json` / `quarterly.json` を並べる。スキーマは全トピック共通なので `src/data/log/` 直下に1組だけ置く。

**スキーマの正本は `*.schema.json` ファイル**。VS Code は `.vscode/settings.json` の `json.schemas` 設定で `src/data/log/*/weekly.json` などの glob にスキーマをバインド済みで、編集時に補完・バリデーションが効く。

TypeScript の `src/types/log.ts` も同じ形を表現しているが、UI からの参照用。JSON ファイル自体の正・誤判定はスキーマが基準。

## トピックの追加

新しいトピックを追加する場合:

1. `src/data/log/<topic>/` を作成
2. `weekly.json` / `monthly.json` / `quarterly.json` を `[]` で初期化
3. `src/app/log.tsx` の `TOPICS` 配列にエントリを追加(キー・ラベル・データの import を3粒度分書く)

スキーマや UI コンポーネントは共有されるので追加作業はない。

## フィールド一覧

### WeeklyLog

| Field            | 型         | Required | 制約 / 説明                                |
| ---------------- | ---------- | -------- | ------------------------------------------ |
| `weekOf`          | `string`   | ✅       | `YYYY-MM-DD`(その週の金曜日)             |
| `wins`            | `string[]` | -        | よかった点(トピック本体)                 |
| `lifeWins`        | `string[]` | -        | 生活面のよかった点                         |
| `reflection`      | `string[]` | -        | 反省点(トピック本体)                     |
| `lifeReflection`  | `string[]` | -        | 生活面の反省点                             |
| `improvement`     | `string[]` | -        | 改善方法(トピック本体)                   |
| `lifeImprovement` | `string[]` | -        | 生活面の改善方法                           |
| `goals`           | `Goal[]`   | ✅       | 今週の目標(空配列可)                     |

`wins`/`reflection`/`improvement` はそのトピックそのものに関する記述。
`lifeWins`/`lifeReflection`/`lifeImprovement` は **そのトピックを進める文脈での生活面**(集中環境、睡眠など)に関する記述。学習系トピックなどで使わなければ省略でよい。

### MonthlyLog

| Field            | 型         | Required | 制約 / 説明                  |
| ---------------- | ---------- | -------- | ---------------------------- |
| `month`           | `string`   | ✅       | `YYYY-MM`                    |
| `wins`            | `string[]` | -        | よかった点                   |
| `lifeWins`        | `string[]` | -        | 生活面のよかった点           |
| `reflection`      | `string[]` | -        | 反省点                       |
| `lifeReflection`  | `string[]` | -        | 生活面の反省点               |
| `improvement`     | `string[]` | -        | 改善方法                     |
| `lifeImprovement` | `string[]` | -        | 生活面の改善方法             |
| `goals`           | `Goal[]`   | ✅       | 今月の目標                   |

### QuarterlyLog

| Field            | 型         | Required | 制約 / 説明                  |
| ---------------- | ---------- | -------- | ---------------------------- |
| `quarter`         | `string`   | ✅       | `YYYY-{Spring\|Summer\|Autumn\|Winter}`(例 `2026-Spring`)。Spring=4-6月 / Summer=7-9月 / Autumn=10-12月 / Winter=1-3月 |
| `wins`            | `string[]` | -        | よかった点                   |
| `lifeWins`        | `string[]` | -        | 生活面のよかった点           |
| `reflection`      | `string[]` | -        | 反省点                       |
| `lifeReflection`  | `string[]` | -        | 生活面の反省点               |
| `improvement`     | `string[]` | -        | 改善方法                     |
| `lifeImprovement` | `string[]` | -        | 生活面の改善方法             |
| `goals`           | `Goal[]`   | ✅       | 今後3ヶ月の目標              |

### Goal

`string` または `{ text, score?, note?, history? }` のいずれか。

| Field     | 型                | Required | 制約 / 説明                          |
| --------- | ----------------- | -------- | ------------------------------------ |
| `text`    | `string`          | ✅       | 目標の本文(現在版)                 |
| `score`   | `number`          | -        | 達成度(0〜100)。バー表示の根拠     |
| `note`    | `string`          | -        | スコアの補足コメント                 |
| `history` | `GoalRevision[]`  | -        | 過去バージョンの本文(古い順)       |

#### GoalRevision

目標の修正履歴エントリ。現在版は `text` 側、過去版は `history` 配列に古い順で積む。

| Field  | 型       | Required | 制約 / 説明                        |
| ------ | -------- | -------- | ---------------------------------- |
| `text` | `string` | ✅       | そのバージョンの目標本文           |
| `note` | `string` | -        | そのバージョンに紐づく補足         |

期中に目標を修正する場合は、現在の `text`(必要なら `note` も)を `history` 末尾に push し、新しい文言を `text` に上書きする。`score` は履歴を持たない(常に現在版の達成度)。

**例**

```jsonc
"goals": [
  "目標立案時はシンプルな文字列で OK",
  {
    "text": "コンテンツ4本",
    "score": 50,
    "note": "2本に留まった。週次の執筆枠を確保できなかった。"
  },
  {
    "text": "動画5本を投稿する",
    "score": 20,
    "note": "1本のみ",
    "history": [
      { "text": "動画3本を投稿する", "note": "月中で目標を引き上げた" }
    ]
  }
]
```

## グルーピングルール

ネスト表示(Q ▸ M ▸ W)のため、各エントリは親キーに紐付ける。グルーピングは **トピック内で完結** する(トピックを跨いで集計しない)。

- **週 → 月**: `weekOf` が属する月を `YYYY-MM` で算出
- **月 → 四半期**: `month` の月番号から季節ラベルを算出(4-6月=Spring, 7-9月=Summer, 10-12月=Autumn, 1-3月=Winter)
- **週が月をまたぐ場合**: 金曜日(`weekOf`)の月で判定

## ソート順

表示時は新しいものを上に。配列の追記順は気にしなくてよく、レンダリング時にソートする。

## 親エントリ不在時の挙動

月次や四半期のエントリがまだ書かれていない期間も、所属する週は表示される。親エントリ自体は目標を持たないので、`今月の目標`/`今後3ヶ月の目標` セクションは描画されない。

## 目標の書き方の指針

`score` で 0〜100 評価するため、目標テキストには測定可能な数値を含める。

- ✅ `"コンテンツ4本"`、`"MAU 100到達"`、`"HIIT週2回"`
- ❌ `"頑張る"`、`"なんとなく改善"`

数値化が難しい場合でも `"〜を3本書く"` のように達成判定の閾値を持たせる。
