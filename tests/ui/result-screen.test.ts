import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Mock } from "vitest";

import { ResultScreen } from "../../src/ui/result-screen";
import type { GameSettings } from "../../src/ui/settings";
import type { GameState } from "../../src/game/types";

describe("ResultScreen", () => {
  let container: HTMLElement;
  let resultScreen: ResultScreen;
  let state: GameState;
  let settings: GameSettings;
  let onBack: Mock<() => void>;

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
      startingPlayer: "blue",
      boardSize: "small",
    };

    onBack = vi.fn<() => void>();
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
    resultScreen.show(state, settings, onBack);
    // Assert
    const title = container.querySelector(".result__title");
    expect(title?.textContent).toBe("Game over");
    expect(onBack).not.toHaveBeenCalled();
  });

  it("transitions to the outcome phase after exactly 1800ms", () => {
    // Arrange

    // Act
    resultScreen.show(state, settings, onBack);

    // Assert
    expect(container.dataset.phase).toBe("game-over");

    expect(onBack).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1799);
    expect(container.dataset.phase).toBe("game-over");

    vi.advanceTimersByTime(1);
    expect(container.dataset.phase).toBe("outcome");
  });

  it("calls onBack only when the back button is clicked", () => {
    resultScreen.show(state, settings, onBack);
    vi.advanceTimersByTime(1800);
    const button = container.querySelector<HTMLButtonElement>(".result__back");
    expect(onBack).not.toHaveBeenCalled();
    expect(button).not.toBeNull();
    button?.click();
    expect(onBack).toHaveBeenCalledOnce();
  });

  it("releases the outcome timer on dispose and keeps the container empty", () => {
    const schedule = vi.spyOn(window, "setTimeout");
    const cancel = vi.spyOn(window, "clearTimeout");
    resultScreen.show(state, settings, onBack);
    const timerIndex = schedule.mock.calls.findIndex(([, delay]) => delay === 1800);
    expect(timerIndex).toBeGreaterThanOrEqual(0);
    const timer = schedule.mock.results[timerIndex].value;

    resultScreen.dispose();

    // An empty container alone could still be repopulated by the scheduled callback.
    expect(cancel).toHaveBeenCalledWith(timer);
    vi.advanceTimersByTime(1800);
    expect(container.childElementCount).toBe(0);
  });
});
