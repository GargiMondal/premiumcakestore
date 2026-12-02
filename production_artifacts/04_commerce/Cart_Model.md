# Cart & Wishlist Models (@cake-commerce)

## 1. Cart Calculation Formula
- **Item Unit Price**: `Base Product Price * Size Multiplier + (Eggless ? 100 : 0)`
- **Line Item Total**: `Item Unit Price * Quantity`
- **Subtotal**: `Sum of all Line Item Totals`
- **Discount**: `Subtotal * (Applied Coupon Percentage / 100)`
- **Delivery Charge**: `Subtotal >= 1999 ? 0 : 150` (Free express shipping above ₹1,999)
- **Tax (GST 5%)**: `(Subtotal - Discount) * 0.05`
- **Grand Total**: `Subtotal - Discount + Delivery Charge + Tax`

## 2. Cart Operations
- `addToCart(productId, sizeLabel, egglessBool, cakeMessage, quantity)`
- `updateQuantity(cartItemId, newQty)`
- `removeFromCart(cartItemId)`
- `clearCart()`
- `getCartSummary()`

## 3. Wishlist Operations
- `toggleWishlist(productId)`
- `isInWishlist(productId)`
- `moveToCart(productId)`
