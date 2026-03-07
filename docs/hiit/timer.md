# HIIT タイマー動作仕様

## 実行フロー

1. ユーザーがStartボタンを押す
2. InitialDelay → 各Module → (ModuleRest → 次のModule) → 終了
3. 一度開始したら基本的に最後まで走りきる（Pause/Resume操作なし）
4. 中止ボタンで途中終了が可能

## フェーズ遷移と音の対応

```
[Start押下]
  → InitialDelay開始音 → InitialDelay(カウントダウン)
  → Work開始音 → Work(カウントダウン)
  → WorkRest開始音 → WorkRest(カウントダウン)
  → Work開始音 → Work(カウントダウン)
  → ... (WorkRepeat回)
  → ModuleRest開始音 → ModuleRest(カウントダウン)
  → Work開始音 → Work(カウントダウン)
  → ... (ModuleRepeat回)
  → HIIT終了音
```

## タイマー表示

- 実行中は現在フェーズの残り時間を表示
- 再生バーの現在位置インジケーターをリアルタイムに更新

## 技術制約

- フロントエンドのみで実装（サーバー不要）
