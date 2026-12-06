import type { PlayerId, Scores } from "./types";
import type { GameSettings } from "../ui/settings";

export type GameOutcome = PlayerId | "draw" | "solo";

export function getGameOutcome(
  scores: Scores,
  players: GameSettings["players"],
): GameOutcome {
  if (players === 1) return "solo";
  if (scores.blue === scores.orange) return "draw";
  return scores.blue > scores.orange ? "blue" : "orange";
}
