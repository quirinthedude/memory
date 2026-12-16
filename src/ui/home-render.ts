import controllerIcon from "../assets/icons/stadia_controller.svg?url";
import controllerIconSmall from "../assets/icons/stadia_controller_sm.svg?url";
import arrowIcon from "../assets/icons/Arrow 1.svg?url";

export function renderHome(): string {
  return `
          <section id="home" class="home">
        <img
          class="home__decoration"
          src="${controllerIcon}"
          alt=""
        />
        <div class="home__content" aria-labelledby="home-title">
          <p class="home__subtitle">It's play time.</p>
          <h1 id="home-title">Ready to play?</h1>

          <button class="home__play" id="start-game" type="button">
            <img
              class="home__play-icon"
              src="${controllerIconSmall}"
              alt=""
            />
            <span>Play</span>
            <img
              class="home__play-arrow"
              src="${arrowIcon}"
              alt=""
            />
          </button>
        </div>
      </section>

    `;
}
