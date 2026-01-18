# 要件定義書

## プロジェクト概要

### プロジェクト名
Mandalart2 - マンダラートアプリケーション

### 目的
ユーザーが目標達成のためのマンダラートを作成・管理できるWebアプリケーションを提供する。

### マンダラートとは
大谷翔平選手が高校時代に使用したことで有名になった目標達成ツール。9×9のグリッドを使用し、中心に最終目標を置き、周囲に関連する中間目標や具体的なアクションを配置する思考整理法。

### ターゲットユーザー
- 目標達成に取り組みたい一般ユーザー
- 自己成長・キャリアアップを目指す社会人
- 受験や資格取得を目指す学生
- 新年の目標やプロジェクトの計画を立てたい人

## 技術要件

### フロントエンド
- **フレームワーク**: Next.js 16 (App Router)
- **UI ライブラリ**: React 19
- **言語**: TypeScript 5
- **スタイリング**: Tailwind CSS 4

### バックエンド
- **BaaS**: Supabase
  - PostgreSQL データベース
  - Authentication（Google OAuth）
  - Row Level Security (RLS)

### インフラ
- **ホスティング**: Vercel（予定）
- **CDN**: Vercel Edge Network

## 機能要件

### フェーズ1: MVP（Minimum Viable Product）

#### F-001: ユーザー認証
- **説明**: Google アカウントでログイン/ログアウトする
- **受入条件**:
  - [ ] Googleログインボタンが表示される
  - [ ] ログイン後、ユーザー情報が表示される
  - [ ] ログアウトボタンでセッションが終了する
  - [ ] 未認証ユーザーはログインページにリダイレクトされる

#### F-002: マンダラート表示
- **説明**: 9×9のマンダラートグリッドを表示する
- **受入条件**:
  - [ ] 9×9（81セル）のグリッドが表示される
  - [ ] 中央の3×3グリッド（9セル）がメインエリアとして視覚的に区別される
  - [ ] 各セルは編集可能なテキスト入力を持つ
  - [ ] カラフルでポップなデザインで表示される

#### F-003: マンダラート作成
- **説明**: 新しいマンダラートを作成する
- **受入条件**:
  - [ ] 新規作成ボタンから空のマンダラートを作成できる
  - [ ] 中央セルに最終目標を入力できる
  - [ ] 中央グリッドの周囲8セルに中間目標を入力できる
  - [ ] 外側の8つの3×3グリッドに具体的なアクションを入力できる
  - [ ] 1ユーザーが複数のマンダラートを作成できる

#### F-004: マンダラート保存
- **説明**: 作成したマンダラートをクラウドに保存する
- **受入条件**:
  - [ ] Supabase にマンダラートデータが保存される
  - [ ] 自動保存機能（入力ごとまたは一定間隔で保存）
  - [ ] 保存状態がUIに表示される（保存中/保存済み）
  - [ ] オフライン時はローカルに一時保存し、オンライン復帰時に同期

#### F-005: マンダラート一覧
- **説明**: 保存されたマンダラートの一覧を表示する
- **受入条件**:
  - [ ] 保存済みマンダラートの一覧がカード形式で表示される
  - [ ] 各マンダラートのタイトル（中央目標）が表示される
  - [ ] 達成率（%）が表示される
  - [ ] 作成日/更新日が表示される
  - [ ] 一覧から選択して編集画面に遷移できる

#### F-006: 進捗管理
- **説明**: 各セルの達成状況を管理し、全体の進捗を表示する
- **受入条件**:
  - [ ] 各セルの完了/未完了をトグルできる
  - [ ] 全体の達成率がパーセンテージで表示される
  - [ ] 各3×3グリッドごとの達成率も表示される
  - [ ] 進捗に応じてビジュアルフィードバック（色の変化など）

#### F-007: 週次サイクル管理
- **説明**: マンダラートを週単位（月曜〜日曜）で自動管理する
- **タイムゾーン**: JST（日本標準時）固定
- **受入条件**:
  - [ ] マンダラートは月曜 00:00 (JST) に開始し、日曜 23:59 に終了する
  - [ ] 期間表示: 「1/15 ~ 1/21 (残りn日)」形式で表示される
  - [ ] 週の途中で作成した場合、その週の日曜が期限となる
  - [ ] 週終了時に未完了目標がある場合、自動的に新しいマンダラートにコピーされる
  - [ ] 週終了時に全て完了している場合、新しいマンダラートは作成されない
  - [ ] 終了した週のマンダラートは非アクティブ（編集不可）となる
  - [ ] 非アクティブなマンダラートは閲覧可能、一覧に表示される
  - [ ] 非アクティブなマンダラートは削除不可
  - [ ] 全てのマンダラートに週次サイクルが適用される

#### F-008: 非アクティブユーザー管理
- **説明**: 一定期間アクセスのないユーザーのデータを自動削除する
- **受入条件**:
  - [ ] ユーザーのアクセス日時を記録する
  - [ ] 2週間以上アクセスがないユーザーのデータは全削除される
  - [ ] Supabase Edge Function で定期実行（cron）

### フェーズ2: 機能拡張

#### F-009: マンダラート削除
- **説明**: 不要なマンダラートを削除する
- **受入条件**:
  - [ ] 削除確認ダイアログが表示される
  - [ ] 削除後、一覧から該当マンダラートが消える
  - [ ] 削除は論理削除（復元可能）または完全削除を選択可能

#### F-010: マンダラートエクスポート
- **説明**: マンダラートを画像で出力する
- **受入条件**:
  - [ ] PNG 形式で画像出力できる
  - [ ] SNS共有に適したサイズで出力される

#### F-011: テーマ切り替え
- **説明**: ライト/ダークモードの切り替え
- **受入条件**:
  - [ ] システム設定に応じた自動切り替え
  - [ ] 手動でのテーマ切り替え
  - [ ] 設定がユーザーごとに保存される

#### F-012: マンダラート検索・フィルター
- **説明**: マンダラートを検索・絞り込みする
- **受入条件**:
  - [ ] タイトルでの検索ができる
  - [ ] 達成率でのフィルターができる
  - [ ] 作成日/更新日でのソートができる

### フェーズ3: 高度な機能（将来）

#### F-013: 共有機能
- マンダラートの共有リンク生成
- 公開/非公開の設定

#### F-014: テンプレート機能
- よく使うパターンのテンプレート提供
- 自分のマンダラートをテンプレート化

#### F-015: リマインダー機能
- 定期的な振り返りリマインダー
- 目標達成期限の通知

#### F-016: 統計・分析
- 達成率の推移グラフ
- 継続日数の表示

## 非機能要件

### パフォーマンス

| 項目 | 要件 |
|------|------|
| 初期表示 (LCP) | 2.5秒以内 |
| インタラクション応答 (FID) | 100ms以内 |
| レイアウトシフト (CLS) | 0.1以下 |
| Lighthouse スコア | Performance 90+ |

### アクセシビリティ

- WCAG 2.1 AA準拠を目標
- キーボード操作のサポート
- スクリーンリーダー対応
- 十分なカラーコントラスト

### ブラウザサポート

| ブラウザ | バージョン |
|----------|-----------|
| Chrome | 最新2バージョン |
| Firefox | 最新2バージョン |
| Safari | 最新2バージョン |
| Edge | 最新2バージョン |

### レスポンシブ対応

| デバイス | ブレークポイント | 対応方針 |
|----------|-----------------|---------|
| モバイル | < 640px | タッチ操作最適化、縦スクロール |
| タブレット | 640px - 1024px | グリッド表示、タッチ/マウス両対応 |
| デスクトップ | > 1024px | フル機能、キーボードショートカット |

### セキュリティ

- Supabase Row Level Security (RLS) による認可
- XSS対策（React のエスケープ + CSP）
- CSRF対策（Supabase セッション管理）
- 入力値のサニタイズ
- HTTPS 必須

## デザイン要件

### デザインコンセプト
**カラフル・ポップ** - 明るく楽しい雰囲気で、目標達成へのモチベーションを高めるデザイン

### カラーパレット（案）

```
Primary Colors:
- メイン: #FF6B6B (Coral Red) - 活力・情熱
- サブ: #4ECDC4 (Turquoise) - 成長・希望
- アクセント: #FFE66D (Sunny Yellow) - 明るさ・ポジティブ

Secondary Colors:
- #95E1D3 (Mint) - 達成・成功
- #F38181 (Salmon) - 進行中
- #AA96DA (Lavender) - 未着手

Neutral Colors:
- Background: #FAFAFA / #1A1A2E (Dark)
- Text: #2D3436 / #EAEAEA (Dark)
- Border: #E0E0E0 / #3D3D5C (Dark)
```

### UIコンポーネント
- 角丸を多用したソフトなデザイン
- 適度なシャドウで奥行きを表現
- アニメーション（ホバー、トランジション）を活用
- 達成時の祝福アニメーション

### アイコン
- Lucide Icons または Heroicons を使用
- 線のスタイルで統一

### レイアウト構成

#### ヘッダー
- コアゴール（最終目標）を表示
- 週次期間と残日数を表示（例: 「1/15 ~ 1/21 (残り3日)」）
- ユーザーメニュー

#### PC レイアウト（> 1024px）
```
┌─────────────────────────────────────────────────┐
│ Header: [コアゴール] [1/15~1/21 残り3日] [User] │
├──────────────┬──────────────────────────────────┤
│              │                                  │
│  Sidebar     │      Mandala Grid (9×9)          │
│  (タスク一覧) │                                  │
│              │                                  │
│  - 中目標1   │                                  │
│    ├ タスク  │                                  │
│    ├ タスク  │                                  │
│    └ ...     │                                  │
│  - 中目標2   │                                  │
│    └ ...     │                                  │
│              │                                  │
└──────────────┴──────────────────────────────────┘
```
- **サイドバー**: 左側配置、折りたたみ可能
- **サイドバー内容**: 中目標とタスクのグループ一覧（空セルは非表示）
- **同期**: サイドバーとグリッドは双方向で同期
- **コアゴール**: サイドバーには表示しない（ヘッダー + グリッド中央で確認）

#### モバイルレイアウト（< 640px）
```
┌────────────────────────┐
│ Header                 │
├────────────────────────┤
│ [グリッド] [リスト]    │  ← タブ切り替え
├────────────────────────┤
│                        │
│  選択中のビュー        │
│  (グリッド or リスト)  │
│                        │
└────────────────────────┘
```
- **タブ切り替え**: グリッドビュー / リストビュー
- **リストビュー**: サイドバーと同じ内容を全画面表示

#### タブレットレイアウト（640px - 1024px）
- PC レイアウトに準拠（サイドバー幅を狭く）
- または モバイルレイアウト（画面幅に応じて自動判定）

### サイドバー/リスト表示仕様

#### グループ構造
```
中目標1（位置: 31）
├── タスク1-1（位置: 0）  [□/✓]
├── タスク1-2（位置: 1）  [□/✓]
├── ...
└── タスク1-8（位置: 8）  [□/✓]

中目標2（位置: 32）
├── タスク2-1（位置: 3）  [□/✓]
└── ...

... （8グループ）
```

#### 表示ルール
- 空セル（content が空）は非表示
- 各タスクに完了/未完了トグル
- 中目標自体も完了/未完了トグル可能
- グループは折りたたみ可能（オプション）

#### 同期動作
- サイドバーで項目をクリック → グリッドの該当セルをハイライト
- グリッドでセルをクリック → サイドバーの該当項目にスクロール
- 完了状態の変更は即座に両方に反映

## データ構造

### Supabase テーブル設計

#### users テーブル（Supabase Auth 管理）
```sql
-- Supabase Auth が自動管理
-- auth.users テーブルを参照
```

#### mandalas テーブル
```sql
CREATE TABLE mandalas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  start_date DATE NOT NULL,                    -- 週の開始日（月曜日）
  end_date DATE NOT NULL,                      -- 週の終了日（日曜日）
  is_active BOOLEAN DEFAULT TRUE,              -- アクティブ状態（編集可能かどうか）
  parent_id UUID REFERENCES mandalas(id),      -- コピー元のマンダラートID（履歴追跡用）
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS ポリシー
ALTER TABLE mandalas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own mandalas"
  ON mandalas FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own mandalas"
  ON mandalas FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own active mandalas"
  ON mandalas FOR UPDATE
  USING (auth.uid() = user_id AND is_active = TRUE);

-- 非アクティブなマンダラートは削除不可
CREATE POLICY "Users can delete own active mandalas"
  ON mandalas FOR DELETE
  USING (auth.uid() = user_id AND is_active = TRUE);
```

#### user_access_logs テーブル
```sql
CREATE TABLE user_access_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  last_access_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS ポリシー
ALTER TABLE user_access_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own access logs"
  ON user_access_logs FOR ALL
  USING (auth.uid() = user_id);

-- 非アクティブユーザー削除用のインデックス
CREATE INDEX idx_user_access_logs_last_access
  ON user_access_logs(last_access_at);
```

#### mandala_cells テーブル
```sql
CREATE TABLE mandala_cells (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mandala_id UUID REFERENCES mandalas(id) ON DELETE CASCADE NOT NULL,
  position INTEGER NOT NULL CHECK (position >= 0 AND position <= 80),
  content TEXT NOT NULL DEFAULT '',
  is_completed BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(mandala_id, position)
);

-- RLS ポリシー
ALTER TABLE mandala_cells ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage cells of own mandalas"
  ON mandala_cells FOR ALL
  USING (
    mandala_id IN (
      SELECT id FROM mandalas WHERE user_id = auth.uid()
    )
  );
```

### TypeScript 型定義

```typescript
// types/mandala.ts

export interface Mandala {
  id: string;
  userId: string;
  title: string;
  startDate: string;       // 週の開始日（月曜日）YYYY-MM-DD
  endDate: string;         // 週の終了日（日曜日）YYYY-MM-DD
  isActive: boolean;       // アクティブ状態（編集可能かどうか）
  parentId: string | null; // コピー元のマンダラートID
  createdAt: string;
  updatedAt: string;
  cells: MandalaCell[];
}

export interface MandalaCell {
  id: string;
  mandalaId: string;
  position: number;        // 0-80
  content: string;
  isCompleted: boolean;
  updatedAt: string;
}

// 計算プロパティ用のユーティリティ型
export interface MandalaCellWithMeta extends MandalaCell {
  row: number;             // 0-8
  col: number;             // 0-8
  gridIndex: number;       // 0-8（どの3×3グリッドに属するか）
  isCenter: boolean;       // 中央グリッド（gridIndex: 4）に属するか
  isCoreGoal: boolean;     // 最終目標セル（position: 40）か
}

export interface MandalaWithProgress extends Mandala {
  progress: number;        // 0-100 (%)
  gridProgress: number[];  // 各グリッドの進捗率（9要素）
  remainingDays: number;   // 残り日数
  periodDisplay: string;   // 期間表示（例: "1/15 ~ 1/21"）
}

// ユーザーアクセスログ
export interface UserAccessLog {
  id: string;
  userId: string;
  lastAccessAt: string;
}
```

### セル位置の計算

```
グリッドレイアウト（gridIndex）:
┌───┬───┬───┐
│ 0 │ 1 │ 2 │
├───┼───┼───┤
│ 3 │ 4 │ 5 │  ← 4が中央グリッド
├───┼───┼───┤
│ 6 │ 7 │ 8 │
└───┴───┴───┘

position から gridIndex を計算:
gridRow = Math.floor(Math.floor(position / 9) / 3)
gridCol = Math.floor((position % 9) / 3)
gridIndex = gridRow * 3 + gridCol

中央グリッド（gridIndex: 4）の position:
30, 31, 32, 39, 40, 41, 48, 49, 50

最終目標セル: position = 40（中央の中央）
```

## 画面一覧

| 画面ID | 画面名 | URL | 説明 |
|--------|--------|-----|------|
| S-001 | ログイン | `/login` | Google ログイン画面 |
| S-002 | ダッシュボード | `/` | マンダラート一覧（ホーム） |
| S-003 | マンダラート作成 | `/mandala/new` | 新規作成画面 |
| S-004 | マンダラート編集 | `/mandala/[id]` | 既存マンダラートの編集 |

## ユーザーストーリー

### US-001: 新規ユーザーとして
```
私は新規ユーザーとして、
Google アカウントで簡単にログインできるようにしたい。
なぜなら、新しいアカウントを作成する手間を省きたいから。
```

### US-002: 目標設定者として
```
私は目標を設定したいユーザーとして、
マンダラートを作成できるようにしたい。
なぜなら、目標を構造化して整理したいから。
```

### US-003: 継続的な利用者として
```
私は継続的にマンダラートを使いたいユーザーとして、
作成したマンダラートをクラウドに保存・編集できるようにしたい。
なぜなら、どのデバイスからでもアクセスしたいから。
```

### US-004: 進捗を確認したいユーザーとして
```
私は目標の進捗を確認したいユーザーとして、
達成率をパーセンテージで確認できるようにしたい。
なぜなら、モチベーションを維持したいから。
```

### US-005: 複数の目標を持つユーザーとして
```
私は複数の目標を管理したいユーザーとして、
複数のマンダラートを作成・管理できるようにしたい。
なぜなら、仕事やプライベートなど異なる領域の目標があるから。
```

### US-006: 週単位で目標に取り組むユーザーとして
```
私は週単位で目標に取り組みたいユーザーとして、
マンダラートが自動的に週次でリセット・継続されるようにしたい。
なぜなら、毎週新鮮な気持ちで目標に向き合いつつ、
未完了のタスクを自動的に次週に引き継ぎたいから。
```

### US-007: 過去の振り返りをしたいユーザーとして
```
私は過去の進捗を振り返りたいユーザーとして、
過去の週のマンダラートを閲覧できるようにしたい。
なぜなら、どの程度目標を達成できたか確認し、成長を実感したいから。
```

## 制約事項

- 初期リリースでは日本語のみ対応
- 無料プランのみ（将来的に有料プラン検討）
- オフライン時は閲覧のみ、編集は一時保存してオンライン復帰時に同期

## 用語集

| 用語 | 説明 |
|------|------|
| マンダラート | 9×9のグリッドを使用した目標達成ツール |
| コアゴール | 中央セル（position: 40）に配置する最終目標 |
| 中間目標 | コアゴールを達成するための8つの主要目標（中央グリッドの周囲8セル） |
| アクションアイテム | 各中間目標を達成するための具体的な行動（外側グリッドのセル） |
| グリッド | 3×3のセル群、全体で9つのグリッドがある |
| 達成率 | 完了したセルの割合をパーセンテージで表したもの |
| 週次サイクル | マンダラートの有効期間（月曜00:00〜日曜23:59 JST） |
| アクティブ | 現在の週のマンダラート、編集可能な状態 |
| 非アクティブ | 終了した週のマンダラート、閲覧のみ可能 |
| 週次ローテーション | 週末に未完了目標を新しいマンダラートにコピーする処理 |

## 変更履歴

| 日付 | バージョン | 変更内容 | 担当者 |
|------|-----------|---------|--------|
| 2025-01-19 | 1.0.0 | 初版作成 | - |
| 2025-01-19 | 1.1.0 | 要件詳細化（認証、デザイン、進捗管理、バックエンド） | - |
| 2026-01-19 | 1.2.0 | 週次サイクル機能追加（F-007, F-008）、データ構造更新 | - |
| 2026-01-19 | 1.3.0 | UIレイアウト要件追加（サイドバー、タブ切り替え、ヘッダー構成） | - |
