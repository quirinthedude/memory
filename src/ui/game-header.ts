import type { PlayerId } from "../game/types";

/** Scores and active player displayed in the game header. */
export interface GameHeaderState {
  scores: Record<PlayerId, number>;
  currentPlayer: PlayerId;
}

/** Displays both players' scores, indicates whose turn it is, and provides an exit button. */
export class GameHeader {
  private root: HTMLElement;

  /**
   * Replaces the container contents with a header showing zero scores and Blue's turn.
   *
   * @param container - Element that hosts the game header.
   * @param theme - Theme name applied to the header.
   * @param onExit - Callback invoked with the exit button when it is activated.
   */
  constructor(
    container: HTMLElement,
    theme: string,
    onExit: (trigger: HTMLButtonElement) => void,
  ) {
    container.innerHTML = `
      <header class="game-header" data-theme="${theme}">
        <div class="game-header__scores">
          <span class="game-header__score game-header__score--orange">
            <span class="game-header__label">Orange</span>
            <span data-score="orange">0</span>
          </span>

          <span class="game-header__score game-header__score--blue">
            <span class="game-header__label">Blue</span>
            <span data-score="blue">0</span>
          </span>
        </div>

        <div class="game-header__current">
          Current player:
          <span
            class="game-header__active"
            data-player="blue"
            role="img"
            aria-label="Blue"
          ></span>
        </div>

        <button class="game-header__exit" type="button" aria-haspopup="dialog">
          Exit game
        </button>
      </header>
    `;

    this.root = container.querySelector<HTMLElement>(".game-header")!;
    const exit = this.root.querySelector<HTMLButtonElement>(".game-header__exit")!;
    exit.addEventListener("click", () => onExit(exit));
  }

  /**
   * Updates both scores and the active player indicator, including its accessible label.
   *
   * @param state - Current scores and the player whose turn it is.
   */
  update(state: GameHeaderState): void {
    for (const player of ["blue", "orange"] as const) {
      this.root.querySelector<HTMLElement>(
        `[data-score="${player}"]`,
      )!.textContent = String(state.scores[player]);
    }

    const active = this.root.querySelector<HTMLElement>(
      ".game-header__active",
    )!;

    active.dataset.player = state.currentPlayer;
    active.setAttribute("aria-label", state.currentPlayer);
  }
}
