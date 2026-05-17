// ===== MENU DATA =====
const menuItems = [
  // Starters
  { id: 1, name: "Veg Spring Rolls", emoji: "🥢", category: "starter", price: 120, desc: "Crispy rolls stuffed with veggies, served with sweet chili sauce." },
  { id: 2, name: "Paneer Tikka", emoji: "🧀", category: "starter", price: 180, desc: "Marinated cottage cheese cubes grilled to perfection." },
  { id: 3, name: "Chicken Wings", emoji: "🍗", category: "starter", price: 220, desc: "Spicy Buffalo-style wings with blue cheese dip." },
  { id: 4, name: "Garlic Bread", emoji: "🍞", category: "starter", price: 90, desc: "Toasted bread with garlic butter and herbs." },
  // Main Course
  { id: 5, name: "Margherita Pizza", emoji: "🍕", category: "main", price: 280, desc: "Classic pizza with fresh tomato sauce, mozzarella & basil." },
  { id: 6, name: "Chicken Biryani", emoji: "🍛", category: "main", price: 260, desc: "Aromatic basmati rice slow-cooked with spiced chicken." },
  { id: 7, name: "Veg Burger", emoji: "🍔", category: "main", price: 150, desc: "Crispy aloo tikki patty with lettuce, cheese and special sauce." },
  { id: 8, name: "Hakka Noodles", emoji: "🍜", category: "main", price: 170, desc: "Wok-tossed noodles with vegetables in Indo-Chinese style." },
  { id: 9, name: "Dal Makhani", emoji: "🥘", category: "main", price: 190, desc: "Creamy black lentils simmered overnight with spices." },
  { id: 10, name: "Paneer Butter Masala", emoji: "🍲", category: "main", price: 210, desc: "Soft paneer in a rich, buttery tomato gravy." },
  // Desserts
  { id: 11, name: "Gulab Jamun", emoji: "🍮", category: "dessert", price: 80, desc: "Soft milk-solid dumplings soaked in rose-flavored sugar syrup." },
  { id: 12, name: "Chocolate Brownie", emoji: "🍫", category: "dessert", price: 120, desc: "Warm fudgy brownie served with a scoop of vanilla ice cream." },
  { id: 13, name: "Mango Kulfi", emoji: "🍧", category: "dessert", price: 100, desc: "Traditional Indian ice cream with real Alphonso mango." },
  // Drinks
  { id: 14, name: "Mango Lassi", emoji: "🥭", category: "drink", price: 80, desc: "Thick chilled yogurt drink blended with ripe Alphonso mangoes." },
  { id: 15, name: "Masala Chai", emoji: "☕", category: "drink", price: 40, desc: "Spiced Indian tea with ginger, cardamom & cinnamon." },
  { id: 16, name: "Fresh Lime Soda", emoji: "🍋", category: "drink", price: 60, desc: "Fizzy lime drink, sweet or salted – your choice!" },
];

// ===== CART =====
let cart = {};

function getCart() { return cart; }

function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  const filtered = filter === 'all' ? menuItems : menuItems.filter(i => i.category === filter);
  grid.innerHTML = filtered.map(item => `
    <div class="menu-card" data-category="${item.category}">
      <div class="card-emoji">${item.emoji}</div>
      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div class="card-desc">${item.desc}</div>
        <div class="card-footer">
          <span class="card-price">₹${item.price}</span>
          <button class="add-btn" id="btn-${item.id}" onclick="addToCart(${item.id})">+ Add</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterMenu(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(cat);
  // Restore button states for items in cart
  Object.keys(cart).forEach(id => {
    const btn = document.getElementById(`btn-${id}`);
    if (btn) { btn.textContent = `✓ ${cart[id].qty}`; btn.classList.add('added'); }
  });
}

function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;
  if (cart[id]) {
    cart[id].qty++;
  } else {
    cart[id] = { ...item, qty: 1 };
  }
  updateCartUI();
  const btn = document.getElementById(`btn-${id}`);
  if (btn) { btn.textContent = `✓ ${cart[id].qty}`; btn.classList.add('added'); }
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  updateCartUI();
  // Update button
  const btn = document.getElementById(`btn-${id}`);
  if (btn) {
    if (cart[id]) { btn.textContent = `✓ ${cart[id].qty}`; btn.classList.add('added'); }
    else { btn.textContent = `+ Add`; btn.classList.remove('added'); }
  }
}

function updateCartUI() {
  const ids = Object.keys(cart);
  const count = ids.reduce((s, k) => s + cart[k].qty, 0);
  const total = ids.reduce((s, k) => s + cart[k].price * cart[k].qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = `₹${total}`;

  const itemsDiv = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (ids.length === 0) {
    itemsDiv.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
    footer.style.display = 'none';
  } else {
    itemsDiv.innerHTML = ids.map(k => {
      const c = cart[k];
      return `<div class="cart-item">
        <div>
          <div class="ci-name">${c.emoji} ${c.name}</div>
          <div class="ci-controls">
            <button class="qty-btn" onclick="changeQty(${c.id}, -1)">−</button>
            <span class="qty-num">${c.qty}</span>
            <button class="qty-btn" onclick="changeQty(${c.id}, 1)">+</button>
          </div>
        </div>
        <span class="ci-price">₹${c.price * c.qty}</span>
      </div>`;
    }).join('');
    footer.style.display = 'block';
  }
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

function goCheckout() {
  if (Object.keys(cart).length === 0) return alert("Your cart is empty!");
  const cartData = JSON.stringify(cart);
  localStorage.setItem('baithak_cart', cartData);
  const encoded = encodeURIComponent(cartData);
  window.location.href = 'checkout.html?cart=' + encoded;
}

// Init
renderMenu();
