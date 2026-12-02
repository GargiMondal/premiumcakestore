# Component Inventory — CAKE ECOMMERCE (@cake-ui)

## 1. Global Components

### 1.1 Header & Navigation (`.site-header`)
- Top utility announcement bar (`.top-bar`)
- Primary double header (`.main-header`) containing logo, search form, wishlist badge button, cart badge button.
- Desktop Navigation Bar (`.nav-main`) with dropdown menus and mega-menu container.
- Mobile Navigation Offcanvas (`#mobileNavOffcanvas`) for small viewports.

### 1.2 Sticky Mobile Bottom Navigation Bar (`.sticky-bottom-nav`)
- Appears `< 768px`. 5 action items (Home, Shop, Search, Wishlist, Cart) with badge indicators.

### 1.3 Footer (`.site-footer`)
- Newsletter signup container (`.newsletter-box`)
- 4 Footer Columns (Brand Info, Quick Links, Categories, Customer Service)
- Copyright bar with payment icon badges.

### 1.4 Product Card (`.product-card`)
- Image container with aspect ratio `1:1`, discount tag, dietary badge ("Eggless"), heart toggle button.
- Content body: Category label, Title link, Star rating with score count, Price display (Current + Original crossed out).
- Card Footer: "Add to Cart" button & "Quick View" icon trigger.

### 1.5 Quantity Stepper (`.quantity-stepper`)
- Grouped input container with `-` decrement button, numeric integer input, `+` increment button.

### 1.6 Toast Notification Engine (`#toastContainer`)
- Floating container at top-right corner. Renders auto-dismissing toast alerts for "Item added to cart", "Wishlist updated", "Coupon applied".

### 1.7 Quick View Modal (`#quickViewModal`)
- Modal window presenting product gallery, pricing, size selector, eggless toggle, and Add to Cart action without leaving current page.

### 1.8 Order Receipt Modal (`#orderSuccessModal`)
- Modal confirmation window displayed upon checkout completion.
