# Typography System — CAKE ECOMMERCE (@cake-brand)

## 1. Font Families
- **Headings Font**: `Playfair Display` (Google Fonts). Expresses elegance, luxury patisserie heritage, and high-end editorial feel.
- **Body & UI Font**: `Manrope` (Google Fonts). Highly legible geometric sans-serif, optimized for modern digital screens and small mobile text.

## 2. Google Fonts CDN Import Link
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,400&display=swap" rel="stylesheet">
```

## 3. Font Scale & Responsive Typography Hierarchy

| Selector | Font Family | Size (Mobile) | Size (Desktop) | Weight | Line Height | Case |
|---|---|---|---|---|---|---|
| `h1.hero-title` | Playfair Display | 2.2rem (35px) | 3.5rem (56px) | 700 | 1.15 | Sentence case |
| `h2.section-title` | Playfair Display | 1.8rem (28px) | 2.5rem (40px) | 700 | 1.20 | Sentence case |
| `h3.card-title` | Playfair Display | 1.25rem (20px) | 1.5rem (24px) | 600 | 1.30 | Sentence case |
| `h4.sub-heading` | Manrope | 1.1rem (17px) | 1.25rem (20px) | 600 | 1.40 | Sentence case |
| `body, p` | Manrope | 0.95rem (15px) | 1.0rem (16px) | 400 | 1.60 | Normal |
| `.btn-label` | Manrope | 0.90rem (14px) | 0.95rem (15px) | 600 | 1.00 | Uppercase (letter-spacing: 0.5px) |
| `.badge, .tag` | Manrope | 0.75rem (12px) | 0.80rem (13px) | 700 | 1.00 | Uppercase |
