import { products } from "../../data/products.js";
import { cart } from "../../services/storage.js";

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToBag(productId) {
  const foundItem = cart.find((item) => item.id === productId);

  if (foundItem) {
    foundItem.num += 1;
  } else {
    const selectedProduct = products.find(
      (product) => product.id === productId,
    );

    if (!selectedProduct) return;

    cart.push({
      ...selectedProduct,
      num: 1,
    });
  }

  saveCart();
}

function increaseItem(productId) {
  const currentItem = cart.find((item) => item.id === productId);

  if (!currentItem) return;

  currentItem.num += 1;

  saveCart();
}

function decreaseItem(productId) {
  const cartIndex = cart.findIndex((item) => item.id === productId);

  if (cartIndex === -1) return;

  cart[cartIndex].num -= 1;

  if (cart[cartIndex].num === 0) {
    cart.splice(cartIndex, 1);
  }

  saveCart();
}

function removeFromCart(cartIndex) {
  cart.splice(cartIndex, 1);

  saveCart();
}

function clearCart() {
  cart.length = 0;

  saveCart();
}

export { addToBag, increaseItem, decreaseItem, removeFromCart, clearCart };
