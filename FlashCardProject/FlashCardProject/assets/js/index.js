import {decks, getDeckByID} from "./decks.js";
import { stringToHex, hexToString, removeColorClasses } from "./colors.js" ;
import { renderCarouselView } from "./carousel.js";

const deckTemplateEl = document.querySelector("#deck-template");
const deckContainerEl = document.querySelector(".decks__list");

const homeSection = document.querySelector("#home");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");
 const mainContent = document.querySelector(".page__main-content");

function createDeckEl(item) {
  const cloneEl = deckTemplateEl.content.querySelector("li").cloneNode(true);
  const deckEl = cloneEl.querySelector(".deck");
  const titleEl = deckEl.querySelector(".deck__title");
    titleEl.textContent = item.name;
  removeColorClasses(deckEl);
  deckEl.classList.add("deck_color_"+hexToString(item.color));
  const cardCountEl = deckEl.querySelector(".deck__count");
    cardCountEl.textContent=item.cards.length;
  const deckHash = deckEl.querySelector(".deck__link");
    deckHash.href = `#carousel/${item.id}`;


  const deleteBtn = cloneEl.querySelector(".deck__delete-btn");
  deleteBtn.addEventListener("click", () => {
    cloneEl.remove();
  });
  return cloneEl;
}
  function renderDeckEl(item) {
  deckContainerEl.prepend(createDeckEl(item));
}

function renderHomeView() {
  homeSection.style.display = "block";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";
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
    mainContent.classList.remove("page__main-content_location_carousel");
    renderHomeView();
  } 
  else if (hash.startsWith("carousel/")) {
    var deckID = hash.split("/")[1];
    // console.log(deckID);
    mainContent.classList.add("page__main-content_location_carousel");
    homeSection.style.display = "none";
    carouselSection.style.display = "flex";
    notFoundSection.style.display = "none";
    if(getDeckByID(deckID)===null||getDeckByID(deckID)===undefined){
      mainContent.classList.remove("page__main-content_location_carousel");
      renderNotFoundView();
    }else{
      renderCarouselView(getDeckByID(deckID));
    }

  } 
  else {
    mainContent.classList.remove("page__main-content_location_carousel");
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);

// renderCarousel(images);