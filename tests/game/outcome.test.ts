import { describe, expect, it } from "vitest";
import { getGameOutcome } from "../../src/game/outcome";
import type { Scores } from "../../src/game/types";
import type { GameOutcome } from "../../src/game/outcome";

type OutcomeTestCase = [
  scores: Scores,
  expected: GameOutcome,
];

describe("getGameOutcome", () => {
  it.each<OutcomeTestCase>([
    [{ blue: 5, orange: 3 }, "blue"],
    [{ blue: 3, orange: 5 }, "orange"],
    [{ blue: 4, orange: 4 }, "draw"],
    [{ blue: 8, orange: 0 }, "blue"],
    [{ blue: 0, orange: 8 }, "orange"],
    [{ blue: 9, orange: 9 }, "draw"],
  ])(
    "with scores %j returns %s",
    (scores, expected) => {
      const result = getGameOutcome(scores);
      expect(result).toBe(expected);
    },
  );
});
