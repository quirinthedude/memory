import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import page from "../../index.html?raw";
import type { PlayerId } from "../../src/game/types";

function element<T extends HTMLElement = HTMLElement>(selector: string): T {
  const found = document.querySelector<T>(selector);
  if (!found) throw new Error(`Expected the current screen to contain ${selector}`);
  return found;
}

function expectOnlyScreen(id: string): void {
  const sections = Array.from(document.querySelectorAll("#app section"));
  expect(sections.map((section) => section.id)).toEqual([id]);
  expect(sections[0].hasAttribute("hidden")).toBe(false);
}

function startRound(startingPlayer: PlayerId = "orange"): void {
  element("#start-game").click();
  element('input[name="theme"][value="gaming"]').click();
  element(`input[name="starting-player"][value="${startingPlayer}"]`).click();
  element('input[name="board-size"][value="small"]').click();
  element("#start-memory-game").click();
}

// Use the rendered pair IDs so that a real shuffle is possible on every start.
function pairs(): HTMLButtonElement[][] {
  const cards = Array.from(document.querySelectorAll<HTMLButtonElement>("#game-board button"));
  const ids = new Set(cards.map((card) => card.dataset.pairId));
  expect(ids.size).toBeGreaterThan(0);
  return Array.from(ids, (id) => cards.filter((card) => card.dataset.pairId === id));
}

function matchAllPairs(): number {
  const boardPairs = pairs();
  for (const [first, second] of boardPairs) {
    first.click();
    second.click();
  }
  return boardPairs.length;
}

function openQuitDialog(): HTMLDialogElement {
  const dialog = element<HTMLDialogElement>("#quit-game-dialog");
  // jsdom 26 lacks modal methods. Supply only their open-state effect on this instance.
  dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => { dialog.open = false; };
  element(".game-header__exit").click();
  expect(dialog.open).toBe(true);
  return dialog;
}

beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  // main captures #app at import time. Install the actual page body first,
  // then import main explicitly (scripts inserted with innerHTML do not execute).
  document.body.innerHTML = new DOMParser().parseFromString(page, "text/html").body.innerHTML;
  await import("../../src/main");
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
  document.body.replaceChildren();
});

describe("screen lifecycle", () => {
  it("starts with Home alone and replaces its section when opening Settings", () => {
    // Counting even hidden sections distinguishes removal from merely hiding Home.
    expectOnlyScreen("home");
    const home = element("#home");

    element("#start-game").click();

    expectOnlyScreen("settings");
    expect(home.isConnected).toBe(false);
  });

  it("starts exactly one game per form submission across two completed rounds", async () => {
    // A duplicate submit handler could silently replace a playable board with another.
    // The spy counts starts while still running the real initializer.
    const game = await import("../../src/game/game");
    const starts = vi.spyOn(game, "initializeGame");

    const startingPlayers = ["blue", "orange"] as const;
    for (const [index, startingPlayer] of startingPlayers.entries()) {
      const otherPlayer = startingPlayer === "blue" ? "orange" : "blue";
      startRound(startingPlayer);
      expect(starts).toHaveBeenCalledTimes(index + 1);
      expectOnlyScreen("game");
      const section = element("#game");
      expect(element(".game-header__active").dataset.player).toBe(startingPlayer);
      expect(element('[data-score="blue"]').textContent).toBe("0");
      expect(element('[data-score="orange"]').textContent).toBe("0");

      const score = matchAllPairs();
      expect(element(`[data-score="${startingPlayer}"]`).textContent).toBe(String(score));
      expect(element(`[data-score="${otherPlayer}"]`).textContent).toBe("0");
      vi.advanceTimersByTime(500);

      expectOnlyScreen("result");
      expect(section.isConnected).toBe(false);
      expect(element(`.result__score--${startingPlayer} span`).textContent).toBe(String(score));
      expect(element(`.result__score--${otherPlayer} span`).textContent).toBe("0");
      vi.advanceTimersByTime(1800);
      element(".result__back").click();
      expectOnlyScreen("home");
    }
  });

  it("resumes the same turn after closing the quit dialog", () => {
    startRound();
    const [first, partner] = pairs()[0];
    first.click();
    const dialog = openQuitDialog();

    // Emulate the browser default for a submitted dialog form, which jsdom lacks.
    // The real resume button must still submit the correct form for this to run.
    const form = dialog.querySelector<HTMLFormElement>('form[method="dialog"]')!;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      dialog.close();
    }, { once: true });
    element("#resume-game").click();
    expect(dialog.open).toBe(false);
    partner.click();

    // Rebuilding the board or discarding the first flip would lose this point.
    expectOnlyScreen("game");
    expect(element('[data-score="orange"]').textContent).toBe("1");
  });

  it("quits before the final flip finishes without sending the next round to Result", () => {
    startRound();
    const schedule = vi.spyOn(window, "setTimeout");
    const cancel = vi.spyOn(window, "clearTimeout");
    matchAllPairs();
    const timerIndex = schedule.mock.calls.findIndex(([, delay]) => delay === 500);
    expect(timerIndex).toBeGreaterThanOrEqual(0);
    const timer = schedule.mock.results[timerIndex].value;

    openQuitDialog();
    element("#confirm-quit-game").click();
    expectOnlyScreen("home");
    // Check here: initializeGame would otherwise clean up a timer left by Quit.
    expect(cancel).toHaveBeenCalledWith(timer);
    startRound();
    const [first, partner] = pairs()[0];
    first.click();
    vi.advanceTimersByTime(500);

    expectOnlyScreen("game");
    partner.click();
    expect(element('[data-score="orange"]').textContent).toBe("1");
  });
});
