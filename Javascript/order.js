let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartItemsDiv = document.getElementById('cartItems');
let total = 0;

if (cart.length === 0) {
  cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
  document.getElementById('orderBtn').style.display = "none";
} else {
  cart.forEach((item, index) => {
    let div = document.createElement('div');
    div.classList.add('item');
    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>Price: $${item.price}</p>
      <button onclick="removeFromCart(${index})" class="cart-btn"><i class="fas fa-trash"></i></button>
    `;
    cartItemsDiv.appendChild(div);
    total += item.price;
  });
  document.getElementById('total').innerText = "Total: $" + total;
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  location.reload();
}

// Checkout
document.getElementById('orderBtn').addEventListener('click', () => {
  alert("✅ Order placed successfully!");
  localStorage.removeItem('cart');
  location.reload();
});

const hamburger = document.querySelector('.eat');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    if (hamburger.classList.contains('fa-bars')) {
        hamburger.classList.remove('fa-bars');
        hamburger.classList.add('fa-times');
    } else {
        hamburger.classList.remove('fa-times');
        hamburger.classList.add('fa-bars');
    }
});