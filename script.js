const input = document.querySelector("#searchInput");

const API_URL = "https://fakestoreapi.com/products";
let allProducts = [];

async function fetchProducts() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    allProducts = data;
    displayProducts(allProducts);
    console.log("Fetched products:", allProducts); // ✅ Now prints the data
  } catch (error) {
    console.log(error);
  }
}
const inputHandler = (event) => {
  console.log(event.target.value);
  const query = event.target.value.toLowerCase();

  const filterProduct = allProducts.filter((product) =>
    product.title.toLowerCase().includes(query)
  );
  console.log(filterProduct);
  displayProducts(filterProduct);
};

function displayProducts(products) {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  if (products.length === 0) {
    productList.innerHTML = "<p>No products found.</p>";
    return;
  }
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
          <img src="${product.image}" alt="${product.title}">
          <h3>${product.title.substring(0, 40)}...</h3>
          <p>${product.description.substring(0, 80)}...</p>
          <div class="price">$${product.price}</div>
        `;

    productList.appendChild(card);
  });
}

fetchProducts();

function debounc(fun, delay) {
  let timerID;
  return function (...args) {
    clearTimeout(timerID);
    timerID = setTimeout(() => {
      fun(...args);
    }, delay);
  };
}
const debouncInputHandler = debounc(inputHandler, 500);
input.addEventListener("keyup", debouncInputHandler);
