import {decks, getDeckByID} from "./decks.js";
import { stringToHex, hexToString, removeColorClasses } from "./colors.js" ;
import { renderCarouselView } from "./carousel.js";

const deckTemplateEl = document.querySelector("#deck-template");
const deckContainerEl = document.querySelector(".decks__list");

const homeSection = document.querySelector("#home");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");

function renderHomeView() {
  homeSection.style.display = "block";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none"
  function createDeckEl(item) {
    const cloneEl = deckTemplateEl.content.querySelector("li").cloneNode(true);
    const deckEl = cloneEl.querySelector(".deck");
    const titleEl = deckEl.querySelector(".deck__title");
      titleEl.textContent = item.name;
    removeColorClasses(deckEl);
    deckEl.classList.add("deck_color_"+hexToString(item.color));
    const cardCountEl = deckEl.querySelector(".deck__count");
      cardCountEl.textContent=item.cards.length;

    const deleteBtn = cloneEl.querySelector(".deck__delete-btn");
    deleteBtn.addEventListener("click", () => {
      cloneEl.remove();
    });
    return cloneEl;
  }
    // Creates an image element with createImageEl() and prepends
  // it to the image container.
  function renderDeckEl(item) {
    deckContainerEl.prepend(createDeckEl(item));
  }

  decks.forEach(renderDeckEl); 
}


function renderNotFoundView() {
  homeSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "flex";
}

/**
 * Main router function that handles hash changes.
 * Reads the current hash and renders the appropriate view.
 */
function router() {
  const hash = window.location.hash.slice(1) || "home";
  // console.log(hash);

  if (hash === "home" || hash === "") {
    renderHomeView();
  } 
  // else if (hash === "carousel") {
  //   homeSection.style.display = "none";
  //   carouselSection.style.display = "block";
  //   notFoundSection.style.display = "none";
  //   renderCarouselView(images);
  //} 
  else {
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);

// renderCarousel(images);