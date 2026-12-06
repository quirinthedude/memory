import type { GameSettings } from "../ui/settings";

export type BoardSize = "small" | "medium" | "large";

export type PlayerId = "blue" | "orange";

export type Scores = Record<PlayerId, number>;

export interface BoardConfig {
  rows: number;
  columns: number;
}

export const BOARD_SIZES: Record<BoardSize, BoardConfig> = {
  small: { rows: 4, columns: 4 },
  medium: { rows: 4, columns: 6 },
  large: { rows: 6, columns: 6 },
};

export interface MemoryCard {
  id: number;
  pairId: number;
  image: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: MemoryCard[];
  currentPlayer: "blue" | "orange";
  scores: Record<"blue" | "orange", number>;
  flippedCards: number[];
  isLocked: boolean;
}

export interface GameContext {
  state: GameState;
  board: HTMLElement;
  settings: GameSettings;
  onStateChange: (state: GameState) => void;
  onComplete: (state: GameState) => void;
}
