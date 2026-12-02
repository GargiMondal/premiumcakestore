/**
 * CAKE ECOMMERCE - Products Master Catalog (@cake-js)
 * High luxury patisserie cake database
 */

const PRODUCTS = [
  {
    id: 1,
    name: "Royal Dark Chocolate Truffle Cake",
    category: "chocolate",
    categoryLabel: "Chocolate Indulgence",
    flavor: "Belgian Dark Chocolate",
    price: 1499,
    originalPrice: 1799,
    rating: 4.9,
    reviewCount: 142,
    egglessAvailable: true,
    egglessSurcharge: 100,
    isTrending: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: [
      { label: "0.5 kg", weight: "0.5kg", priceMultiplier: 0.65 },
      { label: "1 kg", weight: "1.0kg", priceMultiplier: 1.0 },
      { label: "2 kg", weight: "2.0kg", priceMultiplier: 1.9 },
      { label: "3 kg", weight: "3.0kg", priceMultiplier: 2.7 }
    ],
    description: "Indulge in layers of moist dark chocolate sponge filled with velvety 70% Belgian chocolate ganache and finished with a silky mirror glaze and handmade chocolate curls.",
    ingredients: "Organic Belgian Cocoa, 70% Dark Chocolate, Fresh Farm Dairy Cream, Cane Sugar, Pastry Flour, Vanilla Extract.",
    storageCare: "Store refrigerated at 4°C - 8°C. Best enjoyed within 48 hours of delivery. Serve slightly chilled.",
    tags: ["Chocolate", "Bestseller", "Eggless Option", "Celebration"]
  },
  {
    id: 2,
    name: "Red Velvet Royale Sponge Cake",
    category: "celebration",
    categoryLabel: "Celebration Cakes",
    flavor: "Red Velvet & Vanilla",
    price: 1299,
    originalPrice: 1499,
    rating: 4.8,
    reviewCount: 98,
    egglessAvailable: true,
    egglessSurcharge: 100,
    isTrending: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: [
      { label: "0.5 kg", weight: "0.5kg", priceMultiplier: 0.65 },
      { label: "1 kg", weight: "1.0kg", priceMultiplier: 1.0 },
      { label: "2 kg", weight: "2.0kg", priceMultiplier: 1.9 },
      { label: "3 kg", weight: "3.0kg", priceMultiplier: 2.7 }
    ],
    description: "Classic ruby red cocoa sponge layers infused with subtle buttermilk tang, layered generously with Madagascar vanilla bean cream cheese frosting.",
    ingredients: "Cocoa Powder, Organic Buttermilk, Cream Cheese, Madagascar Vanilla, Wheat Flour, Pure Butter.",
    storageCare: "Keep cold in refrigerator. Keep away from direct sunlight.",
    tags: ["Red Velvet", "Anniversary", "Eggless Option", "Popular"]
  },
  {
    id: 3,
    name: "Fresh Strawberry & Berry Cream Cake",
    category: "fruit",
    categoryLabel: "Fresh Fruit & Cheesecakes",
    flavor: "Fresh Fruit & Berry",
    price: 1399,
    originalPrice: 1599,
    rating: 4.9,
    reviewCount: 115,
    egglessAvailable: true,
    egglessSurcharge: 100,
    isTrending: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: [
      { label: "0.5 kg", weight: "0.5kg", priceMultiplier: 0.65 },
      { label: "1 kg", weight: "1.0kg", priceMultiplier: 1.0 },
      { label: "2 kg", weight: "2.0kg", priceMultiplier: 1.9 },
      { label: "3 kg", weight: "3.0kg", priceMultiplier: 2.7 }
    ],
    description: "Light chiffon sponge soaked in wild berry compote, filled with hand-whipped cream and overflowing with fresh strawberries and raspberries.",
    ingredients: "Fresh Strawberries, Wild Berry Coulis, Light Chiffon Sponge, Heavy Cream, Mint.",
    storageCare: "Consume fresh within 24 hours of delivery. Keep refrigerated.",
    tags: ["Fresh Fruit", "Berry", "Summer Special"]
  },
  {
    id: 4,
    name: "Grand Tiered White Rose Wedding Cake",
    category: "wedding",
    categoryLabel: "Wedding & Anniversary",
    flavor: "Vanilla Bean & Almond",
    price: 3499,
    originalPrice: 3999,
    rating: 5.0,
    reviewCount: 54,
    egglessAvailable: true,
    egglessSurcharge: 100,
    isTrending: false,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: [
      { label: "1 kg", weight: "1.0kg", priceMultiplier: 1.0 },
      { label: "2 kg", weight: "2.0kg", priceMultiplier: 1.85 },
      { label: "3 kg", weight: "3.0kg", priceMultiplier: 2.6 }
    ],
    description: "An elegant 3-tier masterpiece coated in smooth ivory fondant, hand-decorated with edible sugar roses, gold leaf trimmings, and subtle almond praline layers.",
    ingredients: "Almond Praline, Vanilla Bean Buttercream, White Fondant, Edible Gold Leaf.",
    storageCare: "Store in a cool air-conditioned environment (18°C - 20°C). Do not freeze.",
    tags: ["Wedding", "Luxury Tiered", "Customizable"]
  },
  {
    id: 5,
    name: "Alphonso Mango Passionfruit Delight",
    category: "fruit",
    categoryLabel: "Fresh Fruit & Cheesecakes",
    flavor: "Mango Passion",
    price: 1349,
    originalPrice: 1549,
    rating: 4.7,
    reviewCount: 76,
    egglessAvailable: true,
    egglessSurcharge: 100,
    isTrending: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: [
      { label: "0.5 kg", weight: "0.5kg", priceMultiplier: 0.65 },
      { label: "1 kg", weight: "1.0kg", priceMultiplier: 1.0 },
      { label: "2 kg", weight: "2.0kg", priceMultiplier: 1.9 }
    ],
    description: "Sun-ripened Alphonso mango pulp layered with tart passionfruit glaze and light vanilla sponge, topped with fresh mango cubes.",
    ingredients: "Fresh Alphonso Mangoes, Passionfruit Curd, Whipped Cream, Chiffon Cake Base.",
    storageCare: "Refrigerate immediately. Enjoy cold.",
    tags: ["Mango", "Seasonal", "Fruit"]
  },
  {
    id: 6,
    name: "Lotus Biscoff Caramel Crunch Cake",
    category: "theme",
    categoryLabel: "Theme & Kids Cakes",
    flavor: "Salted Caramel",
    price: 1599,
    originalPrice: 1899,
    rating: 4.9,
    reviewCount: 168,
    egglessAvailable: true,
    egglessSurcharge: 100,
    isTrending: true,
    isBestseller: true,
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: [
      { label: "0.5 kg", weight: "0.5kg", priceMultiplier: 0.65 },
      { label: "1 kg", weight: "1.0kg", priceMultiplier: 1.0 },
      { label: "2 kg", weight: "2.0kg", priceMultiplier: 1.9 },
      { label: "3 kg", weight: "3.0kg", priceMultiplier: 2.7 }
    ],
    description: "Layers of spiced brown sugar cake filled with smooth Lotus Biscoff spread, crushed Biscoff biscuit crumble, and salted caramel drizzle.",
    ingredients: "Original Lotus Biscoff Spread, Biscoff Biscuits, Salted Caramel, Brown Sugar Sponge.",
    storageCare: "Store in refrigerator. Bring to room temp 10 mins before eating.",
    tags: ["Biscoff", "Caramel", "Trending"]
  },
  {
    id: 7,
    name: "Persian Pistachio & Rosewater Cake",
    category: "celebration",
    categoryLabel: "Celebration Cakes",
    flavor: "Pistachio Rose",
    price: 1699,
    originalPrice: 1999,
    rating: 4.9,
    reviewCount: 62,
    egglessAvailable: true,
    egglessSurcharge: 100,
    isTrending: false,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: [
      { label: "0.5 kg", weight: "0.5kg", priceMultiplier: 0.65 },
      { label: "1 kg", weight: "1.0kg", priceMultiplier: 1.0 },
      { label: "2 kg", weight: "2.0kg", priceMultiplier: 1.9 }
    ],
    description: "Aromatic crushed pistachio cake infused with organic Iranian rosewater, frosted with white chocolate rose whip and garnished with edible rose petals.",
    ingredients: "Crushed Iranian Pistachios, Organic Rosewater, Cardamom, White Chocolate.",
    storageCare: "Keep refrigerated. Serve cold.",
    tags: ["Pistachio", "Rose", "Artisan"]
  },
  {
    id: 8,
    name: "Unicorn Fantasy Pastel Theme Cake",
    category: "theme",
    categoryLabel: "Theme & Kids Cakes",
    flavor: "Vanilla Bean",
    price: 1799,
    originalPrice: 2099,
    rating: 4.8,
    reviewCount: 88,
    egglessAvailable: true,
    egglessSurcharge: 100,
    isTrending: true,
    isBestseller: false,
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: [
      { label: "1 kg", weight: "1.0kg", priceMultiplier: 1.0 },
      { label: "2 kg", weight: "2.0kg", priceMultiplier: 1.85 },
      { label: "3 kg", weight: "3.0kg", priceMultiplier: 2.6 }
    ],
    description: "Whimsical pastel rainbow vanilla sponge cake decorated with handcrafted fondant unicorn horn, ears, and soft buttercream rosettes.",
    ingredients: "Pastel Buttercream, Rainbow Vanilla Sponge, Fondant Accents.",
    storageCare: "Store refrigerated. Handle with care during transit.",
    tags: ["Kids", "Theme", "Birthday", "Unicorn"]
  }
];

if (typeof window !== 'undefined') {
  window.PRODUCTS = PRODUCTS;
}
