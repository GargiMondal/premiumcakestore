# Performance Budget & Reduced Motion (@cake-motion)

## 1. Animation Performance Constraints
- Frame Rate Target: **60 fps** (16.6ms per frame budget).
- Prohibited Property Animations: Never animate `width`, `height`, `margin`, `padding`, `top`, `left` directly during hover or transitions to avoid browser main-thread layout recalculations. Use `transform: scale()` or `transform: translate3d()` instead.
- Zero WebGL / Three.js libraries to keep bundle footprint minimalist and CPU usage minimal.

## 2. Reduced Motion Fallback
```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
