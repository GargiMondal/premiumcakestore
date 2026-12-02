/**
 * CAKE ECOMMERCE - Product Detail Controller (@cake-js)
 */

const ProductDetailEngine = {
  currentProduct: null,
  selectedSize: '1 kg',
  isEggless: false,
  quantity: 1,

  init() {
    const productId = Utils.getUrlParam('id') || '1';
    const products = window.PRODUCTS || [];
    this.currentProduct = products.find(p => p.id === parseInt(productId)) || products[0];

    this.renderDetails();
    this.bindEvents();
  },

  renderDetails() {
    const p = this.currentProduct;
    if (!p) return;

    // Document Title
    document.title = `${p.name} | Patisserie Rose`;

    // Images
    const mainImg = document.getElementById('pdMainImage');
    if (mainImg) mainImg.src = p.image;

    const galleryThumbnails = document.getElementById('pdThumbnails');
    if (galleryThumbnails && p.galleryImages) {
      galleryThumbnails.innerHTML = p.galleryImages.map((img, idx) => `
        <div class="thumbnail-item me-2 mb-2 ${idx === 0 ? 'active' : ''}" style="width: 70px; height: 70px; cursor: pointer;">
          <img src="${img}" class="img-fluid rounded-3 border object-fit-cover w-100 h-100" alt="Thumbnail ${idx}">
        </div>
      `).join('');
    }

    // Text details
    const titleEl = document.getElementById('pdTitle');
    if (titleEl) titleEl.textContent = p.name;

    const ratingEl = document.getElementById('pdRating');
    if (ratingEl) ratingEl.innerHTML = `<i class="bi bi-star-fill text-warning me-1"></i> ${p.rating} (${p.reviewCount} verified reviews)`;

    const descEl = document.getElementById('pdDescription');
    if (descEl) descEl.textContent = p.description;

    const ingredientsEl = document.getElementById('pdIngredients');
    if (ingredientsEl) ingredientsEl.textContent = p.ingredients;

    const careEl = document.getElementById('pdStorageCare');
    if (careEl) careEl.textContent = p.storageCare;

    // Size Selector Buttons
    const sizesContainer = document.getElementById('pdSizes');
    if (sizesContainer) {
      sizesContainer.innerHTML = p.sizes.map(s => `
        <button type="button" class="btn btn-outline-cake me-2 mb-2 btn-size ${s.label === this.selectedSize ? 'active' : ''}" data-size="${s.label}">
          ${s.label}
        </button>
      `).join('');
    }

    this.updatePriceDisplay();
  },

  updatePriceDisplay() {
    const p = this.currentProduct;
    const sizeObj = p.sizes.find(s => s.label === this.selectedSize) || p.sizes[0];
    const basePrice = Math.round(p.price * sizeObj.priceMultiplier);
    const egglessFee = this.isEggless ? (p.egglessSurcharge || 100) : 0;
    const unitPrice = basePrice + egglessFee;
    const totalPrice = unitPrice * this.quantity;

    const priceEl = document.getElementById('pdPrice');
    if (priceEl) priceEl.textContent = `₹${totalPrice}`;

    const unitPriceEl = document.getElementById('pdUnitPriceHint');
    if (unitPriceEl) unitPriceEl.textContent = `(Unit price: ₹${unitPrice})`;
  },

  bindEvents() {
    // Gallery Switcher
    const thumbContainer = document.getElementById('pdThumbnails');
    if (thumbContainer) {
      thumbContainer.addEventListener('click', (e) => {
        const thumb = e.target.closest('.thumbnail-item');
        if (thumb) {
          const img = thumb.querySelector('img');
          const mainImg = document.getElementById('pdMainImage');
          if (img && mainImg) mainImg.src = img.src;
          document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
        }
      });
    }

    // Size Button Click
    const sizesContainer = document.getElementById('pdSizes');
    if (sizesContainer) {
      sizesContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-size');
        if (btn) {
          this.selectedSize = btn.getAttribute('data-size');
          document.querySelectorAll('.btn-size').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this.updatePriceDisplay();
        }
      });
    }

    // Eggless Radio/Checkbox
    const egglessCheck = document.getElementById('pdEgglessCheck');
    if (egglessCheck) {
      egglessCheck.addEventListener('change', (e) => {
        this.isEggless = e.target.checked;
        this.updatePriceDisplay();
      });
    }

    // Quantity Stepper
    const btnMinus = document.getElementById('pdQtyMinus');
    const btnPlus = document.getElementById('pdQtyPlus');
    const qtyInput = document.getElementById('pdQtyInput');

    if (btnMinus && qtyInput) {
      btnMinus.addEventListener('click', () => {
        if (this.quantity > 1) {
          this.quantity--;
          qtyInput.value = this.quantity;
          this.updatePriceDisplay();
        }
      });
    }

    if (btnPlus && qtyInput) {
      btnPlus.addEventListener('click', () => {
        this.quantity++;
        qtyInput.value = this.quantity;
        this.updatePriceDisplay();
      });
    }

    // Add to Cart Button
    const btnAddToCart = document.getElementById('pdAddToCartBtn');
    if (btnAddToCart) {
      btnAddToCart.addEventListener('click', () => {
        const messageInput = document.getElementById('pdCakeMessage');
        const cakeMsg = messageInput ? messageInput.value.trim() : '';

        CartManager.addItem(
          this.currentProduct.id,
          this.selectedSize,
          this.isEggless,
          cakeMsg,
          this.quantity
        );
      });
    }

    // Pincode Validator
    const pincodeBtn = document.getElementById('pdPincodeCheckBtn');
    const pincodeInput = document.getElementById('pdPincodeInput');
    const pincodeResult = document.getElementById('pdPincodeResult');

    if (pincodeBtn && pincodeInput && pincodeResult) {
      pincodeBtn.addEventListener('click', () => {
        const pin = pincodeInput.value.trim();
        const res = Utils.validatePincode(pin);
        pincodeResult.className = `form-text mt-2 fw-semibold ${res.valid ? 'text-success' : 'text-danger'}`;
        pincodeResult.textContent = res.message;
      });
    }
  }
};

if (typeof window !== 'undefined') {
  window.ProductDetailEngine = ProductDetailEngine;
}
