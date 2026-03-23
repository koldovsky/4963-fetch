const stickers = [
  {
    id: 1,
    name: "Baby Yoda",
    price: 2.99,
    image: "img/baby-yoda.svg",
    description:
      "The Child, popularly known as Baby Yoda, is a character from the Star Wars universe. He is a member of the same mysterious species as the iconic Jedi Master Yoda. Baby Yoda first appeared in the Disney+ series 'The Mandalorian' and quickly became a beloved figure due to his adorable appearance and endearing behavior.",
  },
  {
    id: 2,
    name: "Banana",
    price: 1.99,
    image: "img/banana.svg",
    description:
      "A bright yellow banana sticker inspired by the iconic internet meme culture. The banana has become a universal symbol of humor, simplicity, and joy across social media platforms worldwide. Whether you're a fan of playful aesthetics or just love fruit-themed decor, this sticker is a fun and lighthearted addition to any surface.",
  },
  {
    id: 3,
    name: "Girl",
    price: 2.49,
    image: "img/girl.svg",
    description:
      "A cheerful and vibrant girl sticker featuring a colorful, expressive character full of personality. She represents confidence, creativity, and individuality — values that resonate with people of all ages. This sticker is a popular choice for decorating laptops, water bottles, notebooks, and phone cases with a touch of positivity and style.",
  },
  {
    id: 4,
    name: "Viking",
    price: 3.49,
    image: "img/viking.svg",
    description:
      "A fierce and bold Viking warrior sticker inspired by the rich tradition of Norse mythology and Scandinavian heritage. Vikings were legendary seafarers, explorers, and warriors who shaped much of early medieval history. This sticker captures the spirit of adventure and strength, making it a perfect choice for those who are drawn to history, mythology, and epic tales of exploration.",
  },
];

const productList = document.querySelector(".products__list");

function renderProducts(products) {
    const productListHtml = [];
    for (const product of products) {
        const productHtml = `<article class="products__item">
            <img class="products__image" src="${product.image}" alt="${product.name}">
            <h3 class="products__name">${product.name}</h3>
            <p class="products__description">${product.description}</p>
            <div class="products__actions">
                <button class="products__button products__button--info button button-card">
                    Info
                </button>
                <button class="products__button products__button--buy button button-card">
                    Buy for ${product.price}
                </button>
            </div>
        </article>`;
        productListHtml.push(productHtml);
    }
    productList.innerHTML = productListHtml.join("");
}

renderProducts(stickers);