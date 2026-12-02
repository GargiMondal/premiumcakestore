# Interaction Specification — CAKE ECOMMERCE (@cake-ui)

## 1. Interactive Micro-Animations & State Transitions
- **Product Card Hover**:
  - Image scales up subtly (`transform: scale(1.04); transition: transform 0.4s ease;`).
  - Card translates upward slightly (`transform: translateY(-4px); transition: transform 0.3s ease;`).
  - Card shadow deepens to `var(--shadow-md)`.
- **Wishlist Heart Toggle**:
  - Unfilled heart icon fills with Rose Berry (`#B85C6E`) color with a quick pulse animation (`transform: scale(1.25)` -> `scale(1.0)` over 0.2s).
- **Add to Cart Action**:
  - Button state changes briefly to "Added ✓" with background green flash (`#2E7D32`), then reverts to "Add to Cart".
  - Toast notification slides in from top-right (`transform: translateX(0)` from `120%`).
  - Cart counter badge pulses (`scale(1.3)` -> `scale(1.0)`).
- **Pill Selection (Size / Weight)**:
  - Active pill receives background `var(--color-primary)` and text `#FFFFFF` with smooth color transition.
  - Product price updates dynamically with a subtle fade animation.
