# Commerce Architecture Specification (@cake-commerce)

## 1. Client-Side Data Architecture
Since the website operates as a high-performance static client application, all state management (Product Catalog, Active Cart, User Wishlist, Applied Coupons, Recent Views, and Order History) is orchestrated via a modular Vanilla JavaScript state manager backed by persistent browser `localStorage`.

```
[ Browser LocalStorage Keys ]
├── cake_cart           -> Array of CartItem Objects [{id, selectedSize, price, eggless, cakeMessage, quantity}]
├── cake_wishlist       -> Array of Product IDs [1, 3, 7]
├── cake_recently_viewed-> Array of Product IDs [2, 5, 1]
├── cake_coupon         -> Object {code: "SWEET10", discountPercent: 10}
├── cake_checkout       -> Object {shippingInfo, paymentMethod, deliveryDate, timeSlot}
└── cake_orders         -> Array of Completed Order Receipts [{orderId, date, total, items}]
```

## 2. Event Pub-Sub System
To ensure separation of concerns between business logic and DOM rendering, `@cake-js` uses a lightweight event emitter:
- Event `cart:updated` -> Triggers cart header badge update, cart drawer refresh, cart page table recalculation.
- Event `wishlist:updated` -> Triggers wishlist badge update, heart icon toggle updates across shop cards.
- Event `toast:show` -> Triggers dynamic toast notification popup.
