/**
 * マンダラート関連の型定義
 */

export interface Mandala {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  cells: MandalaCell[];
}

export interface MandalaCell {
  id: string;
  mandalaId: string;
  position: number; // 0-80
  content: string;
  isCompleted: boolean;
}

/**
 * セルの位置に関するユーティリティ型
 */
export type CellPosition = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
  9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 |
  18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 |
  27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 |
  36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 |
  45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 |
  54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 |
  63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 |
  72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80;

/**
 * コアゴール（中央）のポジション
 */
export const CORE_GOAL_POSITION = 40;

/**
 * 中央グリッド（3x3）のポジション
 */
export const CENTER_GRID_POSITIONS = [30, 31, 32, 39, 40, 41, 48, 49, 50] as const;

/**
 * 中目標のポジション（中央グリッドのコアゴール以外）
 */
export const SUB_GOAL_POSITIONS = [30, 31, 32, 39, 41, 48, 49, 50] as const;
