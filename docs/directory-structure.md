# ディレクトリ構成

このドキュメントでは、Mandalart2 プロジェクトのディレクトリ構成と設計方針を定義します。

## 設計原則

### コロケーション（Co-location）

関連するファイルは同じディレクトリに配置する。コンポーネント、フック、型、ユーティリティ、スタイルは機能単位でまとめる。

### 高凝集・低結合

各機能（フィーチャー）は独立して動作できるようにまとめる。共有されるものだけを共通ディレクトリに配置する。

### Compound/Composition パターン

関連するサブコンポーネントを親コンポーネントのプロパティとして公開し、柔軟な組み合わせを可能にする。

## ディレクトリ構成

```
mandalart2/
├── docs/
│   ├── tech-stack.md
│   ├── directory-structure.md
│   └── requirements.md
├── public/
│   └── images/
├── src/
│   ├── app/                        # App Router（ルーティング層）
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   ├── page.tsx
│   │   │   │   └── _components/
│   │   │   │       └── LoginForm.tsx
│   │   │   └── layout.tsx
│   │   ├── (main)/
│   │   │   ├── page.tsx
│   │   │   ├── _components/
│   │   │   │   └── MandalaList.tsx
│   │   │   ├── mandala/
│   │   │   │   ├── new/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── _components/
│   │   │   │   ├── [id]/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── _components/
│   │   │   │   │   │   ├── MandalaGrid.tsx
│   │   │   │   │   │   ├── MandalaCell.tsx
│   │   │   │   │   │   └── MandalaToolbar.tsx
│   │   │   │   │   ├── _hooks/
│   │   │   │   │   │   └── useMandalaEditor.ts
│   │   │   │   │   └── _actions/
│   │   │   │   │       └── updateCell.ts
│   │   │   │   └── _components/
│   │   │   │       └── MandalaCard.tsx
│   │   │   └── layout.tsx
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── ui/                         # 汎用UIコンポーネント（ロジックなし）
│   │   ├── Button/
│   │   │   ├── index.tsx
│   │   │   └── types.ts
│   │   ├── Card/
│   │   │   ├── index.tsx
│   │   │   ├── CardHeader.tsx
│   │   │   ├── CardBody.tsx
│   │   │   ├── CardFooter.tsx
│   │   │   └── types.ts
│   │   ├── Modal/
│   │   │   ├── index.tsx
│   │   │   ├── ModalHeader.tsx
│   │   │   ├── ModalBody.tsx
│   │   │   ├── ModalFooter.tsx
│   │   │   ├── useModal.ts
│   │   │   └── types.ts
│   │   └── Input/
│   │       ├── index.tsx
│   │       └── types.ts
│   ├── widgets/                    # ドメインコンポーネント（ビジネスロジックあり）
│   │   ├── Header/
│   │   │   ├── index.tsx
│   │   │   ├── UserMenu.tsx
│   │   │   ├── useHeaderScroll.ts
│   │   │   └── types.ts
│   │   └── ProgressRing/
│   │       ├── index.tsx
│   │       ├── useProgress.ts
│   │       └── types.ts
│   ├── lib/                        # 共有ユーティリティ
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   └── server.ts
│   │   ├── utils.ts
│   │   └── constants.ts
│   └── types/                      # 共有型定義
│       └── mandala.ts
├── .gitignore
├── .mcp.json                          # MCP サーバー設定（shadcn）
├── bun.lockb
├── CLAUDE.md
├── components.json                    # shadcn/ui 設定
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## 命名規則

| 対象 | 規則 | 例 |
|------|------|-----|
| ページ | `page.tsx` | `page.tsx` |
| レイアウト | `layout.tsx` | `layout.tsx` |
| コンポーネント | PascalCase | `MandalaGrid.tsx` |
| コンポーネントディレクトリ | PascalCase | `Card/` |
| エントリーポイント | `index.tsx` | `Card/index.tsx` |
| フック | useCamelCase | `useModal.ts` |
| ユーティリティ | camelCase | `formatDate.ts` |
| 型定義 | `types.ts` | `Card/types.ts` |
| Server Actions | camelCase | `updateCell.ts` |

## プライベートディレクトリ

`_` プレフィックスを使用してルーティングから除外する。

| ディレクトリ | 用途 |
|-------------|------|
| `_components/` | ページ固有のコンポーネント |
| `_hooks/` | ページ固有のフック |
| `_actions/` | Server Actions |
| `_utils/` | ページ固有のユーティリティ |

## ui と widgets

| ディレクトリ | 責務 | 特徴 |
|-------------|------|------|
| `src/ui/` | 汎用UIコンポーネント | ロジックなし、props のみで制御、他プロジェクトに移植可能 |
| `src/widgets/` | ドメインコンポーネント | ビジネスロジックあり、アプリ固有の機能を提供 |

### ui（汎用UIコンポーネント）

- **shadcn/ui** をベースに構築
- ビジネスロジックを持たない
- props のみで見た目と振る舞いを制御
- 他プロジェクトにも流用可能

#### shadcn/ui コンポーネントの追加

```bash
# コンポーネントを追加（src/ui/ に配置される）
bunx shadcn@latest add button
bunx shadcn@latest add card dialog input

# 複数同時に追加
bunx shadcn@latest add button card dialog
```

追加されたコンポーネントは `src/ui/` にフラットに配置されます：

```
src/ui/
├── button.tsx          # shadcn/ui Button
├── card.tsx            # shadcn/ui Card
├── dialog.tsx          # shadcn/ui Dialog
└── input.tsx           # shadcn/ui Input
```

#### カスタムコンポーネント

shadcn/ui を拡張したカスタムコンポーネントはディレクトリ構成で管理：

```
src/ui/Card/
├── index.tsx           # メインコンポーネント + Compound exports
├── CardHeader.tsx      # サブコンポーネント
├── CardBody.tsx
├── CardFooter.tsx
└── types.ts            # 型定義
```

### widgets（ドメインコンポーネント）

- ビジネスロジックを内包
- アプリケーション固有の機能を提供
- 関連するフック、型、ヘルパーをコロケーション

```
src/widgets/Header/
├── index.tsx           # メインコンポーネント
├── UserMenu.tsx        # サブコンポーネント
├── useHeaderScroll.ts  # 専用フック
└── types.ts            # 型定義
```

## Compound/Composition パターン

関連するサブコンポーネントを親のプロパティとして公開する。

### 実装例

```tsx
// src/ui/Card/index.tsx
import { CardHeader } from './CardHeader';
import { CardBody } from './CardBody';
import { CardFooter } from './CardFooter';

function CardRoot({ children, className }: CardProps) {
  return <div className={cn('rounded-lg border', className)}>{children}</div>;
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
});
```

### 使用例

```tsx
<Card>
  <Card.Header>
    <h2>タイトル</h2>
  </Card.Header>
  <Card.Body>
    <p>コンテンツ</p>
  </Card.Body>
  <Card.Footer>
    <Button>保存</Button>
  </Card.Footer>
</Card>
```

### Modal の例（状態管理を含む）

```tsx
// src/ui/Modal/index.tsx
export const Modal = Object.assign(ModalRoot, {
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
  Trigger: ModalTrigger,
});

// 使用例
const { isOpen, open, close } = useModal();

<Modal open={isOpen} onClose={close}>
  <Modal.Header>確認</Modal.Header>
  <Modal.Body>削除しますか？</Modal.Body>
  <Modal.Footer>
    <Button variant="ghost" onClick={close}>キャンセル</Button>
    <Button variant="danger" onClick={handleDelete}>削除</Button>
  </Modal.Footer>
</Modal>
```

## ルートグループ

`()` を使用して URL に影響を与えずにルートをグループ化する。

| グループ | 用途 |
|---------|------|
| `(auth)` | 認証関連ページ（未ログイン用レイアウト） |
| `(main)` | メインアプリページ（ログイン済み用レイアウト） |

## 配置ルール

### ページ固有 → `_components/`, `_hooks/`, `_actions/`

そのページでのみ使用されるファイルは、ページディレクトリ内に配置する。

```
src/app/(main)/mandala/[id]/
├── page.tsx
├── _components/
│   └── MandalaGrid.tsx
└── _hooks/
    └── useMandalaEditor.ts
```

### 複数ページで共有 → `src/ui/`, `src/widgets/`, `src/lib/`

2つ以上のページで使用されるファイルは、共有ディレクトリに昇格させる。

### 親ルートで共有 → 親ディレクトリの `_components/`

同じルート配下の複数ページで共有する場合は、親ディレクトリに配置する。

```
src/app/(main)/mandala/
├── _components/
│   └── MandalaCard.tsx      # /mandala 配下で共有
├── new/
│   └── page.tsx
└── [id]/
    └── page.tsx
```

## インポートパス

パスエイリアス `@/*` を使用する。

```typescript
// 汎用UIコンポーネント
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';

// ドメインコンポーネント
import { Header } from '@/widgets/Header';
import { ProgressRing } from '@/widgets/ProgressRing';

// 共有ユーティリティ
import { cn } from '@/lib/utils';

// 共有型
import type { Mandala } from '@/types/mandala';

// 相対パス（同一機能内）
import { MandalaGrid } from './_components/MandalaGrid';
import { useMandalaEditor } from './_hooks/useMandalaEditor';
```

## Server Actions

Server Actions は関連するページの `_actions/` ディレクトリに配置する。

```typescript
// src/app/(main)/mandala/[id]/_actions/updateCell.ts
'use server'

export async function updateCell(cellId: string, content: string) {
  // ...
}
```
