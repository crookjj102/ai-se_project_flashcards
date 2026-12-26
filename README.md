# TripleTen

This repo is my workspace for the **TripleTen AI SWE** course (JavaScript, HTML & CSS, and GitHub). It contains the course's project work plus a catch-all archive of other lessons and practice projects.

## Contents

### FlashCardProject

The site may be viewed at: https://crookjj102.github.io//ai-se_project_flashcards/FlashCardProject/index.html#home

My solution to **Project 1: Flash Cards** (Sprints 1 & 2). A flashcard app built with plain HTML, CSS, and ES modules. The actual project lives in `FlashCardProject/FlashCardProject/` (the outer folder is the project root as provided by the course; the inner folder is the app itself).

**Features:**

- Renders a gallery of flashcard decks from a JS data module (`assets/js/decks.js`)
- Each deck card shows the deck name, card count, and is color-coded via a hex-to-color-name mapping (`assets/js/colors.js`)
- Delete button on each deck
- Hash routing (`#home` and `#carousel/<deck-id>`) with a 404 view for unknown routes
- A dynamic carousel view that shows one deck's cards, with left/right navigation, card flipping (question/answer), and deck-specific coloring

**Structure:**

```
FlashCardProject/
└── FlashCardProject/
    ├── index.html
    ├── favicon.ico
    └── assets/
        ├── css/style.css
        ├── images/        # svg icons (delete, flip, left, right)
        ├── js/
        │   ├── index.js   # deck rendering + hash router
        │   ├── carousel.js# carousel view rendering
        │   ├── decks.js   # deck data + getDeckByID()
        │   └── colors.js  # hex to color name helpers
        └── vendor/
            └── normalize.css
```

**Running the app:** open `FlashCardProject/FlashCardProject/index.html` in a browser (or serve the folder with Live Server). No build step or dependencies required.

### archive

A catch-all folder for the other course lessons and practice projects, mostly left as-is:

| Folder | Description |
| --- | --- |
| `ImageCarousel` | Image gallery carousel (the code base for the flashcard carousel) |
| `Sprint3Project` | Sprint 3 project — member profiles |
| `HashRouting` | Hash routing lesson project |
| `file-paths` | Relative vs. absolute file paths lesson |
| `local-project` | Local project scaffolding (Prettier/Live Server setup) |
| `local-github-copilot-tasks` | GitHub Copilot lesson exercises (lessons 01–09) |
| `spr4-project-flashcard` | Sprint 4 flashcard project |
| `spr4-project-rmColorClasses` | Sprint 4 project — removing color classes |
| `basic-dom.pdf` | Notes/PDF for the basic DOM lesson |

## Tech & tooling

- Vanilla JavaScript (ES modules), CSS, and HTML — no frameworks or build tools
- Formatted with [Prettier](https://prettier.io/)
- Developed in VS Code with Live Server
