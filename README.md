<div align="center">

# 🃏 Memory

**A classic matching game. Four visual worlds. One or two players.**

A responsive browser game built with vanilla TypeScript and SCSS.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Sass](https://img.shields.io/badge/SCSS-CC6699?style=flat-square&logo=sass&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)

*Developer Akademie · Module 14 — TypeScript Basics*

</div>

## Choose your world

Each theme has its own card artwork, visual styling and themed result screen.

<table>
  <tr>
    <td align="center" width="50%"><img src="src/assets/images/previews/code_vibes.svg" alt="Code Vibes theme preview" width="300"><br><strong>Code Vibes</strong></td>
    <td align="center" width="50%"><img src="src/assets/images/previews/games.svg" alt="Gaming theme preview" width="300"><br><strong>Gaming</strong></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="src/assets/images/previews/da_projects.svg" alt="DA Projects theme preview" width="300"><br><strong>DA Projects</strong></td>
    <td align="center" width="50%"><img src="src/assets/images/previews/foods.svg" alt="Foods theme preview" width="300"><br><strong>Foods</strong></td>
  </tr>
</table>

## Features

- **Four themes** with live previews in the settings screen.
- **Solo and local two-player modes** with live scores and turn tracking.
- **Three board sizes** with shuffled card pairs.
- **Responsive layout** that preserves the selected grid dimensions on smaller screens.
- **Animated cards** and input locking while a mismatched pair is being resolved.
- **Two-stage result screen** displaying the final score, followed by a winner, draw or solo completion message.
- **Quit confirmation** and game lifecycle cleanup, including cancellation of pending timers.
- **Keyboard-operable controls**, card state labels and focus management on result screens.

| Board | Grid (rows × columns) | Cards | Pairs |
| :--- | :---: | ---: | ---: |
| Small | 4 × 4 | 16 | 8 |
| Medium | 4 × 6 | 24 | 12 |
| Large | 6 × 6 | 36 | 18 |

## How to play

1. Select a theme, the number of players and a board size.
2. Reveal two cards to find a matching pair.
3. A match earns one point and lets the current player continue. A mismatch turns both cards face down and passes the turn in two-player mode.
4. Find all pairs to complete the game. In two-player mode, the higher score wins; equal scores result in a draw.

> **Design decision — first player:** Blue always starts. The game deliberately uses a fixed starting colour rather than introducing an additional player-order setting.

## Technology & architecture

| Technology | Purpose |
| :--- | :--- |
| TypeScript | Typed game state, settings and application logic |
| HTML & DOM API | Semantic markup and dynamic rendering without a frontend framework |
| SCSS | Modular styling, responsive layouts and theme-specific presentation |
| SVG & Fontsource | Theme artwork, icons and locally bundled fonts |
| Vite | Development server and production build |
| Vitest & jsdom | Automated logic and DOM-based tests |

The application separates game rules, rendering and visual presentation. The game state tracks cards, scores, the active player and turn progress. Callbacks communicate changes to the UI, while theme configuration and SCSS handle presentation.

### Source structure

Selected files and directories:

```text
src/
├── main.ts                 # Application flow and view transitions
├── game/
│   ├── types.ts            # Game state, cards and board configuration
│   ├── deck.ts             # Pair creation and Fisher–Yates shuffle
│   ├── board.ts            # DOM rendering of cards
│   ├── game.ts             # Turn logic, scoring and lifecycle
│   └── outcome.ts          # Winner, draw and solo result calculation
├── ui/
│   ├── settings.ts         # Game configuration and preview
│   ├── game-header.ts      # Scores and active player
│   └── result-screen.ts    # Two-stage result presentation
├── data/
│   └── theme-config.ts     # Theme-specific card assets
├── styles/                 # Modular SCSS
└── assets/                 # SVG artwork and icons
tests/                     # Automated tests
```

## Getting started

Use a Node.js version compatible with the project's Vite release and npm.

```bash
git clone https://github.com/quirinthedude/memory.git
cd memory
npm ci
npm run dev
```

Open the local URL displayed by Vite in your browser.

### Development commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Check TypeScript types without emitting files |
| `npm test` | Run the automated test suite |
| `npm run build` | Type-check and generate the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

The contents of `dist/` can be deployed to a static web server. No backend or database is required.

## Testing & code quality

The project uses Vitest and jsdom to verify behaviour independently of manual browser testing. Existing tests cover deck generation, board rendering, matching, scoring, player transitions and game cleanup. Fake timers allow time-dependent game behaviour to be checked without real waiting times.

Type checking, modular code and JSDoc comments support maintainability. Automated test coverage is being expanded as part of the learning process.

## About this project

Memory is my first TypeScript project, developed as part of my software development training at the Developer Akademie. Beyond implementing the game itself, the focus is on learning type-safe application development, separation of concerns, responsive design, refactoring and automated testing.

---

<div align="center">

Developed by **[Quirin Pflaum](https://github.com/quirinthedude)**

</div>
