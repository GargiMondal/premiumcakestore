/**
 * CAKE ECOMMERCE - Orders Manager (@cake-js & @cake-commerce)
 */

const OrderManager = {
  getOrders() {
    return StorageEngine.get(StorageEngine.KEYS.ORDERS, []);
  },

  createOrder(checkoutData) {
    const cart = CartManager.getCart();
    const totals = CartManager.getTotals();

    if (cart.length === 0) {
      return { success: false, message: 'Your cart is empty.' };
    }

    const orderId = 'CK-' + Math.floor(10000 + Math.random() * 90000);
    const orderReceipt = {
      orderId,
      orderDate: new Date().toISOString(),
      customer: checkoutData.customer,
      shipping: checkoutData.shipping,
      deliverySlot: checkoutData.deliverySlot,
      paymentMethod: checkoutData.paymentMethod,
      items: cart,
      pricing: totals
    };

    const orders = this.getOrders();
    orders.unshift(orderReceipt);
    StorageEngine.set(StorageEngine.KEYS.ORDERS, orders);

    // Reset Cart & Coupon
    CartManager.clearCart();
    CouponManager.removeCoupon();

    return { success: true, orderId, order: orderReceipt };
  }
};

if (typeof window !== 'undefined') {
  window.OrderManager = OrderManager;
}
