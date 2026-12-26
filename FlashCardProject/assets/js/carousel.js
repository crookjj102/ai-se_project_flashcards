import { stringToHex, hexToString, removeColorClasses  } from "./colors.js";

function renderCarouselView(deck) {
  let currentIndex = 0;
  let showingQuestion = true;

  const carouselEl = document.querySelector(".carousel");
  const titleEl = carouselEl.querySelector(".carousel__title");
  const flipBtn = carouselEl.querySelector(".carousel__btn_type_flip");
  const leftBtn = carouselEl.querySelector(".carousel__btn_type_left");
  const rightBtn = carouselEl.querySelector(".carousel__btn_type_right");


  const carouselDeckEl = carouselEl.querySelector(".carousel__card");
  const cardTextEl = carouselDeckEl.querySelector(".carousel__card-text");

 

  function disableButton(buttonEl) {
    buttonEl.classList.add("carousel__btn_disabled");
    buttonEl.disabled = true;
  }
  function enableButton(buttonEl) {
    buttonEl.classList.remove("carousel__btn_disabled");
    buttonEl.removeAttribute("disabled");
  }

  function updateArrows() {
    if (currentIndex === 0) {
      disableButton(leftBtn);
    } else {
      enableButton(leftBtn);
    }

    if (currentIndex === deck.cards.length - 1) {
      disableButton(rightBtn);
    } else {
      enableButton(rightBtn);
    }
  }
  
  function getCarouselTitleString(deck, index) {
  return `${deck.name} ${index + 1}/${deck.cards.length}`;
}


  function updateDisplay() {
    titleEl.textContent = getCarouselTitleString(deck, currentIndex);
    if(showingQuestion){
        cardTextEl.textContent = deck.cards[currentIndex].question;
        removeColorClasses(carouselDeckEl);
        carouselDeckEl.classList.add("card__carousel_color_"+hexToString(deck.color));
    }else{
      cardTextEl.textContent = deck.cards[currentIndex].answer;
      removeColorClasses(carouselDeckEl);
      carouselDeckEl.classList.add("card__carousel_color_white");
    }
    

    

    updateArrows();
  }

  flipBtn.addEventListener("click", () =>{
    if(showingQuestion){
      showingQuestion = false;
    }else{
      showingQuestion = true;
    }
    
    updateDisplay();
  })

  rightBtn.addEventListener("click", () => {
    if (currentIndex < deck.cards.length - 1) {
      currentIndex++;
      showingQuestion = true;
      updateDisplay();
    }
  });

  leftBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      showingQuestion = true;
      updateDisplay();
    }
  });

  updateDisplay();
}


export {renderCarouselView};