// fetch('api/products.json')
//   .then( response => response.json() )
//   .then( products => renderProducts(products) );
const productList = document.querySelector(".products__list");

const response = await fetch('api/products.json');
const products = await response.json();
renderProducts(products);

function renderProducts(products, rate = 1) {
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
                    Buy for ${(product.price * rate).toFixed(2)}
                </button>
            </div>
        </article>`;
        productListHtml.push(productHtml);
    }
    productList.innerHTML = productListHtml.join("");
}

const currencySelector = document.querySelector('.products__currency');

currencySelector.addEventListener('change', changeCurrency);

let currencies;
async function changeCurrency() {
    if (!currencies) {
        const response = await fetch('https://open.exchangerate-api.com/v6/latest/USD');
        currencies = await response.json();
    }
    const rate = currencies.rates[currencySelector.value];
    renderProducts(products, rate);
}