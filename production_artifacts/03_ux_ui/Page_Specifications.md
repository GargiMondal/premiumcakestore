# Page Specifications — CAKE ECOMMERCE (@cake-ui)

## 1. Page Specifications Overview

### 1.1 Home Page (`index.html`)
- **Top Utility Bar**: Helpline contact, delivery city selector, free delivery ticker banner.
- **Double Header**: Logo, Live Auto-Suggest Search Bar, Wishlist Counter Badge, Cart Counter Badge.
- **Main Nav Bar**: Home, Shop All, Categories (Mega Menu), Flavors, Custom Order, About, Contact.
- **Hero Section**:
  - Two-column hero: Left side features Playfair heading "Artisan Cakes Crafted For Magical Moments", subtitle, "Explore Signature Collection" CTA button, "Custom Cake Request" secondary CTA.
  - Right side features high-impact AI-generated hero cake image with floating luxury badges ("100% Fresh Daily", "4.9 ★ Rating").
- **Category Showcase**: Grid of 6 cards with image overlay, category title, and hover effect.
- **Trending Products Grid**: Grid of 4 signature cake cards with star rating, price, size pill, Quick Add button, Wishlist heart toggle.
- **Bespoke Custom Cake Banner**: Full-width split banner showcasing artisan decorating and link to custom cake request form on Contact page.
- **Why Choose Patisserie Rose**: 4 feature pillars (Freshly Baked Morning Batch, Organic Cocoa & Farm Dairy, Same-Day Delivery, 100% Eggless Options).
- **Client Testimonials**: Carousel of 3 verified customer reviews with star ratings and photos.
- **Newsletter Banner & Footer**: Email subscription box and multi-column luxury footer.

### 1.2 Shop Catalog (`shop.html`)
- **Breadcrumb & Header**: Page title "Our Cake Collection", item count indicator ("Showing 10 Cakes").
- **Search & Sort Bar**: Live search input, view toggle (Grid / List), Sort selector dropdown (Featured, Price: Low to High, Price: High to Low, Rating).
- **Sidebar Filter Column (Desktop)** / **Offcanvas Drawer (Mobile)**:
  - Filter by Category (All, Celebration, Wedding, Theme, Chocolate, Fruit)
  - Filter by Flavor (Belgian Chocolate, Red Velvet, Vanilla Bean, Salted Caramel, Mango Passion, Pistachio Rose)
  - Filter by Dietary Choice (Eggless Only toggle)
  - Filter by Price Range (Slider from ₹499 to ₹4,999 with current price display)
  - Filter by Rating (4.0+ Stars, 4.5+ Stars)
  - "Reset All Filters" button.
- **Product Card Grid**: 3-column / 4-column responsive grid displaying product cards.
- **Empty Filter State**: Clean message "No cakes match your selected filters" with a "Clear Filters" button.

### 1.3 Product Details Page (`product-details.html`)
- **Breadcrumb**: Home > Shop > Category > Product Title.
- **Product Layout**:
  - **Left Gallery Column**: Large main product image display with zoom on hover + 4 clickable thumbnail images below.
  - **Right Details Column**:
    - Category Tag & Availability Badge ("In Stock - Freshly Baked Daily")
    - Product Title & Star Rating with total review count
    - Pricing: Current Price (dynamic based on size), Original Price, Savings Tag
    - Size Selection: 4 Pill Buttons (0.5 kg, 1 kg, 2 kg, 3 kg) with dynamic price calculation
    - Dietary Selection: Radio toggle (Standard Egg / 100% Eggless +₹100)
    - Cake Inscription Message: Text field with placeholder "e.g., Happy 25th Birthday Rahul!" (40 char limit)
    - Pincode Delivery Check: Input box + "Check Availability" button -> instant validation feedback
    - Date & Time Slot Selector: Date picker + slot dropdown (Morning 9-12, Afternoon 12-4, Evening 4-9)
    - Quantity Stepper & Primary Actions: `-` / `+` stepper, "Add to Cart" button, "Buy Now" button, Wishlist heart button.
- **Tabbed Information Section**:
  - Tab 1: Description & Tasting Notes
  - Tab 2: Ingredients & Dietary Info
  - Tab 3: Delivery & Storage Care Instructions
  - Tab 4: Verified Customer Reviews (Rating summary breakdown + Add Review form)
- **Related Products Carousel**: 4 recommended cakes.

### 1.4 Cart Page (`cart.html`)
- **Progress Bar**: Step 1 Cart (Active) -> Step 2 Shipping -> Step 3 Payment.
- **Cart Table**:
  - Column 1: Product Image & Details (Title, selected size, dietary choice, cake inscription)
  - Column 2: Unit Price
  - Column 3: Quantity Stepper (`-` / `+`)
  - Column 4: Total Price
  - Column 5: Actions (Move to Wishlist, Remove Item)
- **Coupon Code Card**: Promo input box (`SWEET10` for 10% off, `PARTY20` for 20% off), Apply button, instant status alert.
- **Order Summary Sidebar**: Subtotal, Coupon Discount, Tax (5% GST), Delivery Fee (Free over ₹1,999), Grand Total, "Proceed to Checkout" CTA button.

### 1.5 Checkout Page (`checkout.html`)
- **Multi-Step Accordion / Section Form**:
  - Section 1: Customer Contact Info (Name, Email, Mobile Phone)
  - Section 2: Delivery Address (Street Address, Apartment/Suite, Pincode, City, State, Landmark)
  - Section 3: Delivery Preferences (Date, Time Slot, Gift Recipient Name & Message Card)
  - Section 4: Payment Method Selector:
    - Radio 1: UPI Instant Pay (Google Pay, PhonePe, Paytm, BHIM)
    - Radio 2: Credit / Debit Card (Visa, MasterCard, RuPay)
    - Radio 3: Net Banking (HDFC, ICICI, SBI, Axis)
    - Radio 4: Cash on Delivery (COD)
- **Order Review Sidebar**: Item summary list, delivery details badge, price breakdown, "Place Order & Pay" CTA button.
- **Order Success Modal**: Displays upon form submission with Order ID `#CK-XXXXX`, delivery details, and option to return home.

### 1.6 About Page (`about.html`)
- **Hero Banner**: "Crafting Sweeter Memories Since 2012".
- **Heritage & Philosophy**: Editorial layout detailing artisan craftsmanship.
- **Master Pastry Chefs**: Cards featuring key bakers and their signature creations.
- **Our Quality Promise**: Grid of 4 quality badges.
- **Client Testimonials & Photo Gallery**: Grid of cake celebrations.

### 1.7 Contact & Custom Request Page (`contact.html`)
- **Contact Cards**: Direct phone, WhatsApp chat link, email address, boutique hours.
- **Location Map Section**: Interactive/visual boutique address card with directions link.
- **General Contact Form**: Name, Email, Subject, Message, Submit action.
- **Bespoke Custom Cake Order Builder**: Form with Event Date, Estimated Guests, Favorite Flavor, Budget Range, Cake Inscription, Design Description, Callback Request.
- **FAQ Accordion**: 6 collapsible cards addressing common ordering questions.
