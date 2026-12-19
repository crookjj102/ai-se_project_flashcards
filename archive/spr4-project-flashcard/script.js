import { decks } from "./decks.js";

function getDeckNameAndCount(deck, currentIndex) {
  return `${deck.name} · ${currentIndex + 1}/${deck.cards.length}`;
}

// Write your code here

console.log(getDeckNameAndCount(decks[0], 1));
// Math Basics · 2/3

console.log(getDeckNameAndCount(decks[1], 2));
// Spanish Vocabulary · 3/4
