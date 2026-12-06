import { products } from "../../data/products.js";

const productsContainer = document.getElementById("products");

function navigateToProduct(productId) {
  const selectedProduct = products.find(
    (product) => product.id === Number(productId)
  );

  if (!selectedProduct) return;

  localStorage.setItem(
    "selectedProduct",
    JSON.stringify(selectedProduct)
  );

  const url = new URL("pdp.html", window.location.href);

  url.searchParams.set("id", selectedProduct.id);

  window.location.href = url.href;
}

function getSelectedProduct() {
  const productId = getUrlParameter("id");

  if (!productId) return null;

  return (
    products.find(
      (product) => product.id === Number(productId)
    ) || null
  );
}

function getUrlParameter(parameter) {
  const url = new URL(window.location.href);

  return url.searchParams.get(parameter);
}

function setUrlParameter(parameter, value) {
  const url = new URL(window.location.href);

  url.searchParams.set(parameter, value);

  history.replaceState(history.state, "", url);
}

function removeUrlParameter(parameter) {
  const url = new URL(window.location.href);

  url.searchParams.delete(parameter);

  history.replaceState(history.state, "", url);
}

function updateTabUrl(tabName) {
  setUrlParameter("tab", tabName);
}

function getSelectedTab() {
  return getUrlParameter("tab") || "overview";
}

function handleProductNavigation(event) {
  const productCard = event.target.closest(".product");

  if (!productCard) return;

  if (event.target.closest("button")) return;

  navigateToProduct(productCard.dataset.proID);
}

function initializeProductNavigation() {
  if (!productsContainer) return;

  productsContainer.addEventListener(
    "click",
    handleProductNavigation
  );
}

export {
  navigateToProduct,
  getSelectedProduct,
  getUrlParameter,
  setUrlParameter,
  removeUrlParameter,
  updateTabUrl,
  getSelectedTab,
  initializeProductNavigation,
};