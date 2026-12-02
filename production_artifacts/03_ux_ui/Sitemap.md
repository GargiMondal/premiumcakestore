# Sitemap & Route Specification — CAKE ECOMMERCE (@cake-ui)

## 1. Page URL Structure

| Page Name | File Path | Route Parameters / Query Params | Purpose |
|---|---|---|---|
| **Home** | `index.html` | None | Landing, featured hero, categories, trending products, brand promises, custom request CTA |
| **Shop Catalog** | `shop.html` | `?category=x`, `?search=y`, `?sort=z`, `?eggless=true` | Full catalog, facet sidebar filters, search & sorting |
| **Product Details** | `product-details.html` | `?id=1` (e.g. `product-details.html?id=1`) | Deep dive gallery, size/eggless/message options, delivery pincode validator, reviews |
| **Cart** | `cart.html` | None | Active cart table, quantity steppers, coupon promo code engine, price breakdown, checkout CTA |
| **Checkout** | `checkout.html` | None | Address entry, delivery date/time slot, payment method selection, place order, instant receipt modal |
| **About Us** | `about.html` | None | Bakery heritage, master pastry chefs, quality commitments, client reviews |
| **Contact & Custom** | `contact.html` | `#custom-cake` (anchor) | Boutique locations map, inquiry form, custom cake order builder, FAQs |

## 2. Modal & Drawer Overlay System
- `Quick View Modal` (`#quickViewModal`): Dynamic product modal preview from Shop cards.
- `Cart Offcanvas Drawer` (`#cartOffcanvas`): Slide-in cart preview from double header.
- `Mobile Filter Offcanvas` (`#filterOffcanvas`): Mobile drawer for shop catalog filtering.
- `Order Success Modal` (`#orderSuccessModal`): Confirmation receipt popup upon checkout submission.
