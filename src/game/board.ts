import type { BoardConfig, MemoryCard } from "./types";

/**
 * Replaces the board contents with face-down cards in the supplied order.
 *
 * @param container - Element that hosts the card grid.
 * @param config - Board configuration that sets the number of columns.
 * @param cards - Cards in display order.
 * @param cardBack - Image source shared by all card backs.
 */
export function renderBoard(
  container: HTMLElement,
  config: BoardConfig,
  cards: MemoryCard[],
  cardBack: string,
): void {
  container.replaceChildren();
  container.classList.add("game-board");

  container.style.setProperty("--columns", String(config.columns));

  for (const memoryCard of cards) {
    const card = createCardElement(memoryCard, cardBack);
    container.appendChild(card);
  }
}

/**
 * Assembles both faces of a memory card inside its button.
 *
 * @param memoryCard - Card providing the identifiers and front image.
 * @param cardBack - Image source for the back of the card.
 * @returns A card button ready to append to the board.
 */
function createCardElement(
  memoryCard: MemoryCard,
  cardBack: string,
): HTMLButtonElement {
  const button = createButton(memoryCard);

  const inner = document.createElement("span");
  inner.classList.add("game-board__inner");

  const back = createImg(cardBack, "back");
  const front = createImg(memoryCard.image, "front");

  inner.append(back, front);
  button.appendChild(inner);

  return button;
}

/**
 * Creates a button with the card identifiers and an initial face-down label.
 *
 * @param memoryCard - Card whose ID and pair ID are stored on the button.
 * @returns A button labeled with the one-based card number.
 */
function createButton(memoryCard: MemoryCard): HTMLButtonElement {
  const card = document.createElement("button");
  card.type = "button";
  card.classList.add("game-board__card");

  card.dataset.index = String(memoryCard.id);
  card.dataset.pairId = String(memoryCard.pairId);

  card.setAttribute("aria-label", `Card ${memoryCard.id + 1}, face down`);

  return card;
}

/**
 * Creates a decorative image for one face of a card.
 *
 * @param src - Image source for this face.
 * @param label - Side of the card, used to select its CSS class.
 * @returns A non-draggable image with empty alternative text.
 */
function createImg(src: string, label: "back" | "front"): HTMLImageElement {
  const drawnPicture = document.createElement("img");
  drawnPicture.classList.add("game-board__face", "game-board__face--" + label);
  drawnPicture.src = src;
  drawnPicture.alt = "";
  drawnPicture.draggable = false;

  return drawnPicture;
}
