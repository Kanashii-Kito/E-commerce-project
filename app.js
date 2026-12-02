const shop_catlog = [
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "TIE Fighter",
    price: 60000,
    category: "Starfighter",
    image: "images/tiefighter.png",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "TIE Bomber",
    price: 75000,
    category: "Starfighter",
    image: "images/tiebomber.jpg",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "TIE Interceptor",
    price: 65000,
    category: "Starfighter",
    image: "images/tieinter.jpg",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "TIE Advanced x1",
    price: 120000,
    category: "Starfighter",
    image: "images/tieadv.jpg",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "TIE Defender",
    price: 300000,
    category: "Starfighter",
    image: "images/il_fullxfull.1199696595_c9xf.avif",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "TIE Striker",
    price: 55000,
    category: "Starfighter",
    image: "images/TIE_striker_schematic.webp",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "TIE Reaper",
    price: 110000,
    category: "Starfighter",
    image: "images/TIE_Reaper.webp",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "Lambda-class T-4a Shuttle",
    price: 240000,
    category: "Shuttle & Landing Craft",
    image: "images/LCS.webp",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "Sentinel-class Landing Craft",
    price: 260000,
    category: "Shuttle & Landing Craft",
    image: "images/ISC.jpeg",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "Delta-class T-3c Shuttle",
    price: 210000,
    category: "Shuttle & Landing Craft",
    image: "images/idk15.jpg",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "Mu-class Shuttle",
    price: 180000,
    category: "Shuttle & Landing Craft",
    image: "images/idk24.webp",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "Immobilizer 418 Interdictor-class Heavy Cruiser",
    price: 52000000,
    category: "Capital Ship",
    image: "images/im2.webp",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "Vindicator-class Heavy Cruiser",
    price: 48000000,
    category: "Capital Ship",
    image: "images/vin1.webp",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "Enforcer-class Light Cruiser",
    price: 23000000,
    category: "Capital Ship",
    image: "images/enforcer10.jpg",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "Guardian-class Corvette",
    price: 9500000,
    category: "Capital Ship",
    image: "images/idk126.jpg",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "Twin Ion Engine Sublight Propulsion System",
    price: 8500,
    category: "Component & Tech",
    image: "images/idk1.png",
  },
  {
    Manufacturer: "Sienar Fleet Systems",
    name: "XX-23 S-thread Tracker",
    price: 15000,
    category: "Component & Tech",
    image: "images/xx1.webp",
  },
  {
    Manufacturer: "Roberts Space Industries",
    name: "Galaxy",
    price: 15000,
    category: "Capital Ship",
    image: "images/RSI_Galaxy.jpg",
  },
  {
    Manufacturer: "Anvil Aerospace",
    name: "Odin",
    price: 52000000,
    category: "Capital Ship",
    image: "images/odin.jpg",
  },
  {
    Manufacturer: "Roberts Space Industries",
    name: "Polaris",
    price: 52000000,
    category: "Capital Ship",
    image: "images/_reo_.webp",
  },
];

const stockByCategory = {
  Starfighter: 10,
  "Shuttle & Landing Craft": 6,
  "Capital Ship": 3,
  "Component & Tech": 15,
};

const stockOverrides = {
  "TIE Defender": 2,
  Odin: 1,
  Polaris: 1,
};

shop_catlog.forEach((item) => {
  if (item.stock === undefined) {
    item.stock = stockOverrides[item.name] ?? stockByCategory[item.category];
  }
});

let shopping_cart = [];
let currentItems = shop_catlog;

const dis_codes = ["imbroke", "discount", "meow"];
const discountPercentage = 0.25;
let appliedCode = false;

function add_cat(productName) {
  const product = shop_catlog.find((item) => item.name === productName);

  if (!product) {
    return "Product not found | ID:10T Error";
  }

  if (product.stock <= 0) {
    return "Out of Stock. Sorry";
  }

  const inCart = shopping_cart.find((item) => item.name === productName);

  if (inCart) {
    inCart.quantity++;
  } else {
    shopping_cart.push({ ...product, quantity: 1 });
  }
  product.stock--;
  return shopping_cart;
}

function removeFromCart(productName) {
  const index = shopping_cart.findIndex((item) => item.name === productName);

  if (index === -1) {
    return "Product not found | ID:10T Error1";
  }

  const product = shop_catlog.find((item) => item.name === productName);
  product.stock++;

  shopping_cart[index].quantity--;
  if (shopping_cart[index].quantity === 0) {
    shopping_cart.splice(index, 1);
  }

  return shopping_cart;
}

function clearCart() {
  shopping_cart.forEach((cartItem) => {
    const product = shop_catlog.find((item) => item.name === cartItem.name);
    product.stock += cartItem.quantity;
  });
  shopping_cart = [];
  appliedCode = false;
  couponMessage.textContent = "";
  cat(currentItems);
  renderCart();
}

function getSubtotal() {
  return shopping_cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
}

function getDiscountAmount() {
  if (appliedCode) {
    return getSubtotal() * discountPercentage;
  }
  return 0;
}

function calculateTotal() {
  return getSubtotal() - getDiscountAmount();
}

const cart = document.querySelector(".tempdivcart");
const cartItems = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-total");
const couponInput = document.querySelector("#coupon");
const couponMessage = document.querySelector(".coupon-message");
const couponForm = document.querySelector(".coupon-form");
const applyBtn = document.querySelector(".apply-code");
const clearBtn = document.querySelector(".clear-cart");
const container = document.querySelector(".container");

const showCart = document.querySelector(".cart-btn");

showCart.addEventListener("click", () => {
  cart.classList.add("active");
  console.log(cart.classList);
  renderCart();
});

const closeCart = document.querySelector(".close-cart");

closeCart.addEventListener("click", () => {
  cart.classList.remove("active");
});

function renderCart() {
  cartItems.innerHTML = "";
  if (shopping_cart.length === 0) {
    cartItems.innerHTML = `
            <h2 style="font-size: 2rem;">
                Your cart is empty
            </h2>
        `;
  }

  // Learned smth new - format numbers nicely via .toLocaleString
  // <br> - line break apparently i guess, interesting
  let subtotal = getSubtotal();
  let discount = getDiscountAmount();
  let total = calculateTotal();

  if (appliedCode) {
    cartTotal.innerHTML =
      "Subtotal: " +
      subtotal.toLocaleString() +
      " Credits <br>" +
      "Discount (" +
      appliedCode +
      "): -" +
      discount.toLocaleString() +
      " Credits <br>" +
      "Total: " +
      total.toLocaleString() +
      " Credits";
  } else {
    cartTotal.textContent = "Total: " + total.toLocaleString() + " Credits";
  }

  shopping_cart.forEach((item) => {
    cartItems.insertAdjacentHTML(
      "beforeend",
      `
            <div class="cart-item">
                <div>
                    <h3>${item.name} X ${item.quantity}</h3>
                    <p>${(item.price * item.quantity).toLocaleString()} Credits</p>
                </div>
                <button class="remove-item" data-name="${item.name}">
                    Remove
                </button>
            </div>
            `,
    );
  });
}

function cat(items) {
  container.innerHTML = "";

  items.forEach((item) => {
    container.insertAdjacentHTML(
      "beforeend",
      `<div class="card">
        <h2 class="card-title">${item.name}</h2>
        <h2 class="card-title2 fontsizetest">${item.category}</h2>
        <img
          class="card-img centering"
          src="${item.image}"
          alt="${item.name}"
        />
        <p class="card-stock">Stock: ${item.stock}</p>
        <p class="card-price frt3 blah">Price : ${item.price} Credits</p>
        <button class="card-btn" data-name="${item.name}">Add to Cart</button>
      </div>`,
    );
  });
}

container.addEventListener("click", function (event) {
  const btn = event.target.closest(".card-btn");
  if (!btn) return;
  add_cat(btn.dataset.name);
  cat(currentItems);
  if (cart.classList.contains("active")) {
    renderCart();
  }
});

cartItems.addEventListener("click", (e) => {
  const btn = e.target.closest(".remove-item");
  if (!btn) return;
  removeFromCart(btn.dataset.name);
  renderCart();
  cat(currentItems);
});

clearBtn.addEventListener("click", () => {
  clearCart();
  renderCart();
  cat(currentItems);
});

function applyCode() {
  const code = couponInput.value.toLowerCase();
  couponInput.value = "";

  if (code === "") {
    couponMessage.textContent = "Please enter a code.";
    return;
  }

  if (appliedCode) {
    couponMessage.textContent = `A code is already applied ("${appliedCode}"). Only one code per order.`;
    return;
  }
  if (dis_codes.includes(code) === false) {
    couponMessage.textContent = `"${code}" is not a valid discount code.`;
    return;
  }
  appliedCode = code;
  couponMessage.textContent = `Code "${code}" applied: ${discountPercentage * 100}% off!`;

  renderCart();
}

applyBtn.addEventListener("click", applyCode);

couponForm.addEventListener("submit", function (event) {
  event.preventDefault();
  applyCode();
});

let filter = [];

const filter_btn = document.querySelectorAll(".filter_btn");

filter_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedCategory = btn.dataset.category;

    if (!selectedCategory) {
      cat(shop_catlog);
    } else {
      const filteredItems = shop_catlog.filter(
        (item) => item.category === selectedCategory,
      );
      cat(filteredItems);
    }
  });
});

console.log("js is running and has ran");

cat(shop_catlog);

// shop_catlog.forEach((item) => {
//   inject(item);
// });

//make 1 html card, comment it out
//select the container
//forEach on items to inject to screen
//select add cart buttons

const stupidButtons = document.querySelectorAll(".stupidbutton");

stupidButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const crash = [];
    while (true) {
      crash.push(new Array(1e7).fill("ID10T"));
      console.log(crash);
    }
  });
});

// const crash = [];
// while (true) {
//   crash.push(new Array(1e7).fill("ID10T"));
//   console.log(crash);
// }

//
//
// document.querySelector("form").addEventListener("submit", function (event) {
//   event.preventDefault();
//   let x = document.querySelector("#coupon");
//   console.log(x.value);
//   x.value = "";
// });
