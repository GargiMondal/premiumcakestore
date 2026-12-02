/**
 * CAKE ECOMMERCE - Master Orchestrator (@cake-js)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Badge Counters
  if (window.CartManager) CartManager.updateBadges();
  if (window.WishlistManager) WishlistManager.updateBadges();

  // Global Header Live Search Listener
  const globalSearchInputs = document.querySelectorAll('.global-search-input');
  globalSearchInputs.forEach(input => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const query = input.value.trim();
        if (query) {
          window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
        }
      }
    });
  });

  // Delegated Event Handlers for Wishlist & Add to Cart
  document.body.addEventListener('click', (e) => {
    // Add to Cart
    const addBtn = e.target.closest('[data-action="add-to-cart"]');
    if (addBtn) {
      e.preventDefault();
      const productId = addBtn.getAttribute('data-id');
      if (window.CartManager) CartManager.addItem(productId, '1 kg', false, '', 1);
    }

    // Wishlist Toggle
    const wishBtn = e.target.closest('[data-action="wishlist"]');
    if (wishBtn) {
      e.preventDefault();
      const productId = wishBtn.getAttribute('data-id');
      if (window.WishlistManager) {
        const isAdded = WishlistManager.toggle(productId);
        const icon = wishBtn.querySelector('i');
        if (icon) {
          icon.className = isAdded ? 'bi bi-heart-fill text-danger' : 'bi bi-heart';
        }
      }
    }
  });

  // Page Specific Inits
  if (window.ShopEngine && document.getElementById('shopProductGrid')) {
    ShopEngine.init();
  }

  if (window.ProductDetailEngine && document.getElementById('pdMainImage')) {
    ProductDetailEngine.init();
  }

  if (window.CheckoutEngine && document.getElementById('checkoutForm')) {
    CheckoutEngine.init();
  }

  // Cart Page Handler
  if (document.getElementById('cartTableBody')) {
    renderCartPage();
    window.addEventListener('cart:updated', renderCartPage);
  }
});

function renderCartPage() {
  const tbody = document.getElementById('cartTableBody');
  if (!tbody) return;

  const cart = CartManager.getCart();
  const totals = CartManager.getTotals();

  if (cart.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center py-5">
          <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" alt="Empty Cart" class="img-fluid rounded-4 mb-3" style="max-width: 180px;">
          <h4 class="font-heading">Your Shopping Cart is Empty</h4>
          <p class="text-muted">Explore our signature patisserie collection to add celebration cakes.</p>
          <a href="shop.html" class="btn btn-primary-cake mt-2">Explore Cakes</a>
        </td>
      </tr>
    `;
  } else {
    tbody.innerHTML = cart.map(item => `
      <tr class="align-middle">
        <td>
          <div class="d-flex align-items-center">
            <img src="${item.image}" class="rounded-3 me-3 object-fit-cover" style="width: 70px; height: 70px;" alt="${item.name}">
            <div>
              <h6 class="mb-0 font-heading fs-6">${item.name}</h6>
              <small class="text-muted d-block">Size: ${item.sizeLabel} ${item.eggless ? '| 100% Eggless' : ''}</small>
              ${item.cakeMessage ? `<small class="text-primary d-block">Message: "${item.cakeMessage}"</small>` : ''}
            </div>
          </div>
        </td>
        <td class="fw-bold">₹${item.unitPrice}</td>
        <td>
          <div class="input-group input-group-sm" style="width: 110px;">
            <button class="btn btn-outline-secondary" onclick="CartManager.updateQuantity('${item.cartItemId}', ${item.quantity - 1})">-</button>
            <input type="text" class="form-control text-center bg-white" value="${item.quantity}" readonly>
            <button class="btn btn-outline-secondary" onclick="CartManager.updateQuantity('${item.cartItemId}', ${item.quantity + 1})">+</button>
          </div>
        </td>
        <td class="fw-bold text-primary">₹${item.unitPrice * item.quantity}</td>
        <td>
          <button class="btn btn-sm btn-link text-danger p-0" onclick="CartManager.removeItem('${item.cartItemId}')">
            <i class="bi bi-trash fs-5"></i>
          </button>
        </td>
      </tr>
    `).join('');
  }

  // Update Summary Card
  const subtotalEl = document.getElementById('cartSubtotal');
  if (subtotalEl) subtotalEl.textContent = `₹${totals.subtotal}`;

  const discountEl = document.getElementById('cartDiscount');
  if (discountEl) discountEl.textContent = `-₹${totals.discount}`;

  const deliveryEl = document.getElementById('cartDelivery');
  if (deliveryEl) deliveryEl.textContent = totals.deliveryFee === 0 ? 'FREE' : `₹${totals.deliveryFee}`;

  const taxEl = document.getElementById('cartTax');
  if (taxEl) taxEl.textContent = `₹${totals.tax}`;

  const grandTotalEl = document.getElementById('cartGrandTotal');
  if (grandTotalEl) grandTotalEl.textContent = `₹${totals.grandTotal}`;
}
