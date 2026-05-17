// Load cart from URL param first, fallback to localStorage
function getCartData() {
  const params = new URLSearchParams(window.location.search);
  const fromURL = params.get('cart');
  if (fromURL) {
    const cart = JSON.parse(decodeURIComponent(fromURL));
    localStorage.setItem('baithak_cart', JSON.stringify(cart)); // keep in sync
    return cart;
  }
  return JSON.parse(localStorage.getItem('baithak_cart') || '{}');
}

const cart = getCartData();

window.onload = function () {
  const ids = Object.keys(cart);
  const summaryList = document.getElementById('summaryList');
  const summaryTotal = document.getElementById('summaryTotal');
  const orderItemsInput = document.getElementById('orderItemsInput');
  const totalAmountInput = document.getElementById('totalAmountInput');

  if (ids.length === 0) {
    summaryList.innerHTML = '<p style="color:var(--muted);font-size:0.9rem;">No items. Go back to menu.</p>';
    summaryTotal.textContent = '₹0';
    return;
  }

  let total = 0;
  let itemsText = '';

  summaryList.innerHTML = ids.map(k => {
    const c = cart[k];
    const sub = c.price * c.qty;
    total += sub;
    itemsText += `${c.name} x${c.qty} (₹${sub}), `;
    return `<div class="summary-item">
      <span>${c.emoji} ${c.name} × ${c.qty}</span>
      <span>₹${sub}</span>
    </div>`;
  }).join('');

  summaryTotal.textContent = `₹${total}`;
  orderItemsInput.value = itemsText.slice(0, -2);
  totalAmountInput.value = total;
};

// Clear cart after form submits
document.getElementById('orderForm').addEventListener('submit', function () {
  localStorage.removeItem('baithak_cart');
});