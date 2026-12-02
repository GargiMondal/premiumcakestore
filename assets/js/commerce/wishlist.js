/**
 * CAKE ECOMMERCE - Wishlist Manager (@cake-js & @cake-commerce)
 */

const WishlistManager = {
  getWishlist() {
    return StorageEngine.get(StorageEngine.KEYS.WISHLIST, []);
  },

  saveWishlist(wishlist) {
    StorageEngine.set(StorageEngine.KEYS.WISHLIST, wishlist);
    this.updateBadges();
    window.dispatchEvent(new CustomEvent('wishlist:updated', { detail: wishlist }));
  },

  toggle(productId) {
    const id = parseInt(productId);
    let wishlist = this.getWishlist();
    const index = wishlist.indexOf(id);
    let added = false;

    if (index > -1) {
      wishlist.splice(index, 1);
      if (window.Toast) Toast.show('Removed from Wishlist', 'info');
    } else {
      wishlist.push(id);
      added = true;
      if (window.Toast) Toast.show('Added to Wishlist!', 'success');
    }

    this.saveWishlist(wishlist);
    return added;
  },

  isInWishlist(productId) {
    const wishlist = this.getWishlist();
    return wishlist.includes(parseInt(productId));
  },

  moveToCart(productId) {
    if (window.CartManager && CartManager.addItem(productId, '1 kg', false, '', 1)) {
      this.toggle(productId);
    }
  },

  updateBadges() {
    const wishlist = this.getWishlist();
    const count = wishlist.length;
    document.querySelectorAll('.wishlist-badge-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline-block' : 'none';
    });
  }
};

if (typeof window !== 'undefined') {
  window.WishlistManager = WishlistManager;
}
