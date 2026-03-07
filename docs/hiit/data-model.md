# HIIT データモデル

## HIITの構造

```
HIIT = InitialDelay → Module[1] → ModuleRest → Module[2] → ... → Module[ModuleRepeat]
Module = Work[1] → WorkRest → Work[2] → ... → Work[WorkRepeat]
```

- 最後のModuleの後にModuleRestは入らない
- 最後のWorkの後にWorkRestは入らない

## パラメータ

| パラメータ   | 型     | 単位 | 説明                                   |
| ------------ | ------ | ---- | -------------------------------------- |
| InitialDelay | number | 秒   | タイマー開始からWork開始までの猶予時間 |
| Work         | number | 秒   | 運動の時間                             |
| WorkRest     | number | 秒   | Work間の休憩時間                       |
| WorkRepeat   | number | 回   | 1Module内のWorkの繰り返し回数          |
| ModuleRest   | number | 秒   | Module間の休憩時間                     |
| ModuleRepeat | number | 回   | Moduleの繰り返し回数                   |

## テンプレート

```ts
type HiitTemplate = {
  id: string;
  name: string;
  initialDelay: number;
  work: number;
  workRest: number;
  workRepeat: number;
  moduleRest: number;
  moduleRepeat: number;
};
```

### プリセットテンプレート

| 名前 | InitialDelay | Work | WorkRest | WorkRepeat | ModuleRest | ModuleRepeat |
| ---- | ------------ | ---- | -------- | ---------- | ---------- | ------------ |
| a    | 5            | 45   | 45       | 4          | 0          | 1            |
| b    | 5            | 20   | 10       | 4          | 60         | 4            |

## 永続化

- テンプレートと最後に使った設定はlocalStorageに保存する
- 再アクセス時に復元される
- 初回アクセス時のデフォルト値はプリセットテンプレートaとする
