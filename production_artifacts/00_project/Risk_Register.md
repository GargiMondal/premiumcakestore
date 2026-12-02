# Risk Register — CAKE ECOMMERCE

| Risk ID | Risk Description | Severity | Probability | Impact | Mitigation Strategy | Owner |
|---|---|---|---|---|---|---|
| R-001 | Accidental usage of prohibited libraries (Tailwind, jQuery, React) | High | Low | High | Enforce strict file linting & static grep check before release. | @cake-pm / @cake-qa |
| R-002 | Horizontal overflow on mobile viewports (320px - 480px) | Medium | Medium | High | Apply `max-width: 100%`, `box-sizing: border-box`, and test offcanvas elements rigorously. | @cake-frontend |
| R-003 | LocalStorage sync loss across page refreshes or invalid data format | High | Low | High | Implement robust `storage.js` module with try-catch blocks and default data fallbacks. | @cake-js |
| R-004 | Heavy image payloads slowing down page load times | Medium | High | Medium | Use optimized WebP formats, explicit `width`/`height` attributes, and `loading="lazy"`. | @cake-image |
| R-005 | Accessibility barriers on custom controls (e.g. quantity steppers, custom dropdowns) | Medium | Low | Medium | Ensure full ARIA role annotations, focus state styling, and keyboard navigation support. | @cake-ux / @cake-frontend |
