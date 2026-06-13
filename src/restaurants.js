export const RESTAURANTS_DATA = [
  {
    id: 1,
    name: "The Grand Biryani",
    cuisine: "Biryani, North Indian, Kebab",
    rating: 4.4,
    deliveryTime: "25-30 min",
    priceForTwo: 400,
    isVeg: false,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60",
    menu: [
      { id: 101, name: "Chicken Dum Biryani", price: 280, isVeg: false, rating: 4.6, description: "Slow-cooked aromatic basmati rice layered with marinated chicken, served with raita.", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&auto=format&fit=crop&q=60" },
      { id: 102, name: "Paneer Tikka Biryani", price: 240, isVeg: true, rating: 4.2, description: "Fragrant rice cooked with spiced cottage cheese cubes.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&auto=format&fit=crop&q=60" },
      { id: 103, name: "Chicken Seekh Kebab", price: 210, isVeg: false, rating: 4.5, description: "Skewered minced chicken blended with spices, grilled over charcoal.", image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=300&auto=format&fit=crop&q=60" }
    ]
  },
  {
    id: 2,
    name: "Burger Spot & Shakes",
    cuisine: "Burgers, Fast Food, Beverages",
    rating: 4.2,
    deliveryTime: "15-20 min",
    priceForTwo: 300,
    isVeg: true,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60",
    menu: [
      { id: 201, name: "Classic Cheese Burger", price: 120, isVeg: true, rating: 4.3, description: "Crispy veg patty with cheese slice, onion, tomato, and signature burger sauce.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&auto=format&fit=crop&q=60" },
      { id: 202, name: "Spicy Chicken Burger", price: 160, isVeg: false, rating: 4.5, description: "Zesty crispy chicken breast filet topped with spicy mayo and lettuce.", image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=300&auto=format&fit=crop&q=60" },
      { id: 203, name: "Choco Lava Cake", price: 90, isVeg: true, rating: 4.7, description: "Warm chocolate cake with a gooey, molten chocolate center.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&auto=format&fit=crop&q=60" },
      { id: 204, name: "Oreo Milkshake", price: 110, isVeg: true, rating: 4.1, description: "Thick creamy vanilla ice cream blended with Oreo cookies and milk.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&auto=format&fit=crop&q=60" }
    ]
  },
  {
    id: 3,
    name: "La Piazza Italiano",
    cuisine: "Pizza, Pasta, Italian",
    rating: 4.5,
    deliveryTime: "30-35 min",
    priceForTwo: 600,
    isVeg: true,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60",
    menu: [
      { id: 301, name: "Margherita Pizza", price: 299, isVeg: true, rating: 4.6, description: "Classic pizza with fresh mozzarella, basil leaves, and tomato sauce.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&auto=format&fit=crop&q=60" },
      { id: 302, name: "Alfredo Pasta (Veg)", price: 250, isVeg: true, rating: 4.3, description: "Penne pasta tossed in a rich, creamy white sauce with broccoli and mushrooms.", image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=300&auto=format&fit=crop&q=60" },
      { id: 303, name: "Garlic Bread with Cheese", price: 150, isVeg: true, rating: 4.4, description: "Toasted garlic bread slices topped with melted mozzarella cheese.", image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=300&auto=format&fit=crop&q=60" }
    ]
  },
  {
    id: 4,
    name: "Golden Dragon Chinese",
    cuisine: "Chinese, Noodles, Momos",
    rating: 3.9,
    deliveryTime: "20-25 min",
    priceForTwo: 350,
    isVeg: false,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=60",
    menu: [
      { id: 401, name: "Veg Schezwan Noodles", price: 170, isVeg: true, rating: 4.1, description: "Spicy and tangy stir-fried noodles tossed with seasonal vegetables.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&auto=format&fit=crop&q=60" },
      { id: 402, name: "Chicken Fried Rice", price: 190, isVeg: false, rating: 4.2, description: "Classic fried rice tossed with eggs, chicken bits, and green onions.", image: "https://images.unsplash.com/photo-1603133872878-685f5888c3c1?w=300&auto=format&fit=crop&q=60" },
      { id: 403, name: "Pan Fried Chicken Momos", price: 180, isVeg: false, rating: 4.5, description: "Stuffed chicken dumplings fried on one side, served with spicy red sauce.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300&auto=format&fit=crop&q=60" }
    ]
  },
  {
    id: 5,
    name: "Sweet Delights & Waffles",
    cuisine: "Desserts, Bakery, Ice Cream",
    rating: 4.6,
    deliveryTime: "15-20 min",
    priceForTwo: 250,
    isVeg: true,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&auto=format&fit=crop&q=60",
    menu: [
      { id: 501, name: "Belgian Waffle (Nutella)", price: 180, isVeg: true, rating: 4.7, description: "Freshly baked warm waffle smothered with Nutella spread and chocolate chips.", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300&auto=format&fit=crop&q=60" },
      { id: 502, name: "Red Velvet Waffle", price: 190, isVeg: true, rating: 4.5, description: "Red velvet waffle drizzled with melted white chocolate and cream cheese.", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=300&auto=format&fit=crop&q=60" },
      { id: 503, name: "Double Chocolate Brownie", price: 120, isVeg: true, rating: 4.4, description: "Rich and fudgy chocolate brownie with chocolate sauce.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&auto=format&fit=crop&q=60" }
    ]
  },
  {
    id: 6,
    name: "The Salad Bowl",
    cuisine: "Healthy Food, Salads, Juices",
    rating: 4.1,
    deliveryTime: "25-30 min",
    priceForTwo: 450,
    isVeg: true,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60",
    menu: [
      { id: 601, name: "Avocado Quinoa Salad", price: 290, isVeg: true, rating: 4.3, description: "Fresh salad greens with avocado, quinoa, tomatoes, cucumbers and lemon vinaigrette.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&auto=format&fit=crop&q=60" },
      { id: 602, name: "Greek Salad", price: 230, isVeg: true, rating: 4.0, description: "Crisp cucumbers, tomatoes, red onions, olives, and feta cheese in olive oil.", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&auto=format&fit=crop&q=60" },
      { id: 603, name: "Fresh Watermelon Juice", price: 120, isVeg: true, rating: 4.2, description: "100% natural, cold-pressed fresh watermelon juice, sugar-free.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=300&auto=format&fit=crop&q=60" }
    ]
  }
];
