# UX Requirements — CAKE ECOMMERCE (@cake-ux)

## 1. Overview & Experience Goals
The shopping experience for **CAKE ECOMMERCE** must feel **Premium, Elegant, Warm, Appetizing, and Frictionless**. Users must easily explore signature cakes, customize options (flavor, size, egg/eggless, message, delivery slot), check delivery pincode availability, manage cart contents, apply coupons, and complete checkout smoothly.

---

## 2. Requirements by Page

### 2.1 Home Page (`index.html`)
- **Hero Section**: High-impact editorial showcase with primary action ("Explore Signature Cakes") and secondary action ("Custom Order Request").
- **Category Grid**: Visual cards for key categories (Celebration Cakes, Wedding Cakes, Theme Cakes, Chocolate Indulgence, Fruit Specialties, Custom Creations).
- **Trending Cakes Carousel / Grid**: Quick Add-to-Cart and Quick View triggers.
- **Value Proposition Bar**: Same-day delivery, 100% fresh baked, eggless options, artisan recipe guarantee.
- **Custom Cake Builder Promo**: Teaser banner leading to custom cake request form on Contact page.
- **Customer Testimonials & Social Proof**: Star ratings and reviews from verified celebration hosts.
- **Newsletter Subscription**: Email input with instant feedback.

### 2.2 Shop Catalog (`shop.html`)
- **Facet Filtering**:
  - Category (Celebration, Wedding, Theme, Chocolate, Fruit, Custom)
  - Flavor (Dark Chocolate, Red Velvet, Vanilla Bean, Salted Caramel, Mango Passion, Pistachio Rose)
  - Dietary Option (Eggless / Contains Egg / Gluten-Free)
  - Price Range (Interactive Slider: ₹499 to ₹4,999)
  - Customer Rating (4 Stars & above, 4.5 Stars & above)
- **Sorting Options**: Featured, Price: Low to High, Price: High to Low, Highest Rated, New Arrivals.
- **Search Bar**: Live auto-suggest search in header and shop header.
- **View Toggle**: Grid view (3/4 columns) and List view.
- **Mobile Offcanvas**: Filter drawer accessible via touch-friendly trigger button.
- **Product Card Actions**: Image hover zoom, Wishlist toggle, Quick View modal trigger, direct Add-to-Cart button with feedback notification.

### 2.3 Product Details Page (`product-details.html`)
- **Image Gallery**: Multi-image thumbnail selector with hover/click main preview zoom.
- **Product Information**: Title, category, star rating, total review count, price, original price, discount percentage tag, availability badge.
- **Customization Controls**:
  - Size selection pill buttons (0.5 kg, 1 kg, 2 kg, 3 kg) with dynamic price recalculation.
  - Egg / Eggless radio toggle switch (+₹100 for eggless if specified).
  - Custom Cake Message input (max 40 characters) with real-time character counter.
  - Pincode Delivery Lookup input + Date Picker + Time Slot selector (Morning, Afternoon, Evening Prime).
- **Quantity Selector**: Accessible `-` / `+` numeric stepper.
- **Primary Actions**: "Add to Cart" and "Buy Now" buttons.
- **Secondary Actions**: "Add to Wishlist" and Share triggers.
- **Tabbed Details**: Overview / Ingredients, Delivery & Storage Tips, Customer Reviews with rating summary and submission trigger.
- **Related & Recently Viewed**: Carousel of complementary products.

### 2.4 Cart Page (`cart.html`)
- **Item Table**: Thumbnail, title, selected size, flavor, dietary choice, cake message preview, unit price, quantity stepper, line total, move-to-wishlist icon button, remove button.
- **Coupon Code Module**: Promo code input, apply button, discount feedback (`SWEET10` for 10% off, `PARTY20` for 20% off orders > ₹2000).
- **Price Summary Breakdown**: Subtotal, promo discount, estimated shipping/delivery fee, tax (5% GST), Grand Total.
- **Progress Indicator**: Step 1: Cart -> Step 2: Shipping & Delivery -> Step 3: Payment & Confirmation.
- **Empty Cart State**: Elegant visual graphic, friendly copy, and direct "Start Shopping" CTA.

### 2.5 Checkout Page (`checkout.html`)
- **Step 1: Contact Information**: Full Name, Email Address, Phone Number (for delivery SMS alerts).
- **Step 2: Shipping & Delivery Address**: Address Line, Pincode, City, State, Landmark, Recipient Name (if sending as a gift).
- **Step 3: Cake Message & Occasion**: Occasion dropdown (Birthday, Anniversary, Wedding, Celebration), Gift Card Message.
- **Step 4: Payment Selection**: UPI Instant Pay, Credit/Debit Card, Net Banking, Cash on Delivery (COD).
- **Order Summary Sidebar**: Dynamic list of cart items, applied coupons, delivery date/time slot summary, breakdown, Place Order button.
- **Order Receipt Modal**: Instant order confirmation display with Order ID, estimated delivery time, and download/print option.

### 2.6 About Page (`about.html`)
- **Patisserie Story**: Heritage, founding philosophy, pursuit of confectionery perfection.
- **Artisan Chefs & Bakers**: Team spotlight with portraits and passion quotes.
- **Quality Commitments**: Organic cocoa, fresh cream, zero artificial preservatives, daily morning batch baking.
- **Interactive Timeline / Statistics**: 50,000+ cakes delivered, 4.9 average rating, 100% freshness guarantee.

### 2.7 Contact Page (`contact.html`)
- **Contact Info Cards**: Phone, WhatsApp customer support link, email, boutique operating hours.
- **Boutique Store Location**: Map layout graphic with address and directions link.
- **General Inquiry Form**: Name, Email, Phone, Subject, Message, Submit action.
- **Custom Cake Request Builder**: Event date, estimated guests, flavor preference, budget range, design upload field, request callback CTA.
- **FAQ Accordion**: Common questions regarding order timelines, delivery zones, allergen disclosures.
