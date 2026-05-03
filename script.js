const products = [
  {
    id: "waffle",
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5,
    image: {
      thumbnail: "./assets/images/image-waffle-thumbnail.jpg",
      mobile: "./assets/images/image-waffle-mobile.jpg",
      tablet: "./assets/images/image-waffle-tablet.jpg",
      desktop: "./assets/images/image-waffle-desktop.jpg"
    }
  },
  {
    id: "creme-brulee",
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7,
    image: {
      thumbnail: "./assets/images/image-creme-brulee-thumbnail.jpg",
      mobile: "./assets/images/image-creme-brulee-mobile.jpg",
      tablet: "./assets/images/image-creme-brulee-tablet.jpg",
      desktop: "./assets/images/image-creme-brulee-desktop.jpg"
    }
  },
  {
    id: "macaron",
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8,
    image: {
      thumbnail: "./assets/images/image-macaron-thumbnail.jpg",
      mobile: "./assets/images/image-macaron-mobile.jpg",
      tablet: "./assets/images/image-macaron-tablet.jpg",
      desktop: "./assets/images/image-macaron-desktop.jpg"
    }
  },
  {
    id: "tiramisu",
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5,
    image: {
      thumbnail: "./assets/images/image-tiramisu-thumbnail.jpg",
      mobile: "./assets/images/image-tiramisu-mobile.jpg",
      tablet: "./assets/images/image-tiramisu-tablet.jpg",
      desktop: "./assets/images/image-tiramisu-desktop.jpg"
    }
  },
  {
    id: "baklava",
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4,
    image: {
      thumbnail: "./assets/images/image-baklava-thumbnail.jpg",
      mobile: "./assets/images/image-baklava-mobile.jpg",
      tablet: "./assets/images/image-baklava-tablet.jpg",
      desktop: "./assets/images/image-baklava-desktop.jpg"
    }
  },
  {
    id: "meringue",
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5,
    image: {
      thumbnail: "./assets/images/image-meringue-thumbnail.jpg",
      mobile: "./assets/images/image-meringue-mobile.jpg",
      tablet: "./assets/images/image-meringue-tablet.jpg",
      desktop: "./assets/images/image-meringue-desktop.jpg"
    }
  },
  {
    id: "cake",
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5,
    image: {
      thumbnail: "./assets/images/image-cake-thumbnail.jpg",
      mobile: "./assets/images/image-cake-mobile.jpg",
      tablet: "./assets/images/image-cake-tablet.jpg",
      desktop: "./assets/images/image-cake-desktop.jpg"
    }
  },
  {
    id: "brownie",
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5,
    image: {
      thumbnail: "./assets/images/image-brownie-thumbnail.jpg",
      mobile: "./assets/images/image-brownie-mobile.jpg",
      tablet: "./assets/images/image-brownie-tablet.jpg",
      desktop: "./assets/images/image-brownie-desktop.jpg"
    }
  },
  {
    id: "panna-cotta",
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5,
    image: {
      thumbnail: "./assets/images/image-panna-cotta-thumbnail.jpg",
      mobile: "./assets/images/image-panna-cotta-mobile.jpg",
      tablet: "./assets/images/image-panna-cotta-tablet.jpg",
      desktop: "./assets/images/image-panna-cotta-desktop.jpg"
    }
  }
];

const state = {
  cart: new Map(),
  lastFocusedElement: null
};

const elements = {
  products: document.querySelector("#products"),
  cartCount: document.querySelector("#cart-count"),
  cartEmpty: document.querySelector("#cart-empty"),
  cartContent: document.querySelector("#cart-content"),
  cartItems: document.querySelector("#cart-items"),
  cartTotalPrice: document.querySelector("#cart-total-price"),
  confirmOrderButton: document.querySelector("#confirm-order-button"),
  orderModal: document.querySelector("#order-modal"),
  orderSummaryItems: document.querySelector("#order-summary-items"),
  orderSummaryTotal: document.querySelector("#order-summary-total"),
  startNewOrderButton: document.querySelector("#start-new-order-button")
};

const productCardElements = new Map();

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function getCartQuantity() {
  return Array.from(state.cart.values()).reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return Array.from(state.cart.values()).reduce(
    (total, item) => total + item.quantity * item.product.price,
    0
  );
}

function setItemQuantity(productId, quantity) {
  const product = products.find((entry) => entry.id === productId);

  if (!product) {
    return;
  }

  if (quantity <= 0) {
    state.cart.delete(productId);
  } else {
    state.cart.set(productId, { product, quantity });
  }

  render();
}

function createProductCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";
  article.dataset.productId = product.id;

  article.innerHTML = `
    <div class="product-card__media">
      <picture>
        <source media="(min-width: 1024px)" srcset="${product.image.desktop}">
        <source media="(min-width: 640px)" srcset="${product.image.tablet}">
        <img
          class="product-card__image"
          src="${product.image.mobile}"
          alt="${product.name}"
          width="500"
          height="480"
        >
      </picture>

      <div class="product-card__controls">
        <button class="add-button" type="button" data-action="add" data-product-id="${product.id}">
          <img src="./assets/images/icon-add-to-cart.svg" alt="">
          Add to Cart
        </button>

        <div class="quantity-control" role="group" aria-label="${product.name} quantity controls" hidden>
          <button
            class="quantity-control__button"
            type="button"
            data-action="decrease"
            data-product-id="${product.id}"
            aria-label="Decrease quantity of ${product.name}"
          >
            <img src="./assets/images/icon-decrement-quantity.svg" alt="">
          </button>
          <span class="quantity-control__value" aria-live="polite">0</span>
          <button
            class="quantity-control__button"
            type="button"
            data-action="increase"
            data-product-id="${product.id}"
            aria-label="Increase quantity of ${product.name}"
          >
            <img src="./assets/images/icon-increment-quantity.svg" alt="">
          </button>
        </div>
      </div>
    </div>

    <div class="product-card__meta">
      <span class="product-card__category">${product.category}</span>
      <strong class="product-card__name">${product.name}</strong>
      <span class="product-card__price">${formatPrice(product.price)}</span>
    </div>
  `;

  productCardElements.set(product.id, article);
  return article;
}

function renderProducts() {
  const fragment = document.createDocumentFragment();

  products.forEach((product) => {
    fragment.append(createProductCard(product));
  });

  elements.products.append(fragment);
}

function updateProductCard(product) {
  const cardElement = productCardElements.get(product.id);

  if (!cardElement) {
    return;
  }

  const quantity = state.cart.get(product.id)?.quantity ?? 0;
  const addButtonElement = cardElement.querySelector(".add-button");
  const quantityControlElement = cardElement.querySelector(".quantity-control");
  const quantityValueElement = cardElement.querySelector(".quantity-control__value");

  cardElement.classList.toggle("is-selected", quantity > 0);
  addButtonElement.hidden = quantity > 0;
  quantityControlElement.hidden = quantity === 0;
  quantityValueElement.textContent = String(quantity);
}

function syncProductCards() {
  products.forEach((product) => {
    updateProductCard(product);
  });
}

function renderCart() {
  const cartEntries = Array.from(state.cart.values());
  const quantity = getCartQuantity();
  const total = getCartTotal();

  elements.cartCount.textContent = String(quantity);
  elements.cartEmpty.hidden = quantity > 0;
  elements.cartContent.hidden = quantity === 0;
  elements.cartTotalPrice.textContent = formatPrice(total);

  if (quantity === 0) {
    elements.cartItems.innerHTML = "";
    return;
  }

  elements.cartItems.innerHTML = cartEntries
    .map(({ product, quantity: itemQuantity }) => {
      const itemTotal = product.price * itemQuantity;

      return `
        <li class="cart-item">
          <div>
            <div class="cart-item__name">${product.name}</div>
            <div class="cart-item__details">
              <span class="cart-item__quantity">${itemQuantity}x</span>
              <span>@ ${formatPrice(product.price)}</span>
              <span>${formatPrice(itemTotal)}</span>
            </div>
          </div>
          <button
            class="remove-button"
            type="button"
            data-action="remove"
            data-product-id="${product.id}"
            aria-label="Remove ${product.name} from cart"
          >
            <img src="./assets/images/icon-remove-item.svg" alt="">
          </button>
        </li>
      `;
    })
    .join("");
}

function renderOrderSummary() {
  const cartEntries = Array.from(state.cart.values());

  elements.orderSummaryItems.innerHTML = cartEntries
    .map(({ product, quantity }) => {
      const itemTotal = quantity * product.price;

      return `
        <li class="order-summary-item">
          <img src="${product.image.thumbnail}" alt="">
          <div>
            <div class="order-summary-item__name">${product.name}</div>
            <div class="order-summary-item__meta">
              <span class="order-summary-item__quantity">${quantity}x</span>
              <span>@ ${formatPrice(product.price)}</span>
            </div>
          </div>
          <strong class="order-summary-item__total">${formatPrice(itemTotal)}</strong>
        </li>
      `;
    })
    .join("");

  elements.orderSummaryTotal.textContent = formatPrice(getCartTotal());
}

function render() {
  syncProductCards();
  renderCart();
  renderOrderSummary();
}

function openModal() {
  if (state.cart.size === 0) {
    return;
  }

  state.lastFocusedElement = document.activeElement;
  elements.orderModal.hidden = false;
  document.body.classList.add("modal-open");
  elements.startNewOrderButton.focus();
}

function closeModal() {
  elements.orderModal.hidden = true;
  document.body.classList.remove("modal-open");
  state.lastFocusedElement?.focus?.();
}

elements.products.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");

  if (!target) {
    return;
  }

  const { action, productId } = target.dataset;
  const currentQuantity = state.cart.get(productId)?.quantity ?? 0;

  if (action === "add" || action === "increase") {
    setItemQuantity(productId, currentQuantity + 1);
  }

  if (action === "decrease") {
    setItemQuantity(productId, currentQuantity - 1);
  }
});

elements.cartItems.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action='remove']");

  if (!target) {
    return;
  }

  setItemQuantity(target.dataset.productId, 0);
});

elements.confirmOrderButton.addEventListener("click", openModal);

elements.startNewOrderButton.addEventListener("click", () => {
  state.cart.clear();
  closeModal();
  render();
});

elements.orderModal.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-close-modal")) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.orderModal.hidden) {
    closeModal();
  }
});

renderProducts();
render();
