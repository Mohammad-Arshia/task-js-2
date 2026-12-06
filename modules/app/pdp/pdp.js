
import {
  addToBag,
  increaseItem,
  decreaseItem,
} from "../shopping/cart.js";

import { cart } from "../../services/storage.js";

import {
  getSelectedProduct,
  getSelectedTab,
  updateTabUrl,
} from "./url.js";

const selectedProduct = getSelectedProduct();

const productImages = document.getElementById("productImages");
const mainImage = document.getElementById("mainImage");
const productCategory = document.getElementById("productCategory");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productDescription = document.getElementById("productDescription");
const productActions = document.getElementById("productActions");
const tabContent = document.getElementById("tabContent");
const tabs = document.querySelectorAll(".tab");
const cartBadge = document.getElementById("cartBadge");

const tabNames = ["overview", "reviews", "specifications"];

let selectedTabIndex = tabNames.indexOf(getSelectedTab());

if (selectedTabIndex === -1) {
  selectedTabIndex = 0;
}

function renderCartBadge() {
  cartBadge.textContent = cart.length;
}

function renderProductInfo() {
  productCategory.textContent = selectedProduct.category;
  productName.textContent = selectedProduct.name;
  productPrice.textContent = "$" + selectedProduct.price;
  productDescription.textContent = selectedProduct.description;
}

function renderProductImages() {
  mainImage.src = "../" + selectedProduct.image[0];

  productImages.innerHTML = "";

  selectedProduct.image.forEach((image, index) => {
    const img = document.createElement("img");

    img.src = "../" + image;
    img.alt = selectedProduct.name;

    if (index === 0) {
      img.classList.add("active");
    }

    productImages.appendChild(img);
  });
}

productImages.addEventListener("click", (event) => {
  const clickedImage = event.target;

  if (clickedImage.tagName !== "IMG") return;

  mainImage.src = clickedImage.src;

  const images = productImages.querySelectorAll("img");

  images.forEach((img) => {
    img.classList.remove("active");
  });

  clickedImage.classList.add("active");
});

function renderTab(tabName) {
  tabContent.innerHTML = "";

  if (tabName === "overview") {
    tabContent.textContent = selectedProduct.description;
  }

  if (tabName === "reviews") {
    tabContent.textContent =
      "No reviews available for this product yet.";
  }

  if (tabName === "specifications") {
    const specifications = [
      `Name: ${selectedProduct.name}`,
      `Category: ${selectedProduct.category}`,
      `Price: $${selectedProduct.price}`,
    ];

    specifications.forEach((specification) => {
      const paragraph = document.createElement("p");

      paragraph.textContent = specification;

      tabContent.appendChild(paragraph);
    });
  }
}

function initializeTabs() {
  tabs.forEach((tab, index) => {
    if (index === selectedTabIndex) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }

    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        item.classList.remove("active");
      });

      tab.classList.add("active");

      const tabName = tabNames[index];

      updateTabUrl(tabName);

      renderTab(tabName);
    });
  });

  renderTab(tabNames[selectedTabIndex]);
}

function renderAddButton() {
  const addButton = document.createElement("button");

  addButton.type = "button";
  addButton.textContent = "Add to Cart";

  addButton.addEventListener("click", () => {
    addToBag(selectedProduct.id);

    renderProductActions();
    renderCartBadge();
  });

  productActions.appendChild(addButton);
}

function renderQuantityContainer(num) {
  const quantityContainer = document.createElement("div");

  const decreaseButton = document.createElement("button");
  decreaseButton.type = "button";
  decreaseButton.textContent = "-";

  const quantity = document.createElement("span");
  quantity.textContent = num;

  const increaseButton = document.createElement("button");
  increaseButton.type = "button";
  increaseButton.textContent = "+";

  increaseButton.addEventListener("click", () => {
    increaseItem(selectedProduct.id);

    renderProductActions();
    renderCartBadge();
  });

  decreaseButton.addEventListener("click", () => {
    decreaseItem(selectedProduct.id);

    renderProductActions();
    renderCartBadge();
  });

  quantityContainer.append(
    decreaseButton,
    quantity,
    increaseButton
  );

  productActions.appendChild(quantityContainer);
}

function renderProductActions() {
  productActions.innerHTML = "";

  const cartItem = cart.find(
    (item) => item.id === selectedProduct.id
  );

  if (cartItem) {
    renderQuantityContainer(cartItem.num);
  } else {
    renderAddButton();
  }
}

if (!selectedProduct) {
  productName.textContent = "Product not found";
  productActions.innerHTML = "";
  tabContent.textContent = "Product not found";
} else {
  renderProductInfo();
  renderProductImages();
  initializeTabs();
  renderProductActions();
  renderCartBadge();
}
