# Coupon Rules & Checkout Models (@cake-commerce)

## 1. Supported Promo Coupons

| Promo Code | Discount | Minimum Order Value | Expiry / Condition |
|---|---|---|---|
| `SWEET10` | 10% Off Total | ₹0 (No minimum) | First order celebration discount |
| `PARTY20` | 20% Off Total | ₹2,000 | Grand celebration discount |
| `EGGLESSFREE` | ₹100 Off | ₹1,000 | Free eggless customization coupon |

## 2. Order Generation Structure
Upon valid form submission on `checkout.html`, an Order receipt object is constructed:
```json
{
  "orderId": "CK-89421",
  "date": "2026-08-23T21:20:00.000Z",
  "customer": { "fullName": "Ananya Sharma", "email": "ananya@example.com", "phone": "+91 98765 43210" },
  "shipping": { "address": "Flat 402, Rosewood Heights", "city": "Mumbai", "pincode": "400001" },
  "deliverySlot": { "date": "2026-08-24", "slot": "Evening (6 PM - 9 PM)" },
  "payment": { "method": "UPI", "status": "CONFIRMED" },
  "items": [],
  "pricing": { "subtotal": 1850, "discount": 185, "tax": 83.25, "delivery": 0, "grandTotal": 1748.25 }
}
```
