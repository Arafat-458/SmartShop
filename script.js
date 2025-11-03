// Navbar active link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('text-blue-600', 'border-b-2', 'border-blue-600'));
    link.classList.add('text-blue-600', 'border-b-2', 'border-blue-600');
  });
});

// Banner slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

function showSlide(index) {
  slides.forEach(slide => slide.classList.add('hidden'));
  slides[index].classList.remove('hidden');
}
function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}
function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);
setInterval(nextSlide, 4000);
showSlide(currentSlide);

// Product section
const productList = document.getElementById('product-list');
fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(products => {
    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'bg-white p-4 shadow rounded';
      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="h-40 mx-auto object-contain mb-2" />
        <h3 class="text-sm font-semibold">${product.title}</h3>
        <p class="text-gray-600">$${product.price}</p>
        <p class="text-yellow-500">Rating: ${product.rating.rate} ⭐</p>
        <button onclick="addToCart(${product.id}, '${product.title}', ${product.price})" class="mt-2 bg-blue-600 text-white px-3 py-1 rounded">Add to Cart</button>
      `;
      productList.appendChild(card);
    });
  });

// Cart system
let cart = [];
function addToCart(id, title, price) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, title, price, qty: 1 });
  }
  updateCart();
}
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}
function updateCart() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * item.qty;
    const div = document.createElement('div');
    div.className = 'flex justify-between items-center';
    div.innerHTML = `
      <span>${item.title} x${item.qty} - $${(item.price * item.qty).toFixed(2)}</span>
      <button onclick="removeFromCart(${item.id})" class="text-red-500">Remove</button>
    `;
    cartItems.appendChild(div);
  });
  document.getElementById('subtotal').textContent = subtotal.toFixed(2);
  calculateTotal(subtotal);
}
function calculateTotal(subtotal) {
  const delivery = 5;
  const shipping = 10;
  const coupon = document.getElementById('coupon').value.trim();
  let discount = 0;
  if (coupon === 'SMART10') {
    discount = subtotal * 0.1;
  }
  document.getElementById('discount').textContent = discount.toFixed(2);
  const total = subtotal + delivery + shipping - discount;
  document.getElementById('total').textContent = total.toFixed(2);
}
function applyCoupon() {
  updateCart();
}

  // Back to top functionality
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Dynamic year
  document.getElementById('year').textContent = new Date().getFullYear();

  