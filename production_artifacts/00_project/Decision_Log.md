# Decision Log — CAKE ECOMMERCE

| Decision ID | Date | Subject | Decision Taken | Rationale / Trade-offs | Impacted Agents |
|---|---|---|---|---|---|
| DEC-001 | 2026-08-23 | Architecture | Vanilla JS Modules with Browser LocalStorage | Satisfies strict zero-framework constraint while keeping code maintainable and persistent across page refreshes. | @cake-js, @cake-commerce |
| DEC-002 | 2026-08-23 | Design System | Approved Palette & Typography (`Playfair Display` + `Manrope`) | Delivers luxury patisserie visual identity (`#B85C6E`, `#FFF9F4`, `#2D2526`) without feeling corporate or cheap. | @cake-brand, @cake-ui, @cake-frontend |
| DEC-003 | 2026-08-23 | Navigation | Double Header + Offcanvas Mobile Menu & Sticky Bottom Navigation Bar | Guarantees instant product search, cart access, and smooth navigation across desktop and small touchscreen viewports. | @cake-ux, @cake-ui, @cake-frontend |
| DEC-004 | 2026-08-23 | Styling Architecture | Modular CSS files (`variables.css`, `base.css`, `components.css`, `pages/*.css`) | Eliminates inline CSS (`style=""`) while maintaining maintainable style organization. | @cake-frontend |
