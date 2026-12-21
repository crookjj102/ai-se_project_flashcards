import {decks, getDeckByID} from "./decks.js";
import { stringToHex, hexToString, removeColorClasses } from "./colors.js" 

const deckTemplateEl = document.querySelector("#deck-template");
const deckContainerEl = document.querySelector(".decks__list");

function createDeckEl(item) {
  const cloneEl = deckTemplateEl.content.querySelector("li").cloneNode(true);
  const deckEl = cloneEl.querySelector(".deck");
  const titleEl = deckEl.querySelector(".deck__title");
    titleEl.textContent = item.name;
//   imageEl.src = item.src;
//   imageEl.alt = item.alt;

//   const likeBtn = cloneEl.querySelector(".gallery__btn_type_like");
//   likeBtn.addEventListener("click", () => {
//     likeBtn.classList.toggle("gallery__btn_type_like-filled");
//   });

//   const deleteBtn = cloneEl.querySelector(".gallery__btn_type_delete");
//   deleteBtn.addEventListener("click", () => {
//     cloneEl.remove();
//   });
  return cloneEl;
}

// Creates an image element with createImageEl() and prepends
// it to the image container.
function renderDeckEl(item) {
  deckContainerEl.prepend(createDeckEl(item));
}


decks.forEach(renderDeckEl);

// renderCarousel(images);