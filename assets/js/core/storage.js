/**
 * CAKE ECOMMERCE - LocalStorage Wrapper (@cake-js)
 */

const StorageEngine = {
  KEYS: {
    CART: 'cake_cart',
    WISHLIST: 'cake_wishlist',
    RECENTLY_VIEWED: 'cake_recently_viewed',
    COUPON: 'cake_coupon',
    CHECKOUT: 'cake_checkout',
    ORDERS: 'cake_orders'
  },

  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error(`[StorageEngine] Error reading ${key}:`, e);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error(`[StorageEngine] Error writing ${key}:`, e);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error(`[StorageEngine] Error removing ${key}:`, e);
    }
  }
};

if (typeof window !== 'undefined') {
  window.StorageEngine = StorageEngine;
}
