# UI Handoff Specification — CAKE ECOMMERCE (@cake-ui)

## Handoff Summary for @cake-frontend & @cake-js
This document confirms that all 7 pages, responsive layouts, components, design tokens, and interactions are fully specified for implementation.

### Key Rules for Implementation:
1. **Strict Zero-Inline CSS & Zero-Inline JS**: All styles belong in `assets/css/` stylesheets. All event handlers belong in `assets/js/` scripts.
2. **Bootstrap 5 CDN**: Use standard Bootstrap 5 layout classes (`container`, `row`, `col-lg-3`, `offcanvas`, `modal`, `nav-tabs`, `accordion`) paired with custom class overrides defined in `assets/css/components.css`.
3. **Data Attributes**: Use explicit data attributes for JS hooks (e.g. `data-product-id="1"`, `data-action="add-to-cart"`, `data-filter="eggless"`).
4. **Google Fonts**: Load `Playfair Display` and `Manrope`.
