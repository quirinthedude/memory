import arrow1 from "../assets/icons/line1.svg?url";
import arrow2 from "../assets/icons/line2.svg?url";
import palette from "../assets/icons/palette.svg?url";
import pawn from "../assets/icons/chess_pawn.svg?url";
import style from "../assets/icons/style.svg?url";
import code_vibes from "../assets/images/previews/code_vibes.svg?url";
import start from "../assets/icons/start.svg?url";

export function renderSettings(): string {
  return `
    <section
        id="settings"
        class="settings"
        aria-labelledby="settings-title">
        
        <div class="settings__container">
          <header class="settings__header">
            <h1 id="settings-title">Settings</h1>
            <img src="${arrow1}" alt="" />
          </header>

          <div class="settings__grid">
            <!-- left side settings -->
            <form id="game-settings" class="settings__form">
              <!-- Game Themes -->
              <fieldset class="settings__group">
                <legend>
                  <img src="${palette}" alt="" /> Game
                  themes
                </legend>

                <label>
                  <input type="radio" name="theme" value="code-vibes" />
                  Code Vibes
                </label>

                <label>
                  <input type="radio" name="theme" value="gaming" />
                  Gaming
                </label>

                <label>
                  <input type="radio" name="theme" value="da-projects" />
                  DA Projects
                </label>

                <label>
                  <input type="radio" name="theme" value="foods" />
                  Foods
                </label>
              </fieldset>

              <!-- Choose starting player -->
              <fieldset class="settings__group">
                <legend>
                  <img src="${pawn}" alt="" /> Choose starting player
                </legend>

                <label>
                  <input type="radio" name="starting-player" value="blue" />
                  Blue
                </label>

                <label>
                  <input type="radio" name="starting-player" value="orange" />
                  Orange
                </label>
              </fieldset>

              <!-- Board Size -->
              <fieldset class="settings__group">
                <legend>
                  <img src="${style}" alt="" /> Board size
                </legend>

                <label>
                  <input type="radio" name="board-size" value="small" />
                  Small
                </label>

                <label>
                  <input type="radio" name="board-size" value="medium" />
                  Medium
                </label>

                <label>
                  <input type="radio" name="board-size" value="large" />
                  Large
                </label>
              </fieldset>
            </form>

            <!-- right side -->
            <div class="settings__right">
              <div
                id="theme-preview"
                class="settings__preview"
                data-theme="code-vibes"
                aria-label="Theme preview"
              >
                <img src="${code_vibes}" alt="" />
              </div>

              <div class="settings__actions">
                <span id="theme-summary">Game theme</span>
                <img id="theme" src="${arrow2}" alt="" />
                <span id="player-summary">Starting player</span>
                <img id="player" src="${arrow2}" alt="" />
                <span id="board-summary">Board size</span>

                <button
                  id="start-memory-game"
                  type="submit"
                  form="game-settings"
                  class="settings__start"
                  disabled
                >
                  <img src="${start}" alt="" />
                  Start
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
}
