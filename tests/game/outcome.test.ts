import { describe, expect, it } from "vitest";
import { getGameOutcome } from "../../src/game/outcome";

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
});
