const slides = [
  '<div class="product-carousel__item"><img src="img/baby-yoda.svg" alt="Baby Yoda"></div>',
  '<div class="product-carousel__item"><img src="img/banana.svg" alt="Banana"></div>',
  '<div class="product-carousel__item"><img src="img/girl.svg" alt="Girl"></div>',
  '<div class="product-carousel__item"><img src="img/viking.svg" alt="Viking"></div>',
];

const carouselItemsContainer = document.querySelector(
  ".product-carousel__items",
);

let currentSlideIndex = 0;

function renderCarouselItems(slides) {
  carouselItemsContainer.innerHTML = slides[currentSlideIndex];
  if (window.matchMedia("(min-width: 600px)").matches) {
    const secondSlideIdx = (currentSlideIndex + 1) % slides.length;
    carouselItemsContainer.innerHTML += slides[secondSlideIdx];
    if (window.matchMedia("(min-width: 900px)").matches) {
      const thirdSlideIdx = (currentSlideIndex + 2) % slides.length;
      carouselItemsContainer.innerHTML += slides[thirdSlideIdx];
    }
  }
}

function showNextSlide() {
  currentSlideIndex = (currentSlideIndex + 1) % slides.length;
  renderCarouselItems(slides);
}

function showPrevSlide() {
  currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
  renderCarouselItems(slides);
}

// setInterval(showNextSlide, 3000);
renderCarouselItems(slides);

const nextButton = document.querySelector(
  ".product-carousel__button--next",
);
const prevButton = document.querySelector(
  ".product-carousel__button--prev",
);

nextButton.addEventListener("click", showNextSlide);
prevButton.addEventListener("click", showPrevSlide);

window.addEventListener("resize", () => renderCarouselItems(slides));