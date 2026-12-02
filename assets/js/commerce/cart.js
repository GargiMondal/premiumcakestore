/**
 * CAKE ECOMMERCE - Cart Manager (@cake-js & @cake-commerce)
 */

const CartManager = {
  getCart() {
    return StorageEngine.get(StorageEngine.KEYS.CART, []);
  },

  saveCart(cart) {
    StorageEngine.set(StorageEngine.KEYS.CART, cart);
    this.updateBadges();
    window.dispatchEvent(new CustomEvent('cart:updated', { detail: cart }));
  },

  addItem(productId, sizeLabel = '1 kg', eggless = false, cakeMessage = '', quantity = 1) {
    const products = window.PRODUCTS || [];
    const product = products.find(p => p.id === parseInt(productId));
    if (!product) return false;

    const sizeObj = product.sizes.find(s => s.label === sizeLabel) || product.sizes[0];
    const unitPrice = Math.round(product.price * sizeObj.priceMultiplier) + (eggless ? (product.egglessSurcharge || 100) : 0);

    const cart = this.getCart();
    const cartItemId = `${productId}_${sizeLabel}_${eggless ? 'eggless' : 'egg'}_${encodeURIComponent(cakeMessage)}`;

    const existingIndex = cart.findIndex(item => item.cartItemId === cartItemId);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += parseInt(quantity);
    } else {
      cart.push({
        cartItemId,
        productId: product.id,
        name: product.name,
        image: product.image,
        sizeLabel: sizeObj.label,
        eggless,
        cakeMessage,
        unitPrice,
        quantity: parseInt(quantity)
      });
    }

    this.saveCart(cart);
    if (window.Toast) {
      Toast.show(`"${product.name}" added to cart!`, 'success');
    }
    return true;
  },

  updateQuantity(cartItemId, newQty) {
    const cart = this.getCart();
    const index = cart.findIndex(item => item.cartItemId === cartItemId);
    if (index > -1) {
      if (parseInt(newQty) <= 0) {
        cart.splice(index, 1);
      } else {
        cart[index].quantity = parseInt(newQty);
      }
      this.saveCart(cart);
    }
  },

  removeItem(cartItemId) {
    const cart = this.getCart();
    const updated = cart.filter(item => item.cartItemId !== cartItemId);
    this.saveCart(updated);
    if (window.Toast) {
      Toast.show('Item removed from cart', 'info');
    }
  },

  clearCart() {
    this.saveCart([]);
  },

  getTotals() {
    const cart = this.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    
    // Coupon Discount
    const coupon = window.CouponManager ? window.CouponManager.getAppliedCoupon() : null;
    let discount = 0;
    if (coupon && subtotal > 0) {
      if (coupon.type === 'percent') {
        discount = Math.round(subtotal * (coupon.amount / 100));
      } else if (coupon.type === 'flat') {
        discount = coupon.amount;
      }
    }

    const deliveryFee = (subtotal >= 1999 || subtotal === 0) ? 0 : 150;
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = Math.round(taxableAmount * 0.05); // 5% GST
    const grandTotal = Math.max(0, taxableAmount + deliveryFee + tax);

    return {
      subtotal,
      discount,
      deliveryFee,
      tax,
      grandTotal,
      itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      coupon
    };
  },

  updateBadges() {
    const cart = this.getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-badge-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline-block' : 'none';
    });
  }
};

if (typeof window !== 'undefined') {
  window.CartManager = CartManager;
}
