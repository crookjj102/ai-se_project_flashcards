function removeColorClasses(element) {
  element.classList.remove(
    "carousel__card_color_brown",
    "carousel__card_color_green",
    "deck_color_pink");
}

// Don't change below here

// Test cases

// Case 1
//   All classes of the format should be removed, not just the ones that
//   currently are in use
const carouselCard = document.createElement("div");
carouselCard.classList.add(
  "carousel__card",
  "carousel__card_color_brown",
  "carousel__card_color_green",
);

// Case 2
//   It should work with all HTML elements
const deckEl = document.createElement("li");
deckEl.classList.add("deck", "deck_color_pink");

// Run the function
removeColorClasses(carouselCard);
removeColorClasses(deckEl);

// Test output
console.log(carouselCard.classList.contains("carousel__card"));
// true
console.log(carouselCard.classList.contains("carousel__card_color_brown"));
// false
console.log(carouselCard.classList.contains("carousel__card_color_green"));
// false

console.log(deckEl.classList.contains("deck"));
// true
console.log(deckEl.classList.contains("deck_color_pink"));
// false
