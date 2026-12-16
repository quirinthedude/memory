import "@fontsource/almarai/400.css";
import "@fontsource/almarai/700.css";
import "@fontsource/almarai/800.css";
import "@fontsource/red-rose/700.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/figtree/700.css";
import "@fontsource/delius-unicase/700.css";
import "@fontsource/klee-one/latin-400.css";
import "@fontsource/klee-one/600.css";

import "./styles/main.scss";

import { renderHome } from "./ui/home-render";
import { initSettings, type GameSettings, type Theme } from "./ui/settings";
import { renderGame } from "./ui/game-render";
import { renderResult } from "./ui/result-render";
import { GameHeader } from "./ui/game-header";
import { disposeGame, initializeGame } from "./game/game";
import { ResultScreen } from "./ui/result-screen";
import { renderSettings } from "./ui/settings-render";

/** Section IDs used to switch between application views. */
type View = "home" | "settings" | "game" | "result";

const resultContainer = document.querySelector<HTMLElement>("#result");
const resultScreen = resultContainer ? new ResultScreen(resultContainer) : null;
const quitDialog =
  document.querySelector<HTMLDialogElement>("#quit-game-dialog");
const resumeButton =
  quitDialog?.querySelector<HTMLButtonElement>("#resume-game");
const quitButton =
  quitDialog?.querySelector<HTMLButtonElement>("#confirm-quit-game");

/**
 * Shows the selected section and hides the others. Switching away from the
 * game also closes an open quit dialog.
 *
 * @param view - ID of the section to display.
 */
function showView(view: View): void {
  if (view !== "game" && quitDialog?.open) quitDialog.close();
  const sections = document.querySelectorAll<HTMLElement>("main > section");

  sections.forEach((section) => {
    section.hidden = section.id !== view;
  });
}

/** Cleans up the game and result screen, then returns home and focuses the start button. */
function returnHome(): void {
  disposeGame();
  resultScreen?.dispose();
  showView("home");
  document.querySelector<HTMLButtonElement>("#start-game")?.focus();
}

/**
 * Opens the quit confirmation dialog with theme-specific button labels.
 *
 * @param theme - Active game theme used for the dialog's appearance and labels.
 * @param trigger - Exit button to focus before opening the dialog so it can regain focus on close.
 */
function openQuitDialog(theme: Theme, trigger: HTMLButtonElement): void {
  if (!quitDialog || quitDialog.open || !resumeButton || !quitButton) return;

  quitDialog.dataset.theme = theme;
  resumeButton.textContent =
    theme === "gaming" || theme === "foods"
      ? "No, back to game"
      : "Back to game";
  quitButton.textContent = theme === "gaming" ? "Yes, quit game" : "Exit game";
  trigger.focus({ preventScroll: true });
  quitDialog.showModal();
}

quitButton?.addEventListener("click", () => {
  if (!quitDialog?.open) return;
  quitDialog.close();
  returnHome();
});

/**
 * Starts a game, keeps its header in sync with play, and displays the result
 * when the game ends.
 *
 * @param settings - Options selected on the settings screen for this game.
 */
function startGame(settings: GameSettings): void {
  resultScreen?.dispose();
  const game = document.querySelector<HTMLElement>("#game");
  if (!game) return;

  const container = game.querySelector<HTMLElement>("#game-header");
  if (!container) return;

  let header: GameHeader | null = null;

  const state = initializeGame(
    settings,
    (state) => header?.update(state),
    (state) => {
      showView("result");
      resultScreen?.show(state, settings, returnHome);
    },
  );
  if (!state) return;

  game.dataset.theme = settings.theme;

  //initialize header
  header = new GameHeader(container, settings.theme, (trigger) =>
    openQuitDialog(settings.theme, trigger),
  );

  // beginning oft state
  header.update(state);

  showView("game");
}

function initHome(): void {
  const app = document.querySelector<HTMLElement>("#app");

  app?.insertAdjacentHTML("afterbegin", renderHome());
  app?.insertAdjacentHTML("beforeend", renderSettings());
  app?.insertAdjacentHTML("beforeend", renderGame());
  app?.insertAdjacentHTML("beforeend", renderResult());

  const resultContainer = document.querySelector<HTMLElement>("#result");
  const resultScreen = resultContainer
    ? new ResultScreen(resultContainer)
    : null;
  const quitDialog =
    document.querySelector<HTMLDialogElement>("#quit-game-dialog");

  document
    .querySelector("#start-game")
    ?.addEventListener("click", () => showView("settings"));
}

// use existing callback
initHome();
initSettings(startGame);
