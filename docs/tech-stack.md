# 技術スタック

このドキュメントでは、Mandalart2 プロジェクトで使用する技術スタックの詳細を説明します。

## コア技術

### Next.js 16.1.3

**役割**: フルスタックReactフレームワーク

**採用理由**:
- App Router によるファイルベースルーティング
- Server Components のネイティブサポート
- 優れたパフォーマンス最適化（自動コード分割、画像最適化）
- TypeScript のファーストクラスサポート

**設定ファイル**: `next.config.ts`

### React 19.2.3

**役割**: UIライブラリ

**主要な特徴**:
- Server Components（デフォルト）
- Concurrent Features
- Suspense for Data Fetching
- 自動バッチング

### TypeScript ^5

**役割**: 型安全な JavaScript

**設定**:
- strict モード有効
- パスエイリアス: `@/*` → `./src/*`
- ターゲット: ES2017

**設定ファイル**: `tsconfig.json`

## スタイリング

### Tailwind CSS ^4

**役割**: ユーティリティファーストCSSフレームワーク

**特徴**:
- CSS-first 設定（v4 新機能）
- 自動コンテンツ検出
- CSS 変数ベースのテーマ
- JIT（Just-In-Time）コンパイル

**設定ファイル**: `postcss.config.mjs`

### PostCSS

**役割**: CSS トランスフォーメーション

**プラグイン**:
- `@tailwindcss/postcss` - Tailwind CSS 4 用プラグイン

## 開発ツール

### Bun

**役割**: JavaScript ランタイム & パッケージマネージャー

**使用理由**:
- 高速なパッケージインストール
- ネイティブ TypeScript サポート
- Node.js 互換 API

**ロックファイル**: `bun.lockb`

### ESLint ^9

**役割**: JavaScript/TypeScript リンター

**設定**:
- `eslint-config-next` を拡張
- フラット設定（v9 新形式）

**設定ファイル**: `eslint.config.mjs`

## UI ライブラリ

### React Aria

**役割**: アクセシブルな UI コンポーネントライブラリ（ドラッグ＆ドロップ）

**採用理由**:
- Adobe が開発・メンテナンス
- WAI-ARIA 準拠の高いアクセシビリティ
- ヘッドレス設計（スタイルは自由にカスタマイズ可能）
- 優れたドラッグ＆ドロップ機能（`@react-aria/dnd`）

**使用パッケージ**:
- `@react-aria/dnd` - ドラッグ＆ドロップ機能
- `@react-stately/dnd` - ドラッグ＆ドロップの状態管理

**用途**: サイドバー/リストでの中目標・タスクの並び替え

## フォント

### Noto Sans Japanese

**フォント**:
- Noto Sans JP: 日本語対応のサンセリフフォント

**特徴**:
- Google Fonts 提供の高品質日本語フォント
- 豊富なウェイト（100〜900）
- 優れた可読性とモダンなデザイン

**読み込み方法**: `next/font/google` による最適化読み込み（セルフホスティング）

## 依存関係一覧

### 本番依存関係（dependencies）

| パッケージ | バージョン | 用途 |
|-----------|-----------|------|
| next | 16.1.3 | フレームワーク |
| react | 19.2.3 | UI ライブラリ |
| react-dom | 19.2.3 | React DOM レンダラー |
| @react-aria/dnd | ^3 | ドラッグ＆ドロップ |
| @react-stately/dnd | ^3 | DnD 状態管理 |

### 開発依存関係（devDependencies）

| パッケージ | バージョン | 用途 |
|-----------|-----------|------|
| @tailwindcss/postcss | ^4 | Tailwind CSS 処理 |
| @types/node | ^20 | Node.js 型定義 |
| @types/react | ^19 | React 型定義 |
| @types/react-dom | ^19 | React DOM 型定義 |
| eslint | ^9 | リンター |
| eslint-config-next | 16.1.3 | Next.js ESLint 設定 |
| tailwindcss | ^4 | CSS フレームワーク |
| typescript | ^5 | 型システム |

## デプロイ

### Vercel

**役割**: ホスティング & デプロイプラットフォーム

**特徴**:
- Next.js との最適な統合（Vercel が Next.js の開発元）
- 自動プレビューデプロイ（PR ごと）
- Edge Functions サポート
- 簡単なドメイン設定

**デプロイコマンド**:
```bash
vercel          # プレビューデプロイ
vercel --prod   # 本番デプロイ
```

## バージョン管理ポリシー

- **メジャーバージョン**: 十分なテスト後に更新
- **マイナー/パッチ**: 定期的に更新
- **セキュリティアップデート**: 即時対応
