
import {
  addToBag,
  increaseItem,
  decreaseItem,
  removeFromCart,
  clearCart
} from "./cart.js";

import {
  displayPro,
  renderCart,
  clearCartButton
} from "./rendering.js";

const prolist = document.getElementById("products");
const cartItemsContainer = document.getElementById("cartList");

prolist.addEventListener("click", (event) => {
  const addButton = event.target.closest(".add-btn");

  if (!addButton) return;

  const productId = Number(addButton.dataset.productId);

  addToBag(productId);

  renderCart();
});

prolist.addEventListener("click", (event) => {
  const increaseButton = event.target.closest(".in-btn");
  const decreaseButton = event.target.closest(".de-btn");

  if (!increaseButton && !decreaseButton) return;

  const productCard = event.target.closest(".product");

  if (!productCard) return;

  const productId = Number(productCard.dataset.proID);

  if (increaseButton) {
    increaseItem(productId);
  }

  if (decreaseButton) {
    decreaseItem(productId);
  }

  renderCart();
});

cartItemsContainer.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-btn");

  if (!removeButton) return;

  const cartIndex = Number(removeButton.dataset.cartIndex);

  removeFromCart(cartIndex);

  renderCart();
});

clearCartButton.addEventListener("click", () => {
  clearCart();

  renderCart();
});
displayPro();
renderCart();
