# Analytics & E-Commerce Event Triggers (@cake-commerce)

```javascript
// Sample Event Logs triggered during customer interaction
const AnalyticsEvents = {
  viewProduct: (productId, productName) => console.log('[Analytics] view_item:', { productId, productName }),
  addToCart: (productId, size, price) => console.log('[Analytics] add_to_cart:', { productId, size, price }),
  applyCoupon: (code, discount) => console.log('[Analytics] apply_coupon:', { code, discount }),
  beginCheckout: (cartTotal) => console.log('[Analytics] begin_checkout:', { cartTotal }),
  purchaseComplete: (orderId, grandTotal) => console.log('[Analytics] purchase:', { orderId, grandTotal })
};
```
