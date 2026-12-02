# Design System Specification (@cake-ui)

## 1. Typography Rules
- Headings: `font-family: var(--font-heading);` (Playfair Display)
- Body & Inputs: `font-family: var(--font-body);` (Manrope)

## 2. Button Styling Hierarchy

### Primary Button (`.btn-primary-cake`)
- Background: `var(--color-primary)` (`#B85C6E`)
- Text: `#FFFFFF`
- Border: None
- Border Radius: `var(--radius-sm)` (`8px`)
- Padding: `0.75rem 1.5rem`
- Hover: `background-color: var(--color-primary-hover)` (`#9E4A5B`), `transform: translateY(-2px)`, `box-shadow: var(--shadow-md)`

### Secondary Button (`.btn-secondary-cake`)
- Background: `var(--color-secondary-bg)` (`#F5E9DF`)
- Text: `var(--color-text-dark)` (`#2D2526`)
- Border: `1px solid var(--color-border)`
- Border Radius: `var(--radius-sm)` (`8px`)
- Hover: `background-color: #EADBD0`, `color: var(--color-primary)`

### Outline Button (`.btn-outline-cake`)
- Background: Transparent
- Text: `var(--color-primary)` (`#B85C6E`)
- Border: `2px solid var(--color-primary)`
- Hover: `background-color: var(--color-primary)`, `color: #FFFFFF`

## 3. Form Input Elements
- Background: `#FFFFFF`
- Border: `1px solid var(--color-border)` (`#EFE4DA`)
- Radius: `var(--radius-sm)` (`8px`)
- Padding: `0.75rem 1rem`
- Focus State: `border-color: var(--color-primary)`, `box-shadow: 0 0 0 3px rgba(184, 92, 110, 0.15)`
