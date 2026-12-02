# Responsive Breakpoints & Viewport Rules (@cake-ui)

## 1. Breakpoint Grid Definition
- Extra Small (`< 576px`): 1 Column product grid, offcanvas filter drawer, sticky bottom navigation bar visible, top search stacked.
- Small (`576px - 767px`): 2 Column product grid, sticky bottom nav visible, offcanvas filter drawer.
- Medium (`768px - 991px`): 2-3 Column product grid, bottom nav hidden, mobile offcanvas main navigation active.
- Large (`992px - 1199px`): 3 Column product grid, desktop double header active, sidebar filter visible.
- Extra Large (`1200px+`): 4 Column product grid, max container width `1280px`, full mega menu active.

## 2. Dynamic Component Behavior per Breakpoint

| Component | `< 576px` | `576px - 991px` | `992px+` |
|---|---|---|---|
| **Header Navigation** | Collapsed to mobile hamburger + search icon | Mobile hamburger menu | Full double header with mega menu |
| **Product Grid** | 1 Column (or 2 small cards) | 2 Columns | 3 to 4 Columns |
| **Shop Filters** | Offcanvas Drawer button trigger | Offcanvas Drawer button trigger | Persistent Left Sidebar |
| **Product Details Gallery** | Single image + swipe thumbnail row | Column layout | Side-by-side gallery + sticky details |
| **Cart Table** | Stacked card list view | Responsive scrollable table | Full detailed data table |
| **Sticky Bottom Bar** | Visible (Fixed at bottom) | Hidden (`display: none`) | Hidden (`display: none`) |
