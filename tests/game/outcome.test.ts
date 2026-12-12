import { describe, expect, it } from "vitest";
import { getGameOutcome } from "../../src/game/outcome";
import type { Scores } from "../../src/game/types";
import type { GameOutcome } from "../../src/game/outcome";
import type { GameSettings } from "../../src/ui/settings";

type OutcomeTestCase = [
  scores: Scores,
  players: GameSettings["players"],
  expected: GameOutcome,
];

describe("getGameOutcome", () => {
  it("returns blue when blue has the higher score", () => {
    // Arrange
    const scores = { blue: 5, orange: 3 };
    const players = 2;
    // Act
    const result = getGameOutcome(scores, players);
    // Assert
    expect(result).toBe("blue"); //orange failed
  });

  it.each<OutcomeTestCase>([
    [{ blue: 5, orange: 3 }, 2, "blue"],
    [{ blue: 3, orange: 5 }, 2, "orange"],
    [{ blue: 4, orange: 4 }, 2, "draw"],
    [{ blue: 8, orange: 0 }, 1, "solo"],
  ])(
    "with scores %j and %i players returns %s",
    (scores, players, expected) => {
      const result = getGameOutcome(scores, players);
      expect(result).toBe(expected);
    },
  );
});
