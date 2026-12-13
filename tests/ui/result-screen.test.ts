import { describe, expect, it, vi } from "vitest";
import { ResultScreen } from "../../src/ui/result-screen";

import type { GameSettings } from "../../src/ui/settings";
import type { GameState } from "../../src/game/types";

describe("ResultScreen", () => {
  it("renders the game-over phase immediately", () => {
    // Arrange
    const container = document.createElement("div");
    document.body.appendChild(container);
    const resultScreen = new ResultScreen(container);
    const state: GameState = {
      cards: [],
      currentPlayer: "blue",
      scores: { blue: 5, orange: 3 },
      flippedCards: [],
      isLocked: true,
    };

    const settings: GameSettings = {
      theme: "gaming",
      players: 2,
      boardSize: "small",
    };

    const onBack = vi.fn();
    try {
      // Act
      resultScreen.show(state, settings, onBack());
      // Assert
      const title = container.querySelector(".result__title");
      expect(title?.textContent).toBe("Game over");
    } finally {
      resultScreen.dispose();
      container.remove();
    }
  });
});
