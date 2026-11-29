
import { products } from "./products.js";
import { cart } from "./storage.js";
const prolist = document.getElementById("products");
const productCount = document.getElementById("productCount");

const cartItemsContainer = document.getElementById("cartList");
const cartCount = document.getElementById("cartBadge");
const cartTitleCount = document.getElementById("cartItemsContainer");
export const clearCartButton = document.getElementById("clearBtn");
const cartEmpty = document.getElementById("cartEmpty");
const subtotal = document.getElementById("subtotal");

function displayPro() {
  prolist.innerHTML = "";

  const proElements = products.map((pro) => {
    const proCard = document.createElement("section");
    proCard.className = "product";
    proCard.dataset.proID = pro.id;

    const proImage = document.createElement("div");
    proImage.className = "product-image";

    const img = document.createElement("img");
    img.src = pro.image[0];
    img.alt = pro.name;

    proImage.appendChild(img);

    if (pro.tag) {
      const proTag = document.createElement("span");
      proTag.className = "tag";
      proTag.textContent = pro.tag;
      proImage.appendChild(proTag);
    }

    const proInfo = document.createElement("div");
    proInfo.className = "product-info";

    const proCategory = document.createElement("p");
    proCategory.className = "category";
    proCategory.textContent = pro.category;

    const proName = document.createElement("h3");
    proName.className = "product-name";
    proName.textContent = pro.name;

    const proDescription = document.createElement("p");
    proDescription.className = "description";
    proDescription.textContent = pro.description;

    const proBtn = document.createElement("div");
    proBtn.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = "$" + pro.price;

    const addButton = document.createElement("button");
    addButton.className = "add-btn";
    addButton.dataset.productId = pro.id;
    addButton.type = "button";
    addButton.textContent = "+ Add to Cart";

    proBtn.append(price, addButton);
    proInfo.append(proCategory, proName, proDescription, proBtn);
    proCard.append(proImage, proInfo);

    return proCard;
  });

  prolist.append(...proElements);

  productCount.textContent = `${products.length} products`;
}

function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartEmpty.style.display = "block";
  } else {
    cartEmpty.style.display = "none";
  }
  if (cart.length === 0) {
    clearCartButton.style.display = "none";
  } else {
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

  const productCards = prolist.querySelectorAll(".product");
  

  productCards.forEach((productCard) => {
    const productId = Number(productCard.dataset.proID);

    const currentItem = cart.find((item) => item.id === productId);

    const addButton = productCard.querySelector(".add-btn");
    let badge = productCard.querySelector(".cart-badge-small");

    if (currentItem) {
        
      if (!badge) {
        badge = document.createElement("div");
        badge.className = "cart-badge-small";

        const quantity = document.createElement("span");
        quantity.className = "quantity";

        const increaseButton = document.createElement("button");
        increaseButton.className = "in-btn";
        increaseButton.type = "button";
        increaseButton.textContent = "+";

        const decreaseButton = document.createElement("button");
        decreaseButton.className = "de-btn";
        decreaseButton.type = "button";
        decreaseButton.textContent = "-";

        badge.append(increaseButton, quantity, decreaseButton);

        productCard.appendChild(badge);
        addButton.style.display = "none";
      }

      const quantity = badge.querySelector(".quantity");
      quantity.textContent = currentItem.num;
    } else if (badge) {
      badge.remove();
      addButton.style.display = "block";
    }
  });
}


export { displayPro, renderCart };
