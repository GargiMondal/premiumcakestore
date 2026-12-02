# User Journeys — CAKE ECOMMERCE (@cake-ux)

## Journey 1: Core E-Commerce Purchase Flow
1. **Landing / Discovery**: User lands on `index.html`, views signature hero cake showcase, scrolls to "Trending Cakes".
2. **Category / Catalog Navigation**: Clicks "Shop All Cakes" to open `shop.html`.
3. **Filtering & Selection**: Filters by "Eggless" + "Chocolate" + Price range ₹1,000–₹2,500.
4. **Product Detail Deep-Dive**: Clicks "Royal Dark Chocolate Truffle Cake" -> lands on `product-details.html`.
5. **Customization**:
   - Selects Size: 1 kg (Price updates dynamically).
   - Selects Dietary: Eggless (+₹100).
   - Enters Cake Message: "Happy Birthday Ananya!".
   - Checks Delivery Pincode: Enters `400001` -> system confirms "Delivery Available Today!".
   - Picks Date (Tomorrow) & Time Slot (Evening 6 PM - 9 PM).
6. **Add to Cart**: Clicks "Add to Cart" -> Toast notification appears: "Item added to cart!" -> Cart badge updates to 1.
7. **Cart Review**: Navigates to `cart.html`, applies coupon code `SWEET10` (10% discount applied instantly).
8. **Checkout**: Clicks "Proceed to Checkout" -> lands on `checkout.html`.
9. **Information Entry & Payment**: Fills shipping address, recipient contact, chooses UPI payment mode, clicks "Place Order".
10. **Order Confirmation**: Order Success Modal triggers displaying Order ID `#CK-89421`, delivery breakdown, and option to return to home or print receipt.

## Journey 2: Instant Search Flow
1. User clicks header search bar on any page and types "Velvet".
2. Live search suggestions populate instantly ("Red Velvet Royale", "Velvet Berry Bliss").
3. User clicks "Red Velvet Royale" -> navigated directly to `product-details.html?id=2`.

## Journey 3: Wishlist to Cart Conversion
1. User browses `shop.html` and clicks heart icon on 3 product cards.
2. Wishlist header counter updates to 3.
3. User opens Wishlist modal / section, reviews saved items, and clicks "Move to Cart" on "Lotus Biscoff Delight".
4. Item is seamlessly transferred into active cart state in LocalStorage.
