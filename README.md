# YouTube Speed Control

YouTube の再生速度を固定する Chrome 拡張機能。ポップアップから速度を選ぶと、YouTube が内部でリセットしても指定の速度を維持し続けます。

## 機能

- **速度固定**: 0.25x〜3.0x の10段階から選択して固定
- **ON/OFF トグル**: 無効化すると YouTube のデフォルト動作に戻る
- **自動適用**: ページ遷移や動的追加された `<video>` 要素にも自動で速度を適用
- **設定永続化**: Chrome ローカルストレージに保存し、次回起動時も維持

## 技術スタック

- **Framework**: [WXT](https://wxt.dev/) (Manifest v3)
- **Frontend**: React 19 + TypeScript
- **Storage**: WXT `storage` API (`local:settings`)

## アーキテクチャ

| ファイル | 役割 |
|---|---|
| [entrypoints/content.ts](entrypoints/content.ts) | YouTube に注入。`ratechange` イベントと MutationObserver で速度を強制維持 |
| [entrypoints/background.ts](entrypoints/background.ts) | Service Worker。インストール時のログのみ |
| [entrypoints/popup/App.tsx](entrypoints/popup/App.tsx) | ポップアップ UI。ON/OFF トグルと速度ボタン |
| [utils/storage.ts](utils/storage.ts) | `Settings` 型定義 (`enabled`, `speed`) と storage ラッパー |
| [utils/messages.ts](utils/messages.ts) | popup ↔ background ↔ content 間のメッセージ型定義 |

## セットアップ

```bash
npm install
npm run dev
```

`npm run dev` を実行すると `.wxt/user-data` の開発プロファイルでブラウザが起動します。初回ログイン後はセッションが維持されます。

## コマンド

```bash
npm run dev          # 開発サーバー起動
npm run build        # プロダクションビルド → .output/chrome-mv3/
npm test             # ユニットテスト（Vitest）
npm run test:e2e     # E2Eテスト（Playwright）
npm run compile      # TypeScript 型チェック
npm run zip          # 配布用 ZIP を生成
```

## ライセンス

MIT License
