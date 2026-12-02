/**
 * CAKE ECOMMERCE - Checkout Engine (@cake-js & @cake-commerce)
 */

const CheckoutEngine = {
  init() {
    this.renderSummary();
    this.bindEvents();
  },

  renderSummary() {
    const totals = CartManager.getTotals();
    const cart = CartManager.getCart();

    const summaryContainer = document.getElementById('checkoutSummaryItems');
    if (summaryContainer) {
      if (cart.length === 0) {
        summaryContainer.innerHTML = '<p class="text-muted">Your cart is empty. <a href="shop.html">Return to Shop</a></p>';
      } else {
        summaryContainer.innerHTML = cart.map(item => `
          <div class="d-flex justify-content-between align-items-center mb-3">
            <div class="d-flex align-items-center">
              <img src="${item.image}" class="rounded-3 me-3 object-fit-cover" style="width: 50px; height: 50px;" alt="${item.name}">
              <div>
                <h6 class="mb-0 fs-6 font-heading">${item.name}</h6>
                <small class="text-muted">${item.sizeLabel} ${item.eggless ? '| 100% Eggless' : ''} (x${item.quantity})</small>
              </div>
            </div>
            <span class="fw-bold text-dark">₹${item.unitPrice * item.quantity}</span>
          </div>
        `).join('');
      }
    }

    const subtotalEl = document.getElementById('checkoutSubtotal');
    if (subtotalEl) subtotalEl.textContent = `₹${totals.subtotal}`;

    const discountEl = document.getElementById('checkoutDiscount');
    if (discountEl) discountEl.textContent = `-₹${totals.discount}`;

    const deliveryEl = document.getElementById('checkoutDelivery');
    if (deliveryEl) deliveryEl.textContent = totals.deliveryFee === 0 ? 'FREE' : `₹${totals.deliveryFee}`;

    const taxEl = document.getElementById('checkoutTax');
    if (taxEl) taxEl.textContent = `₹${totals.tax}`;

    const grandTotalEl = document.getElementById('checkoutGrandTotal');
    if (grandTotalEl) grandTotalEl.textContent = `₹${totals.grandTotal}`;
  },

  bindEvents() {
    // Checkout Form Submit
    const form = document.getElementById('checkoutForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const fullName = document.getElementById('custName')?.value.trim();
        const email = document.getElementById('custEmail')?.value.trim();
        const phone = document.getElementById('custPhone')?.value.trim();
        const address = document.getElementById('custAddress')?.value.trim();
        const pincode = document.getElementById('custPincode')?.value.trim();
        const city = document.getElementById('custCity')?.value.trim();

        if (!fullName || !email || !phone || !address || !pincode || !city) {
          Toast.show('Please complete all required shipping fields.', 'danger');
          return;
        }

        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'UPI';
        const deliveryDate = document.getElementById('deliveryDate')?.value || 'Tomorrow';
        const timeSlot = document.getElementById('deliveryTimeSlot')?.value || 'Evening (6 PM - 9 PM)';

        const checkoutData = {
          customer: { fullName, email, phone },
          shipping: { address, pincode, city },
          deliverySlot: { date: deliveryDate, timeSlot },
          paymentMethod
        };

        const result = OrderManager.createOrder(checkoutData);
        if (result.success) {
          this.showSuccessModal(result.order);
        } else {
          Toast.show(result.message, 'danger');
        }
      });
    }

    // Coupon Apply on Checkout
    const btnApplyCoupon = document.getElementById('checkoutApplyCouponBtn');
    const couponInput = document.getElementById('checkoutCouponInput');
    if (btnApplyCoupon && couponInput) {
      btnApplyCoupon.addEventListener('click', () => {
        const res = CouponManager.applyCoupon(couponInput.value);
        if (res.success) {
          this.renderSummary();
        } else {
          Toast.show(res.message, 'danger');
        }
      });
    }
  },

  showSuccessModal(order) {
    const modalEl = document.getElementById('orderSuccessModal');
    if (modalEl) {
      document.getElementById('orderSuccessId').textContent = `#${order.orderId}`;
      document.getElementById('orderSuccessTotal').textContent = `₹${order.pricing.grandTotal}`;
      document.getElementById('orderSuccessAddress').textContent = `${order.shipping.address}, ${order.shipping.city} (${order.shipping.pincode})`;

      const bsModal = new bootstrap.Modal(modalEl);
      bsModal.show();
    }
  }
};

if (typeof window !== 'undefined') {
  window.CheckoutEngine = CheckoutEngine;
}
