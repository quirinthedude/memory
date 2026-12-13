import type { PlayerId, Scores } from "./types";
import type { GameSettings } from "../ui/settings";

/** The winning player's ID, a two-player draw, or a solo result. */
export type GameOutcome = PlayerId | "draw" | "solo";

/**
 * Determines the result of a completed memory game.
 *
 * @param scores - Final scores for the blue and orange players.
 * @param players - Number of players in the game.
 * @returns `"solo"` for one player. For two players, returns `"draw"` if the
 * scores are equal or the ID of the player with the higher score.
 */
export function getGameOutcome(
  scores: Scores,
  players: GameSettings["players"],
): GameOutcome {
  if (players === 1) return "solo";
  if (scores.blue === scores.orange) return "draw";
  return scores.blue > scores.orange ? "blue" : "orange";
}
