/**
 * CAKE ECOMMERCE - Coupons Manager (@cake-js & @cake-commerce)
 */

const CouponManager = {
  COUPONS: {
    'SWEET10': { code: 'SWEET10', type: 'percent', amount: 10, minSpend: 0, description: '10% Off Your Celebration Order' },
    'PARTY20': { code: 'PARTY20', type: 'percent', amount: 20, minSpend: 2000, description: '20% Off Orders Above ₹2,000' },
    'EGGLESSFREE': { code: 'EGGLESSFREE', type: 'flat', amount: 100, minSpend: 1000, description: '₹100 Off Eggless Customizations' }
  },

  getAppliedCoupon() {
    return StorageEngine.get(StorageEngine.KEYS.COUPON, null);
  },

  applyCoupon(code) {
    const cleanCode = code.trim().toUpperCase();
    const coupon = this.COUPONS[cleanCode];

    if (!coupon) {
      return { success: false, message: 'Invalid promo code. Try SWEET10 or PARTY20.' };
    }

    const cartTotals = window.CartManager ? CartManager.getTotals() : { subtotal: 0 };
    if (cartTotals.subtotal < coupon.minSpend) {
      return { success: false, message: `Coupon ${cleanCode} requires a minimum order value of ₹${coupon.minSpend}.` };
    }

    StorageEngine.set(StorageEngine.KEYS.COUPON, coupon);
    if (window.Toast) Toast.show(`Coupon ${cleanCode} applied!`, 'success');
    window.dispatchEvent(new CustomEvent('cart:updated'));
    return { success: true, message: `Coupon ${cleanCode} applied successfully!`, coupon };
  },

  removeCoupon() {
    StorageEngine.remove(StorageEngine.KEYS.COUPON);
    if (window.Toast) Toast.show('Coupon removed', 'info');
    window.dispatchEvent(new CustomEvent('cart:updated'));
  }
};

if (typeof window !== 'undefined') {
  window.CouponManager = CouponManager;
}
