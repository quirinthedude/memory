export function renderGame(): string {
  return `
      <section id="game" class="game" hidden>
        <div id="game-header"></div>
        <div id="game-board"></div>
        <dialog
          id="quit-game-dialog"
          class="quit-dialog"
          aria-labelledby="quit-game-title"
        >
          <h2 id="quit-game-title" class="quit-dialog__title">
            Are you sure you want to quit the game?
          </h2>
          <form class="quit-dialog__actions" method="dialog">
            <button
              id="resume-game"
              class="quit-dialog__button quit-dialog__button--resume"
              type="submit"
              autofocus
            >
              Back to game
            </button>
            <button
              id="confirm-quit-game"
              class="quit-dialog__button quit-dialog__button--quit"
              type="button"
            >
              Exit game
            </button>
          </form>
        </dialog>
      </section>
    `;
}
