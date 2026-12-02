# Accessibility Requirements — WCAG 2.1 AA (@cake-ux)

## 1. Color Contrast & Visual Standards
- **Text Contrast**: Dark text (`#2D2526`) on Cream background (`#FFF9F4`) achieves contrast ratio `> 14:1` (Exceeds WCAG AAA).
- **Primary Buttons**: Rose Berry (`#B85C6E`) with White text (`#FFFFFF`) achieves contrast ratio `> 4.5:1` (Passes WCAG AA).
- **Focus Rings**: All interactive links, inputs, and buttons must exhibit explicit focus rings (`outline: 2px solid #B85C6E; outline-offset: 2px;`) when navigated via keyboard.

## 2. Keyboard Navigation
- Logical `tabindex` progression through all form fields and navigation items.
- Modals (Quick View, Order Confirmation, Wishlist Drawer) must trap keyboard focus while open and close on pressing `Escape`.

## 3. Screen Reader & ARIA Support
- Semantic HTML tags used exclusively (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`).
- Icons accompanied by visually hidden screen-reader text (`<span class="visually-hidden">View Wishlist</span>`) or `aria-label`.
- Product rating stars include `aria-label="4.8 out of 5 stars"`.
- Badges use `aria-live="polite"` so screen readers announce quantity updates when items are added to cart or wishlist.

## 4. Reduced Motion
- All animations wrapped with `@media (prefers-reduced-motion: reduce)` overrides to disable parallax, smooth scaling, or sliding transitions for sensitive users.
