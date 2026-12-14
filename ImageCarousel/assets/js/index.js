import { images } from "./images.js";
import { renderCarousel } from "./carousel.js";

const imageTemplateEl = document.querySelector("#image-template");
const imageContainerEl = document.querySelector(".gallery__list");

// Clones the template, customizes the element, adds event
// listeners, and returns the result.
function createImageEl(item) {
  const cloneEl = imageTemplateEl.content.querySelector("li").cloneNode(true);
  const imageEl = cloneEl.querySelector(".gallery__image");
  imageEl.src = item.src;
  imageEl.alt = item.alt;

  const likeBtn = cloneEl.querySelector(".gallery__btn_type_like");
  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("gallery__btn_type_like-filled");
  });

  const deleteBtn = cloneEl.querySelector(".gallery__btn_type_delete");
  deleteBtn.addEventListener("click", () => {
    cloneEl.remove();
  });
  return cloneEl;
}

// Creates an image element with createImageEl() and prepends
// it to the image container.
function renderImageEl(item) {
  imageContainerEl.prepend(createImageEl(item));
}

images.forEach(renderImageEl);

renderCarousel(images);
