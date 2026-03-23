let cart = [];
let wishlist = [];
const price = 2499;
let selectedSize = null;

/* IMAGE CHANGE */
function changeImage(img) {
  document.getElementById("mainImage").src = img.src;
}

/* SIZE SELECTION */
const sizeButtons = document.querySelectorAll(".size-btn");

sizeButtons.forEach(button => {
  button.addEventListener("click", function () {
    sizeButtons.forEach(btn => btn.classList.remove("active"));
    this.classList.add("active");
    selectedSize = this.innerText;
  });
});

/* QUANTITY */
function increaseQty() {
  let qty = document.getElementById("qty");
  qty.value = parseInt(qty.value) + 1;
}

function decreaseQty() {
  let qty = document.getElementById("qty");
  if (qty.value > 1) {
    qty.value = parseInt(qty.value) - 1;
  }
}

/* ADD TO CART */
function addToCart() {
  if (!selectedSize) {
    alert("Please select a size");
    return;
  }

  let qty = parseInt(document.getElementById("qty").value);

  cart.push({
    name: "Premium Sneakers",
    size: selectedSize,
    qty: qty,
    total: qty * price
  });

  updateCart();
  document.getElementById("cartPanel").classList.add("active");
}

/* UPDATE CART */
function updateCart() {
  let cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    cartItems.innerHTML += `
      <div class="cart-item">
        <p><strong>${item.name}</strong></p>
        <p>Size: ${item.size}</p>
        <p>Qty: ${item.qty}</p>
        <p>Total: ₹${item.total}</p>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });
}

/* REMOVE FROM CART */
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

/* CLOSE CART */
function closeCart() {
  document.getElementById("cartPanel").classList.remove("active");
}

/* WISHLIST */
function addToWishlist() {
  wishlist.push("Premium Sneakers");
  updateWishlist();
  document.getElementById("wishlistPanel").classList.add("active");
}

function updateWishlist() {
  let wishlistItems = document.getElementById("wishlistItems");
  wishlistItems.innerHTML = "";

  wishlist.forEach((item, index) => {
    wishlistItems.innerHTML += `
      <div class="cart-item">
        <p>${item}</p>
        <button onclick="removeFromWishlist(${index})">Remove</button>
      </div>
    `;
  });
}

function removeFromWishlist(index) {
  wishlist.splice(index, 1);
  updateWishlist();
}

function closeWishlist() {
  document.getElementById("wishlistPanel").classList.remove("active");
}