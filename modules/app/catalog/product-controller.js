import {
  addToBag,
  increaseItem,
  decreaseItem,
} from "../shopping/cart.js";

import {
  displayPro,
  renderProductQuantities,
} from "./product-view.js";

import { cart } from "../../services/storage.js";

import { initializeProductNavigation } from "../pdp/url.js";

const cartCount = document.getElementById("cartBadge");
const prolist = document.getElementById("products");

function renderCartBadge() {
  cartCount.textContent = cart.length;
}

prolist.addEventListener("click", (event) => {
  const addButton = event.target.closest(".add-btn");
  const increaseButton = event.target.closest(".in-btn");
  const decreaseButton = event.target.closest(".de-btn");

  if (!addButton && !increaseButton && !decreaseButton) return;

  const productCard = event.target.closest(".product");

  if (!productCard) return;

  const productId = Number(productCard.dataset.proID);

  if (addButton) addToBag(productId);
  if (increaseButton) increaseItem(productId);
  if (decreaseButton) decreaseItem(productId);

  renderProductQuantities();
  renderCartBadge();
});

displayPro();
renderProductQuantities();
renderCartBadge();

initializeProductNavigation();