import type { GameState, PlayerId, Scores } from "../game/types";
import type { GameSettings, Theme } from "./settings";
import confetti from "../assets/icons/code_vibes/Confetti.svg?url&no-inline";
import codeVibesScales from "../assets/icons/code_vibes/Scale-cyan.svg?url&no-inline";
import gamingTrophy from "../assets/icons/game/pockal-games.svg?url&no-inline";
import gamingScales from "../assets/icons/game/Scale-purple.svg?url&no-inline";
import daBlueWinner from "../assets/icons/da_projects/winner-blue-DA.svg?url&no-inline";
import daOrangeWinner from "../assets/icons/da_projects/winner-orange-DA.svg?url&no-inline";
import daScales from "../assets/icons/da_projects/Scale-DA.svg?url&no-inline";
import foodsBlueWinner from "../assets/icons/food/winner-blue-food.svg?url&no-inline";
import foodsOrangeWinner from "../assets/icons/food/winner-orange-food.svg?url&no-inline";
import foodsScales from "../assets/icons/food/scale-food.svg?url&no-inline";
import { getGameOutcome, type GameOutcome } from "../game/outcome";

const decorations: Record<Theme, Record<PlayerId | "draw", string | null>> = {
  "code-vibes": { blue: null, orange: null, draw: codeVibesScales },
  gaming: { blue: gamingTrophy, orange: gamingTrophy, draw: gamingScales },
  "da-projects": { blue: daBlueWinner, orange: daOrangeWinner, draw: daScales },
  foods: {
    blue: foodsBlueWinner,
    orange: foodsOrangeWinner,
    draw: foodsScales,
  },
};

const outcomeLeads: Record<GameOutcome, string> = {
  blue: "The winner is",
  orange: "The winner is",
  draw: "It's a",
  solo: "All pairs found",
};

/**
 * Manages the two-phase result screen and its lifecycle.
 * Displays the final scores before presenting the game outcome.
 */
export class ResultScreen {
  private timer: number | null = null;

  constructor(private readonly container: HTMLElement) {}

  /**
   * Initializes the result screen and schedules the outcome phase.
   * @param state - final game state
   * @param settings - settings of the completed game
   * @param onBack - callback for returning to the home screen
   */
  show(state: GameState, settings: GameSettings, onBack: () => void): void {
    const outcome = getGameOutcome(state.scores, settings.players);
    this.dispose();
    this.initializeView(settings.theme, outcome);
    this.container.innerHTML = renderGameOver(state.scores);
    this.focusTitle();

    this.scheduleOutcome(outcome, settings.theme, onBack);
  }

  /**
   * Cancels any pending outcome transition
   * and removes the rendered content.
   */
  dispose(): void {
    if (this.timer !== null) window.clearTimeout(this.timer);
    this.timer = null;
    this.container.replaceChildren();
  }

  /**
   * Moves keyboard focus to the current result title, if present.
   */
  private focusTitle(): void {
    this.container.querySelector<HTMLElement>(".result__title")?.focus();
  }

  /**
   * Initializes the data attributes for state-dependent styling.
   * @param theme - selected visual theme
   * @param outcome - calculated game outcome
   */
  private initializeView(theme: Theme, outcome: GameOutcome): void {
    this.container.dataset.theme = theme;
    this.container.dataset.phase = "game-over";
    this.container.dataset.outcome = outcome;
  }

  /**
   * Schedules the transition to the outcome phase after 1800 ms.
   * Renders the outcome, registers the back-button handler
   * and updates keyboard focus.
   * @param outcome - calculated game outcome
   * @param theme - selected visual theme
   * @param onBack - callback for returning to the home screen
   */
  private scheduleOutcome(
    outcome: GameOutcome,
    theme: Theme,
    onBack: () => void,
  ): void {
    this.timer = window.setTimeout(() => {
      this.timer = null;

      this.container.dataset.phase = "outcome";
      this.container.innerHTML = renderOutcome(outcome, theme);
      this.container
        .querySelector<HTMLButtonElement>(".result__back")
        ?.addEventListener("click", onBack);
      this.focusTitle();
    }, 1800);
  }
}

/**
 * Generates the game-over markup without modifying the DOM.
 * @param scores - final player scores
 * @returns HTML markup for the game-over phase
 */
function renderGameOver(scores: Scores): string {
  return `
      <div class="result__content" aria-live="polite">
        <h1 class="result__title" tabindex="-1">Game over</h1>
        <div class="result__score-group">
          <p class="result__score-label">Final score</p>
          <div class="result__scores">
            <span class="result__score result__score--blue">Blue <span>${scores.blue}</span></span>
            <span class="result__score result__score--orange">Orange <span>${scores.orange}</span></span>
          </div>
        </div>
      </div>
    `;
}

/**
 * Determines the result title according to the outcome and theme.
 * @param outcome - calculated game outcome
 * @param theme - selected visual theme
 * @returns formatted result title
 */
function getOutcomeTitle(outcome: GameOutcome, theme: Theme): string {
  if (outcome === "draw") return "DRAW";
  if (outcome === "solo") return "Game complete";

  const winnerName = outcome === "blue" ? "Blue" : "Orange";

  if (theme === "code-vibes") {
    return `${winnerName.toUpperCase()} PLAYER`;
  }

  return `${winnerName} Player`;
}

/**
 * Generates the outcome-specific decorative markup.
 * Uses a CSS-masked pawn as a fallback for Code Vibes winners.
 * @param outcome - calculated game outcome
 * @param theme - selected visual theme
 * @returns decorative HTML markup or an empty string
 */
function renderDecoration(outcome: GameOutcome, theme: Theme): string {
  if (outcome === "solo") return "";

  const image = decorations[theme][outcome];

  if (image) {
    return `<img class="result__decoration" src="${image}" alt="" aria-hidden="true">`;
  }

  if (theme === "code-vibes" && outcome !== "draw") {
    return `<span class="result__decoration result__decoration--pawn" aria-hidden="true"></span>`;
  }

  return "";
}

/**
 * Composes the outcome screen markup without modifying the DOM.
 * @param outcome - calculated game outcome
 * @param theme - selected visual theme
 * @returns complete HTML markup for the outcome phase
 */
function renderOutcome(outcome: GameOutcome, theme: Theme): string {
  const isWinner = outcome === "blue" || outcome === "orange";
  const lead = outcomeLeads[outcome];
  const title = getOutcomeTitle(outcome, theme);
  const decoration = renderDecoration(outcome, theme);

  return `
        <div class="result__content" aria-live="polite">
          ${isWinner && theme === "code-vibes" ? `<img class="result__confetti" src="${confetti}" alt="" aria-hidden="true">` : ""}
          <p class="result__lead">${lead}</p>
          <h1 class="result__title" tabindex="-1">${title}</h1>
          ${decoration}
          <button class="result__back" type="button">${theme === "code-vibes" ? "Back to start" : "Home"}</button>
        </div>
      `;
}
