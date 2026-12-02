# Motion Specification — 60FPS UI Animations (@cake-motion)

## 1. Animation Strategy
Animations are engineered strictly using **CSS Transitions & Keyframes** operating exclusively on hardware-accelerated properties (`transform` and `opacity`) to guarantee 60fps performance without causing paint reflows or impacting cart/checkout performance.

## 2. Animation Token Definitions
```css
:root {
  --ease-out-cubic: cubic-bezier(0.33, 1, 0.68, 1);
  --ease-in-out-smooth: cubic-bezier(0.65, 0, 0.35, 1);
  
  --dur-fast: 150ms;
  --dur-normal: 300ms;
  --dur-slow: 500ms;
}
```

## 3. Transition Rules
- **Product Card Hover**: `transform: translateY(-6px); transition: transform var(--dur-normal) var(--ease-out-cubic);`
- **Offcanvas Slide-In**: `transform: translateX(0); transition: transform var(--dur-normal) var(--ease-in-out-smooth);`
- **Modal Overlay Fade**: `opacity: 1; transition: opacity var(--dur-fast) ease-in-out;`
- **Toast Alert Slide**: `transform: translateY(0); opacity: 1; transition: all var(--dur-normal) var(--ease-out-cubic);`
