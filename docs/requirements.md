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
- **説明**: タスクの達成状況を数値で管理し、全体の進捗を表示する
- **受入条件**:
  - [ ] タスクには「目標数」「現在数」「単位」を設定できる
  - [ ] 目標数のデフォルト値は 1
  - [ ] 単位は任意入力（例: 回、km、時間）
  - [ ] タスクの達成率 = 現在数 ÷ 目標数
  - [ ] 全体の達成率 = 各タスクの達成率の平均
  - [ ] 中目標は配下タスク全てが 100% 達成で自動的に完了となる
  - [ ] 最終目標（コアゴール）は手動で完了/未完了をトグルできる
  - [ ] 進捗に応じてビジュアルフィードバック（色の変化など）
  - [ ] マンダラートのタイトルは最終目標の内容を自動で使用する

#### F-007: 週次サイクル管理
- **説明**: マンダラートを週単位（月曜〜日曜）で自動管理する
- **タイムゾーン**: JST（日本標準時）固定
- **受入条件**:
  - [ ] マンダラートは月曜 00:00 (JST) に開始し、日曜 23:59 に終了する
  - [ ] 期間表示: 「1/15 ~ 1/21 (残りn日)」形式で表示される
  - [ ] 週の途中で作成した場合、その週の日曜が期限となる
  - [ ] 週終了時に全タスクの達成率が 100% でない場合、自動的に新しいマンダラートにコピーされる
  - [ ] コピー時、タスクの「現在数」は 0 にリセットされる（目標数・単位は引き継ぐ）
  - [ ] 週終了時に全タスクの達成率が 100% の場合、新しいマンダラートは作成されない
  - [ ] 終了した週のマンダラートは非アクティブ（編集不可）となる
  - [ ] 非アクティブなマンダラートは閲覧可能、一覧に表示される
  - [ ] 非アクティブなマンダラートは削除不可
  - [ ] 非アクティブなマンダラートの保持上限は 10 個、超過分は古いものから自動削除
  - [ ] 全てのマンダラートに週次サイクルが適用される

#### F-008: 非アクティブユーザー管理
- **説明**: 一定期間アクセスのないユーザーのデータを自動削除する
- **受入条件**:
  - [ ] ユーザーのアクセス日時を記録する
  - [ ] 1週間アクセスがないユーザーには警告メールを送信する
  - [ ] 2週間以上アクセスがないユーザーのデータは全削除される
  - [ ] Supabase Edge Function で定期実行（cron: 毎日）

### フェーズ2: 機能拡張

#### F-009: マンダラート削除
- **説明**: アクティブなマンダラートを削除する
- **受入条件**:
  - [ ] アクティブなマンダラートのみ削除可能（非アクティブは削除不可）
  - [ ] 削除確認ダイアログが表示される
  - [ ] 削除後、一覧から該当マンダラートが消える
  - [ ] 削除されたマンダラートは週次の自動コピー対象外となる
  - [ ] 削除は完全削除（復元不可）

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
中目標1（位置: 31）  [✓ 完了 / ○ 未完了]
├── 走る         3/8回  (37.5%)
├── 読書         5/5冊  (100%) ✓
├── ...
└── 筋トレ       0/10回 (0%)

中目標2（位置: 32）  [○ 未完了]
├── 英語学習     2/7時間 (28.6%)
└── ...

... （8グループ）
```

#### 表示ルール
- 空セル（content が空）は非表示
- タスク: 「現在数 / 目標数 単位 (達成率%)」形式で表示
- タスクの現在数は直接編集可能（+/- ボタンまたは数値入力）
- 中目標: 配下タスク全て 100% で自動的に完了マーク
- 中目標自体の完了/未完了は手動トグル不可（自動計算のみ）

#### 並び替え機能
- 中目標同士の並び替え: ドラッグ＆ドロップで表示順を変更可能
- タスク同士の並び替え: 同一中目標内でドラッグ＆ドロップで表示順を変更可能
- グリッド上でもサイドバー/リスト上でも並び替え可能（両方で同期）
- 並び替え時は `position` を入れ替える（グリッド上の位置が実際に変わる）

#### 同期動作
- サイドバーで項目をクリック → グリッドの該当セルをハイライト
- グリッドでセルをクリック → サイドバーの該当項目にスクロール
- 現在数の変更は即座に両方に反映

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
  -- title は position=40 のセル（コアゴール）の content を使用するため不要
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
  is_completed BOOLEAN DEFAULT FALSE,        -- 最終目標・中目標用
  target_count INTEGER NOT NULL DEFAULT 1,   -- タスク用: 目標数
  current_count INTEGER NOT NULL DEFAULT 0,  -- タスク用: 現在数
  unit TEXT NOT NULL DEFAULT '',             -- タスク用: 単位（回、km など）
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(mandala_id, position)
);

-- RLS ポリシー
ALTER TABLE mandala_cells ENABLE ROW LEVEL SECURITY;

-- 閲覧: 自分のマンダラートのセルは全て閲覧可能
CREATE POLICY "Users can view cells of own mandalas"
  ON mandala_cells FOR SELECT
  USING (
    mandala_id IN (
      SELECT id FROM mandalas WHERE user_id = auth.uid()
    )
  );

-- 作成: 自分のマンダラートにセルを作成可能
CREATE POLICY "Users can create cells of own mandalas"
  ON mandala_cells FOR INSERT
  WITH CHECK (
    mandala_id IN (
      SELECT id FROM mandalas WHERE user_id = auth.uid()
    )
  );

-- 更新: アクティブなマンダラートのセルのみ更新可能
CREATE POLICY "Users can update cells of own active mandalas"
  ON mandala_cells FOR UPDATE
  USING (
    mandala_id IN (
      SELECT id FROM mandalas WHERE user_id = auth.uid() AND is_active = TRUE
    )
  );

-- 削除: アクティブなマンダラートのセルのみ削除可能
CREATE POLICY "Users can delete cells of own active mandalas"
  ON mandala_cells FOR DELETE
  USING (
    mandala_id IN (
      SELECT id FROM mandalas WHERE user_id = auth.uid() AND is_active = TRUE
    )
  );
```

### TypeScript 型定義

```typescript
// types/mandala.ts

export interface Mandala {
  id: string;
  userId: string;
  // title は最終目標（コアゴール）の content から自動取得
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
  isCompleted: boolean;    // 最終目標・中目標用（中目標は配下タスク全完了で自動true）
  targetCount: number;     // タスク用: 目標数（デフォルト: 1）
  currentCount: number;    // タスク用: 現在数
  unit: string;            // タスク用: 単位（例: "回", "km"）
  updatedAt: string;
}

// セルの種類を判定するためのユーティリティ型
export type CellType = 'coreGoal' | 'subGoal' | 'task';

// 計算プロパティ用のユーティリティ型
export interface MandalaCellWithMeta extends MandalaCell {
  row: number;             // 0-8
  col: number;             // 0-8
  gridIndex: number;       // 0-8（どの3×3グリッドに属するか）
  isCenter: boolean;       // 中央グリッド（gridIndex: 4）に属するか
  cellType: CellType;      // セルの種類
  progress: number;        // タスクの場合: currentCount / targetCount * 100
}

export interface MandalaWithProgress extends Mandala {
  progress: number;        // 0-100 (%) 全タスクの達成率の平均
  remainingDays: number;   // 残り日数
  periodDisplay: string;   // 期間表示（例: "1/15 ~ 1/21"）
  title: string;           // コアゴールの content から取得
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
| コアゴール（最終目標） | 中央セル（position: 40）に配置する最終目標。手動で完了/未完了をトグル可能 |
| 中目標 | コアゴールを達成するための8つの主要目標（中央グリッドの周囲8セル）。配下タスク全完了で自動的に完了となる |
| タスク | 各中目標を達成するための具体的な行動（外側グリッドのセル）。目標数・現在数・単位を持つ |
| グリッド | 3×3のセル群、全体で9つのグリッドがある |
| 目標数 | タスクの達成目標となる数値（デフォルト: 1） |
| 現在数 | タスクの現在の達成数値 |
| 達成率 | タスク: 現在数÷目標数。全体: 各タスクの達成率の平均 |
| 週次サイクル | マンダラートの有効期間（月曜00:00〜日曜23:59 JST） |
| アクティブ | 現在の週のマンダラート、編集可能な状態 |
| 非アクティブ | 終了した週のマンダラート、閲覧のみ可能、削除不可 |
| 週次ローテーション | 週末に未完了のマンダラートを新週にコピーする処理。現在数は0にリセット |
| 保持上限 | 非アクティブなマンダラートの最大保持数（10個） |

## 変更履歴

| 日付 | バージョン | 変更内容 | 担当者 |
|------|-----------|---------|--------|
| 2025-01-19 | 1.0.0 | 初版作成 | - |
| 2025-01-19 | 1.1.0 | 要件詳細化（認証、デザイン、進捗管理、バックエンド） | - |
| 2026-01-19 | 1.2.0 | 週次サイクル機能追加（F-007, F-008）、データ構造更新 | - |
| 2026-01-19 | 1.3.0 | UIレイアウト要件追加（サイドバー、タブ切り替え、ヘッダー構成） | - |
| 2026-01-19 | 2.0.0 | 進捗管理を大幅刷新: タスクに目標数/現在数/単位を追加、達成率計算方式変更、中目標の自動完了、週次コピー時のリセット仕様、非アクティブ保持上限10個、削除機能の制限明確化、RLSポリシー強化 | - |
| 2026-01-19 | 2.1.0 | 並び替え機能追加（中目標同士・タスク同士のドラッグ＆ドロップ、position 入れ替え方式） | - |
