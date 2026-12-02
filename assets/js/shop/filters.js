/**
 * CAKE ECOMMERCE - Shop Filtering & Sorting (@cake-js)
 */

const ShopEngine = {
  activeFilters: {
    category: 'all',
    flavor: 'all',
    egglessOnly: false,
    maxPrice: 5000,
    minRating: 0,
    searchQuery: '',
    sortBy: 'featured'
  },

  init() {
    // Parse URL params if present
    const catParam = Utils.getUrlParam('category');
    if (catParam) this.activeFilters.category = catParam;

    const searchParam = Utils.getUrlParam('search');
    if (searchParam) this.activeFilters.searchQuery = searchParam.toLowerCase();

    this.bindEvents();
    this.renderCatalog();
  },

  bindEvents() {
    // Category click
    document.querySelectorAll('[data-filter-category]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        this.activeFilters.category = el.getAttribute('data-filter-category');
        document.querySelectorAll('[data-filter-category]').forEach(btn => btn.classList.remove('active'));
        el.classList.add('active');
        this.renderCatalog();
      });
    });

    // Eggless toggle
    const egglessCheck = document.getElementById('filterEggless');
    if (egglessCheck) {
      egglessCheck.addEventListener('change', (e) => {
        this.activeFilters.egglessOnly = e.target.checked;
        this.renderCatalog();
      });
    }

    // Price Slider
    const priceSlider = document.getElementById('filterPriceSlider');
    const priceLabel = document.getElementById('filterPriceValue');
    if (priceSlider) {
      priceSlider.addEventListener('input', (e) => {
        this.activeFilters.maxPrice = parseInt(e.target.value);
        if (priceLabel) priceLabel.textContent = `₹${e.target.value}`;
        this.renderCatalog();
      });
    }

    // Sorting Dropdown
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.activeFilters.sortBy = e.target.value;
        this.renderCatalog();
      });
    }

    // Search Input in Shop Header
    const shopSearch = document.getElementById('shopSearchInput');
    if (shopSearch) {
      shopSearch.addEventListener('input', Utils.debounce((e) => {
        this.activeFilters.searchQuery = e.target.value.toLowerCase().trim();
        this.renderCatalog();
      }, 250));
    }
  },

  filterProducts() {
    let products = window.PRODUCTS || [];

    // Filter by Category
    if (this.activeFilters.category !== 'all') {
      products = products.filter(p => p.category === this.activeFilters.category);
    }

    // Filter by Eggless
    if (this.activeFilters.egglessOnly) {
      products = products.filter(p => p.egglessAvailable);
    }

    // Filter by Max Price
    products = products.filter(p => p.price <= this.activeFilters.maxPrice);

    // Filter by Search Query
    if (this.activeFilters.searchQuery) {
      const q = this.activeFilters.searchQuery;
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.flavor.toLowerCase().includes(q)
      );
    }

    // Sort Products
    if (this.activeFilters.sortBy === 'price-low') {
      products.sort((a, b) => a.price - b.price);
    } else if (this.activeFilters.sortBy === 'price-high') {
      products.sort((a, b) => b.price - a.price);
    } else if (this.activeFilters.sortBy === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    }

    return products;
  },

  renderCatalog() {
    const grid = document.getElementById('shopProductGrid');
    if (!grid) return;

    const filtered = this.filterProducts();
    const countEl = document.getElementById('shopProductCount');
    if (countEl) countEl.textContent = `Showing ${filtered.length} Cakes`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-12 text-center py-5">
          <div class="empty-state p-4">
            <i class="bi bi-search fs-1 text-muted"></i>
            <h4 class="mt-3 font-heading">No Cakes Match Your Filter</h4>
            <p class="text-muted">Try adjusting your price range, category, or search query.</p>
            <button class="btn btn-outline-cake mt-2" onclick="location.reload()">Reset All Filters</button>
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => this.renderProductCard(p)).join('');
  },

  renderProductCard(product) {
    const isWishlisted = window.WishlistManager ? WishlistManager.isInWishlist(product.id) : false;
    const heartIcon = isWishlisted ? 'bi-heart-fill text-danger' : 'bi-heart';

    return `
      <div class="col-6 col-md-4 col-lg-3 mb-4">
        <div class="card product-card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative">
          ${product.egglessAvailable ? '<span class="badge bg-success position-absolute top-0 start-0 m-3 z-2">100% Eggless</span>' : ''}
          <button class="btn btn-light btn-wishlist position-absolute top-0 end-0 m-3 rounded-circle shadow-sm z-2 p-2" 
                  data-action="wishlist" data-id="${product.id}" aria-label="Add to Wishlist">
            <i class="bi ${heartIcon}"></i>
          </button>
          <div class="product-img-wrapper position-relative overflow-hidden">
            <a href="product-details.html?id=${product.id}">
              <img src="${product.image}" class="card-img-top object-fit-cover" alt="${product.name}" style="height: 240px; transition: transform 0.4s ease;">
            </a>
          </div>
          <div class="card-body d-flex flex-column p-3">
            <div class="text-uppercase text-muted small mb-1 fw-semibold">${product.categoryLabel}</div>
            <h5 class="card-title font-heading fs-6 mb-2">
              <a href="product-details.html?id=${product.id}" class="text-dark text-decoration-none hover-primary">${product.name}</a>
            </h5>
            <div class="d-flex align-items-center mb-2">
              <span class="text-warning me-1"><i class="bi bi-star-fill"></i></span>
              <span class="fw-bold small me-1">${product.rating}</span>
              <span class="text-muted tiny">(${product.reviewCount})</span>
            </div>
            <div class="mt-auto pt-2 d-flex align-items-center justify-content-between">
              <div>
                <span class="fw-bold fs-5 text-primary">₹${product.price}</span>
                ${product.originalPrice ? `<span class="text-muted text-decoration-line-through small ms-1">₹${product.originalPrice}</span>` : ''}
              </div>
              <button class="btn btn-primary-cake btn-sm rounded-pill px-3" 
                      data-action="add-to-cart" data-id="${product.id}">
                <i class="bi bi-bag-plus me-1"></i> Add
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

if (typeof window !== 'undefined') {
  window.ShopEngine = ShopEngine;
}
