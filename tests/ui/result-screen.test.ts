import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ResultScreen } from "../../src/ui/result-screen";

import type { GameSettings } from "../../src/ui/settings";
import type { GameState } from "../../src/game/types";

describe("ResultScreen", () => {
  let container: HTMLElement;
  let resultScreen: ResultScreen;
  let state: GameState;
  let settings: GameSettings;
  let onBack: any;

  beforeEach(() => {
    vi.useFakeTimers();
    container = document.createElement("div");
    document.body.appendChild(container);
    resultScreen = new ResultScreen(container);

    state = {
      cards: [],
      currentPlayer: "blue",
      scores: { blue: 5, orange: 3 },
      flippedCards: [],
      isLocked: true,
    };

    settings = {
      theme: "gaming",
      players: 2,
      boardSize: "small",
    };

    onBack = vi.fn();
  });

  afterEach(() => {
    // Cleanup
    resultScreen.dispose();
    container.remove();
    vi.useRealTimers();
  });

  it("renders the game-over phase immediately", () => {
    // Arrange

    // Act
    resultScreen.show(state, settings, onBack());
    // Assert
    const title = container.querySelector(".result__title");
    expect(title?.textContent).toBe("Game over");
  });

  it("transitions to the outcome phase after exactly 1800ms", () => {
    // Arrange

    // Act
    resultScreen.show(state, settings, onBack);

    // Assert
    expect(container.dataset.phase).toBe("game-over");

    vi.advanceTimersByTime(1799);
    expect(container.dataset.phase).toBe("game-over");

    vi.advanceTimersByTime(1);
    expect(container.dataset.phase).toBe("outcome");
  });
});
