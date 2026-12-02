# Design Tokens Specification — CSS Ready (@cake-brand)

```css
:root {
  /* Color Tokens */
  --color-primary: #B85C6E;
  --color-primary-hover: #9E4A5B;
  --color-primary-light: #F8ECEE;
  --color-secondary-bg: #F5E9DF;
  --color-base-bg: #FFF9F4;
  --color-text-dark: #2D2526;
  --color-text-muted: #75696A;
  --color-accent: #D99A8C;
  --color-white: #FFFFFF;
  --color-border: #EFE4DA;
  --color-success: #2E7D32;
  --color-danger: #C62828;

  /* Typography Tokens */
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  
  --fs-h1: clamp(2.2rem, 4vw, 3.5rem);
  --fs-h2: clamp(1.8rem, 3vw, 2.5rem);
  --fs-h3: clamp(1.4rem, 2.5vw, 1.8rem);
  --fs-h4: clamp(1.15rem, 2vw, 1.35rem);
  --fs-body: 1rem;
  --fs-small: 0.875rem;
  --fs-tiny: 0.75rem;

  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;

  --lh-heading: 1.2;
  --lh-body: 1.6;

  /* Spacing Tokens */
  --space-xs: 0.25rem;  /* 4px */
  --space-sm: 0.5rem;   /* 8px */
  --space-md: 1rem;     /* 16px */
  --space-lg: 1.5rem;   /* 24px */
  --space-xl: 2.5rem;   /* 40px */
  --space-xxl: 4rem;    /* 64px */

  /* Border Radius */
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-full: 9999px;

  /* Elevation Shadows */
  --shadow-sm: 0 2px 8px rgba(45, 37, 38, 0.04);
  --shadow-md: 0 8px 24px rgba(45, 37, 38, 0.06);
  --shadow-lg: 0 16px 40px rgba(45, 37, 38, 0.12);

  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s cubic-bezier(0.25, 1, 0.5, 1);
}
```
