import type { GameSettings } from "../ui/settings";
import { BOARD_SIZES } from "./types";
import type { MemoryCard, GameState, GameContext } from "./types";
import { createShuffleDeck, mapDeckToCards } from "./deck";
import { renderBoard } from "./board";
import { getThemeConfig } from "../data/theme-config";

let gameState: GameState | null = null;
let activeBoard: HTMLElement | null = null;
let pendingTimer: number | null = null;

/**
 * Cancels any pending turn timer, removes the board's click handler,
 * and releases the active game state.
 */
export function disposeGame(): void {
  if (pendingTimer !== null) window.clearTimeout(pendingTimer);
  pendingTimer = null;
  if (activeBoard) activeBoard.onclick = null;
  activeBoard = null;
  gameState = null;
}

/**
 * Disposes of the previous game and sets up a shuffled board for a new game.
 *
 * @param settings - Board size, card theme, and number of players.
 * @param onStateChange - Called when a player scores or the turn passes to the other player.
 * @param onComplete - Called with the final state after the last pair's flip animation.
 * @returns The new game state, or null if the board element is missing.
 */
export function initializeGame(
  settings: GameSettings,
  onStateChange: (state: GameState) => void,
  onComplete: (state: GameState) => void,
): GameState | null {
  disposeGame();
  const board = document.querySelector<HTMLElement>("#game-board");
  if (!board) return null;
  activeBoard = board;

  const config = BOARD_SIZES[settings.boardSize];
  const themeConfig = getThemeConfig(settings.theme);

  board.dataset.size = settings.boardSize;

  const deck = createShuffleDeck((config.rows * config.columns) / 2);

  gameState = {
    cards: mapDeckToCards(deck, themeConfig.cardFaces),
    currentPlayer: "blue",
    scores: { blue: 0, orange: 0 },
    flippedCards: [],
    isLocked: false,
  };

  renderBoard(board, config, gameState.cards, themeConfig.cardBack);

  const state = gameState;

  const context: GameContext = {
    state,
    board,
    settings,
    onStateChange,
    onComplete,
  };

  board.onclick = (event) => {
    const target = event.target;

    const card = findCardButton(target);
    if (!card || !board.contains(card)) return;

    const index = Number(card.dataset.index);
    const memoryCard = state.cards[index];

    if (cannotFlipCard(memoryCard, state)) return;

    flipCard(memoryCard, card, state, index);

    //Wait for second card
    if (state.flippedCards.length < 2) return;

    state.isLocked = true;

    evaluateTurn(context);
  };
  return gameState;
}

/**
 * Finds the memory-card button associated with the click target.
 *
 * @param target - Original click target.
 * @returns The closest matching card button, or null if none is found.
 */
function findCardButton(target: EventTarget | null): HTMLButtonElement | null {
  if (!(target instanceof Element)) return null;

  return target.closest<HTMLButtonElement>(".game-board__card");
}

/**
 * Checks whether the board or the selected card prevents a flip.
 *
 * @param memoryCard - Card at the selected index, if present.
 * @param state - Current game state.
 * @returns True if the board is locked or the card is missing, face up, or matched.
 */
function cannotFlipCard(
  memoryCard: MemoryCard | undefined,
  state: GameState,
): boolean {
  return (
    !memoryCard ||
    state.isLocked ||
    memoryCard.isFlipped ||
    memoryCard.isMatched
  );
}

/**
 * Reveals the card, updates its accessible label, and records it for this turn.
 *
 * @param memoryCard - Selected memory card.
 * @param card - Board button representing the card.
 * @param state - Game state tracking the current turn.
 * @param index - Card's position in the deck.
 */
function flipCard(
  memoryCard: MemoryCard,
  card: HTMLButtonElement,
  state: GameState,
  index: number,
): void {
  memoryCard.isFlipped = true;
  card.classList.add("is-flipped");
  card.setAttribute("aria-label", `Card ${index + 1}, face up`);
  state.flippedCards.push(index);
}

/**
 * Compares the pair IDs of the two revealed cards and handles the result.
 *
 * @param context - Active game context with both card indices in the turn state.
 */
function evaluateTurn(context: GameContext): void {
  const { state, board, settings, onStateChange } = context;
  const [firstIndex, secondIndex] = state.flippedCards;
  const firstCard = state.cards[firstIndex];
  const secondCard = state.cards[secondIndex];

  if (firstCard.pairId === secondCard.pairId) {
    handleMatch(firstCard, secondCard, context);
    return;
  }
  //different pair -> back to game
  handleMismatch(firstCard, secondCard, firstIndex, secondIndex, context);
}

/**
 * Marks the pair as matched and awards the current player a point.
 * The player keeps the turn unless this pair completes the game.
 *
 * @param firstCard - First card revealed this turn.
 * @param secondCard - Matching card revealed second.
 * @param context - Game state and callbacks for reporting the score and completion.
 */
function handleMatch(
  firstCard: MemoryCard,
  secondCard: MemoryCard,
  context: GameContext,
): void {
  const { state, onStateChange, onComplete } = context;
  firstCard.isMatched = true;
  secondCard.isMatched = true;

  state.scores[state.currentPlayer]++;
  onStateChange(state);

  state.flippedCards = [];
  if (state.cards.every((card) => card.isMatched)) {
    // Keep the final pair visible until its existing 0.5s flip finishes.
    pendingTimer = window.setTimeout(() => {
      pendingTimer = null;
      if (gameState === state) onComplete(state);
    }, 500);
  } else {
    state.isLocked = false;
  }
}

/**
 * Leaves the mismatched cards visible for one second, then turns them face down
 * and unlocks the board. In a two-player game, the other player takes the next turn.
 *
 * @param firstCard - First card revealed this turn.
 * @param secondCard - Nonmatching card revealed second.
 * @param firstIndex - Deck index used to locate the first card's button.
 * @param secondIndex - Deck index used to locate the second card's button.
 * @param context - Active game context used to reset the turn and update the board.
 */
function handleMismatch(
  firstCard: MemoryCard,
  secondCard: MemoryCard,
  firstIndex: number,
  secondIndex: number,
  context: GameContext,
): void {
  const { state, board, settings, onStateChange } = context;
  pendingTimer = window.setTimeout(() => {
    pendingTimer = null;
    if (gameState !== state) return;
    firstCard.isFlipped = false;
    secondCard.isFlipped = false;

    for (const cardIndex of [firstIndex, secondIndex]) {
      const element = board.querySelector<HTMLButtonElement>(
        `.game-board__card[data-index="${cardIndex}"]`,
      );
      element?.classList.remove("is-flipped");
      element?.setAttribute("aria-label", `Card ${cardIndex + 1}, face down`);
    }

    state.flippedCards = [];

    if (settings.players === 2) {
      state.currentPlayer = state.currentPlayer === "blue" ? "orange" : "blue";

      onStateChange(state);
    }

    state.isLocked = false;
  }, 1000);
}
