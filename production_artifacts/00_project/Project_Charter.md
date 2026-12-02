# Project Charter — CAKE ECOMMERCE

## 1. Executive Summary
The CAKE ECOMMERCE project aims to build a world-class, high-converting, luxury online cake store for a premium patisserie brand. The site delivers an exceptional digital shopping experience featuring signature celebration cakes, artisan theme cakes, custom cake order requests, interactive filtering, real-time cart and checkout, and seamless mobile usability.

## 2. Project Vision & Brand Positioning
- **Vision**: To be the gold standard in online luxury patisserie shopping.
- **Brand Personality**: Elegant, Warm, Appetizing, Celebratory, Sophisticated, Modern, Trustworthy.
- **Target Audience**: Discerning customers ordering for birthdays, weddings, anniversaries, corporate events, and personal indulgence.

## 3. Technology Stack & Strict Governance
- **Core Technology**: HTML5, CSS3 (Modular CSS with CSS Variables), Bootstrap 5 (CDN), Vanilla JavaScript (Modular ES6).
- **Prohibited Stack**: Tailwind CSS, React, Vue, Angular, jQuery, Inline CSS (`style=""`), Inline JavaScript (`onclick=""`, `javascript:`).
- **Persistence**: Browser `localStorage` for cart, wishlist, coupon state, customer address, and order receipts.

## 4. Required Core Pages
1. **Home** (`index.html`) — Hero, Trending, Curated Collections, Theme Cakes, Custom Builder Banner, Testimonials, Newsletter.
2. **Shop** (`shop.html`) — Full catalog, search, multi-faceted sidebar filters (offcanvas on mobile), sort dropdown, quick view modal.
3. **Product Details** (`product-details.html`) — Image gallery zoom, size options (1kg-3kg), egg/eggless toggle, custom text on cake, pincode delivery date lookup, tabbed reviews & info.
4. **Cart** (`cart.html`) — Item list, quantity controls, wishlist transfers, coupon input, fee summary, delivery calculator.
5. **Checkout** (`checkout.html`) — Customer info, shipping address, date/time picker, payment options (UPI, Card, COD), discount summary, order placement.
6. **About** (`about.html`) — Artisan story, bakery heritage, master pastry chefs, quality commitments, client testimonials.
7. **Contact** (`contact.html`) — Location map, store details, inquiry form, custom cake order consultation form, FAQ.

## 5. Success Criteria & Approval Gates
- **Human Approval Gate**: Brand strategy, color palette, and visual direction must be signed off.
- **Zero Critical Defects**: 0 P0 and 0 P1 defects prior to release.
- **Responsive Standard**: Flawless visual display from 320px up to 1920px+ with sticky mobile bottom navigation.
- **No Overflow**: 0 horizontal scrollbars on any viewport.
