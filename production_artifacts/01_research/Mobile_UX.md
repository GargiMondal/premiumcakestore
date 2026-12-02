# Mobile UX Specification (@cake-ux)

## 1. Touch Target & Layout Guidelines
- **Minimum Touch Target Size**: All interactive buttons, icon triggers, quantity steppers, and filter checkboxes must have a minimum physical touch target of **44x44px**.
- **No Horizontal Scroll / Overflow**: All grid elements must compress cleanly to single-column or 2-column swipeable cards on screens down to 320px width.

## 2. Mobile Bottom Sticky Navigation Bar
Appears strictly on viewports `< 768px`:
- Fixed to bottom of screen (`position: fixed; bottom: 0; left: 0; right: 0; z-index: 1050;`).
- Height: 60px with background `#FFF9F4` and subtle top border / shadow.
- 5 Equal Columns:
  1. **Home** (`index.html`) — Icon + Label
  2. **Shop** (`shop.html`) — Icon + Label
  3. **Search** — Icon + Label (Triggers top search drawer focus)
  4. **Wishlist** — Icon + Label + Badge Counter
  5. **Cart** — Icon + Label + Badge Counter

## 3. Offcanvas Filter Drawer (Shop Page)
- On screens `< 992px`, the filter sidebar converts to a sliding offcanvas drawer (`offcanvas-start` or `offcanvas-bottom`).
- Includes a sticky "Apply Filters" button at the bottom of the drawer.

## 4. Mobile Gallery & Image Handling
- Product details page gallery switches smoothly via tap thumbnails.
- Lazy loading enabled on all product images below the fold (`loading="lazy"`).
