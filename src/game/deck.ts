import type { MemoryCard } from "./types";

/**
 * Builds a deck of pair IDs and shuffles it using the Fisher–Yates algorithm.
 *
 * @param pairCount - Number of distinct pairs in the deck.
 * @returns A shuffled array containing each zero-based pair ID twice.
 */
export function createShuffleDeck(pairCount: number): number[] {
  const cards: number[] = [];

  // Create pairs
  for (let id = 0; id < pairCount; id++) {
    cards.push(id, id);
  }

  // Fisher-Yates shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    const temp = cards[i];
    cards[i] = cards[j];
    cards[j] = temp;
  }

  return cards;
}

/**
 * Initializes a memory card for each deck entry, using its position as the card ID.
 *
 * @param deck - Pair IDs in display order.
 * @param cardFaces - Front image sources indexed by pair ID.
 * @returns Face-down, unmatched cards in the same order as the deck.
 */
export function mapDeckToCards(
  deck: number[],
  cardFaces: readonly string[],
): MemoryCard[] {
  return deck.map(
    (pairId, index): MemoryCard => ({
      id: index,
      pairId,
      image: cardFaces[pairId],
      isFlipped: false,
      isMatched: false,
    }),
  );
}
