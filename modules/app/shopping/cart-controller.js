import {
  removeFromCart,
  clearCart,
} from "./cart.js";

import { renderCart } from "./cart-view.js";

const cartItemsContainer = document.getElementById("cartList");
const clearCartButton = document.getElementById("clearBtn");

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

renderCart();