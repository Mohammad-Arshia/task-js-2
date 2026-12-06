import { products } from "../../data/products.js";
import { cart } from "../../services/storage.js";

const prolist = document.getElementById("products");
const productCount = document.getElementById("productCount");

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

function renderProductQuantities() {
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
      }

      addButton.style.display = "none";
      badge.querySelector(".quantity").textContent = currentItem.num;
    } else {
      if (badge) badge.remove();
      addButton.style.display = "block";
    }
  });
}

export { displayPro, renderProductQuantities };