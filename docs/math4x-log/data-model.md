# Math4X Log データモデル

3つの粒度(週次/月次/四半期)で進捗を振り返るためのログデータを定義する。

## ファイル構成

```
src/data/log/
├── weekly.json            ← 週次データ
├── weekly.schema.json     ← その JSON Schema
├── monthly.json
├── monthly.schema.json
├── quarterly.json
└── quarterly.schema.json
```

**スキーマの正本は `*.schema.json` ファイル**。VS Code は `.vscode/settings.json` の `json.schemas` 設定経由で各 JSON にスキーマをバインド済みで、編集時に補完・バリデーションが効く。

TypeScript の `src/types/log.ts` も同じ形を表現しているが、UI からの参照用。JSON ファイル自体の正・誤判定はスキーマが基準。

## フィールド一覧

### WeeklyLog

| Field            | 型         | Required | 制約 / 説明                                |
| ---------------- | ---------- | -------- | ------------------------------------------ |
| `weekOf`          | `string`   | ✅       | `YYYY-MM-DD`(その週の金曜日)             |
| `wins`            | `string[]` | -        | 仕事のよかった点                           |
| `lifeWins`        | `string[]` | -        | 生活面のよかった点                         |
| `reflection`      | `string[]` | -        | 仕事の反省点                               |
| `lifeReflection`  | `string[]` | -        | 生活面の反省点                             |
| `improvement`     | `string[]` | -        | 仕事の改善方法                             |
| `lifeImprovement` | `string[]` | -        | 生活面の改善方法                           |
| `goals`           | `Goal[]`   | ✅       | 今週の目標(空配列可)                     |

### MonthlyLog

| Field            | 型         | Required | 制約 / 説明                  |
| ---------------- | ---------- | -------- | ---------------------------- |
| `month`           | `string`   | ✅       | `YYYY-MM`                    |
| `wins`            | `string[]` | -        | 仕事のよかった点             |
| `lifeWins`        | `string[]` | -        | 生活面のよかった点           |
| `reflection`      | `string[]` | -        | 仕事の反省点                 |
| `lifeReflection`  | `string[]` | -        | 生活面の反省点               |
| `improvement`     | `string[]` | -        | 仕事の改善方法               |
| `lifeImprovement` | `string[]` | -        | 生活面の改善方法             |
| `goals`           | `Goal[]`   | ✅       | 今月の目標                   |

### QuarterlyLog

| Field            | 型         | Required | 制約 / 説明                  |
| ---------------- | ---------- | -------- | ---------------------------- |
| `quarter`         | `string`   | ✅       | `YYYY-{Spring\|Summer\|Autumn\|Winter}`(例 `2026-Spring`)。Spring=4-6月 / Summer=7-9月 / Autumn=10-12月 / Winter=1-3月 |
| `wins`            | `string[]` | -        | 仕事のよかった点             |
| `lifeWins`        | `string[]` | -        | 生活面のよかった点           |
| `reflection`      | `string[]` | -        | 仕事の反省点                 |
| `lifeReflection`  | `string[]` | -        | 生活面の反省点               |
| `improvement`     | `string[]` | -        | 仕事の改善方法               |
| `lifeImprovement` | `string[]` | -        | 生活面の改善方法             |
| `goals`           | `Goal[]`   | ✅       | 今後3ヶ月の目標              |

### Goal

`string` または `{ text, score?, note? }` のいずれか。

| Field   | 型       | Required | 制約 / 説明                          |
| ------- | -------- | -------- | ------------------------------------ |
| `text`  | `string` | ✅       | 目標の本文                           |
| `score` | `number` | -        | 達成度(0〜100)。バー表示の根拠     |
| `note`  | `string` | -        | スコアの補足コメント                 |

**例**

```jsonc
"goals": [
  "目標立案時はシンプルな文字列で OK",
  {
    "text": "コンテンツ4本",
    "score": 50,
    "note": "2本に留まった。週次の執筆枠を確保できなかった。"
  }
]
```

## グルーピングルール

ネスト表示(Q ▸ M ▸ W)のため、各エントリは親キーに紐付ける。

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
