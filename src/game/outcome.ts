import type { PlayerId, Scores } from "./types";

export type GameOutcome = PlayerId | "draw";

/** Returns the higher-scoring player or a draw for equal scores. */
export function getGameOutcome(scores: Scores): GameOutcome {
  if (scores.blue === scores.orange) return "draw";
  return scores.blue > scores.orange ? "blue" : "orange";
}
