// Load cart from localStorage on page load
window.addEventListener("DOMContentLoaded", () => {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  loadCart();

  // Attach event listeners to Add to Cart buttons
  document.querySelectorAll(".menu-card button").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".menu-card");
      const itemName = card.querySelector("strong").textContent;
      const priceText = card.querySelector("p").textContent;
      const itemPriceMatch = priceText.match(/\$[\d.]+/);
      const itemPrice = itemPriceMatch ? itemPriceMatch[0] : "";

      addToCart({ name: itemName, price: itemPrice });
    });
  });

  document.getElementById("payment-method").addEventListener("change", function () {
    const method = this.value;
    const cashInfo = document.getElementById("cash-info");
    const cardForm = document.getElementById("card-form");

    if (method === "cash") {
      cashInfo.style.display = "block";
      cardForm.style.display = "none";
      updateTotalPrice();
    } else if (method === "card") {
      cardForm.style.display = "block";
      cashInfo.style.display = "none";
    } else {
      cardForm.style.display = "none";
      cashInfo.style.display = "none";
    }
  });

  document.getElementById("card-form").addEventListener("submit", function (e) {
    e.preventDefault();
    clearCart();
    showThankYou();
  });
});

function addToCart(item) {
  const cartItems = document.getElementById("cart-items");
  const li = document.createElement("li");
  li.innerHTML = `
    <div>
      <strong>${item.name}</strong> - ${item.price}
      <div class="cart-comment-container"></div>
    </div>
    <div>
      <button onclick="removeItem(this)">Remove</button>
      <button onclick="customizeItem(this)">Customize</button>
    </div>
  `;
  cartItems.appendChild(li);
  saveCart();
  updateTotalPrice();
}

function removeItem(button) {
  button.closest("li").remove();
  saveCart();
  updateTotalPrice();
}

function customizeItem(button) {
  const comment = prompt("Add a comment or special request:");
  if (comment) {
    const container = button.closest("li").querySelector(".cart-comment-container");
    container.innerHTML = `<div class="cart-comment">📝 ${comment}</div>`;
    saveCart();
  }
}

function updateTotalPrice() {
  const cartItems = document.querySelectorAll("#cart-items li");
  let total = 0;
  cartItems.forEach(item => {
    const priceMatch = item.textContent.match(/\$[\d.]+/);
    if (priceMatch) total += parseFloat(priceMatch[0].substring(1));
  });
  document.getElementById("total-price").textContent = `$${total.toFixed(2)}`;
  document.getElementById("cart-total").innerHTML = `<strong>Total:</strong> $${total.toFixed(2)}`;
}

function saveCart() {
  const cartItems = document.querySelectorAll("#cart-items li");
  const cartData = [];
  cartItems.forEach(item => {
    const name = item.querySelector("strong").textContent;
    const price = item.textContent.match(/\$[\d.]+/)[0];
    const commentElement = item.querySelector(".cart-comment");
    const comment = commentElement ? commentElement.textContent : "";
    cartData.push({ name, price, comment });
  });
  localStorage.setItem("smartMenuCart", JSON.stringify(cartData));
}

function loadCart() {
  const cartItems = document.getElementById("cart-items");
  const stored = localStorage.getItem("smartMenuCart");
  if (stored) {
    const cartData = JSON.parse(stored);
    cartData.forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `
        <div>
          <strong>${item.name}</strong> - ${item.price}
          <div class="cart-comment-container">${item.comment ? `<div class="cart-comment">📝 ${item.comment}</div>` : ""}</div>
        </div>
        <div>
          <button onclick="removeItem(this)">Remove</button>
          <button onclick="customizeItem(this)">Customize</button>
        </div>
      `;
      cartItems.appendChild(li);
    });
    updateTotalPrice();
  }
}

function clearCart() {
  document.getElementById("cart-items").innerHTML = "";
  updateTotalPrice();
  localStorage.removeItem("smartMenuCart");
}

function confirmCashPayment() {
  clearCart();
  showThankYou();
}

function showThankYou() {
  document.getElementById("thank-you-message").style.display = "block";
}
