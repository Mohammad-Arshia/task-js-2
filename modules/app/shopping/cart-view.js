import { cart } from "../../services/storage.js";

const cartItemsContainer = document.getElementById("cartList");
const cartCount = document.getElementById("cartBadge");
const cartTitleCount = document.getElementById("cartItemsContainer");
const cartEmpty = document.getElementById("cartEmpty");
const subtotal = document.getElementById("subtotal");
const clearCartButton = document.getElementById("clearBtn");

function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartEmpty.style.display = "block";
    clearCartButton.style.display = "none";
  } else {
    cartEmpty.style.display = "none";
    clearCartButton.style.display = "block";
  }

  cart.forEach((product, index) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    const productName = document.createElement("span");
    productName.textContent = product.name;

    const productQuantity = document.createElement("span");
    productQuantity.textContent = `* ${product.num}`;

    const productPrice = document.createElement("span");
    productPrice.textContent = "$" + product.price * product.num;

    const removeButton = document.createElement("button");
    removeButton.className = "remove-btn";
    removeButton.dataset.cartIndex = index;
    removeButton.type = "button";
    removeButton.textContent = "Remove";

    cartItem.append(productName, productQuantity, productPrice, removeButton);
    cartItemsContainer.appendChild(cartItem);
  });

  cartCount.textContent = cart.length;
  cartTitleCount.textContent = `(${cart.length})`;

  let total = 0;

  cart.forEach((product) => {
    total += product.price * product.num;
  });

  subtotal.textContent = "$" + total;
}

export { renderCart };