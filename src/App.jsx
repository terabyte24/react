import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import RestaurantList from './components/RestaurantList';
import MenuModal from './components/MenuModal';
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import { RESTAURANTS_DATA } from './restaurants';
import './App.css';

function App() {
  // --- STATE VARIABLES ---
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // We load cart from localStorage so it stays on refresh!
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('tiffintap_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem('tiffintap_cart', JSON.stringify(cart));
  }, [cart]);

  // --- HANDLER FUNCTIONS ---

  // Add item to cart
  const handleAddToCart = (item, restaurantName) => {
    // Check if item already exists in cart
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      // If it exists, map and increase quantity by 1
      const updatedCart = cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
      setCart(updatedCart);
    } else {
      // If new item, add to array with quantity 1
      const newItem = {
        id: item.id,
        name: item.name,
        price: item.price,
        isVeg: item.isVeg,
        restaurantName: restaurantName,
        quantity: 1
      };
      setCart([...cart, newItem]);
    }
  };

  // Remove or decrement item in cart
  const handleRemoveFromCart = (itemId) => {
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem && existingItem.quantity > 1) {
      // Decrement quantity by 1
      const updatedCart = cart.map(cartItem => 
        cartItem.id === itemId 
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      );
      setCart(updatedCart);
    } else {
      // Remove item entirely from array
      const filteredCart = cart.filter(cartItem => cartItem.id !== itemId);
      setCart(filteredCart);
    }
  };

  // Clear cart (runs after placing order)
  const handleClearCart = () => {
    setCart([]);
  };

  // --- FILTERING LOGIC ---
  const filteredRestaurants = RESTAURANTS_DATA.filter((restaurant) => {
    // 1. Filter by Search Query (checks restaurant name, cuisines, or even menu item names)
    const matchesSearch = 
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.menu.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    // 2. Filter by Active Filter Chip
    if (activeFilter === 'rating') {
      return restaurant.rating >= 4.0;
    }
    if (activeFilter === 'veg') {
      return restaurant.isVeg === true;
    }
    if (activeFilter === 'fast') {
      // Extract number from delivery time, e.g., "15-20 min" -> 15
      const deliveryNum = parseInt(restaurant.deliveryTime);
      return deliveryNum <= 25;
    }

    return true; // if 'all' or default
  });

  // Total items in cart
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Header component */}
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      {/* Main Promo Banner */}
      <div className="promo-banner">
        <div className="promo-overlay"></div>
        <div className="promo-content">
          <h1>Discover the Best Food & Drinks</h1>
          <p>Order from your favorite local restaurants and track your delivery live!</p>
        </div>
      </div>

      {/* Restaurants grid list */}
      <main className="main-content">
        <RestaurantList 
          restaurants={filteredRestaurants} 
          onSelectRestaurant={(restaurant) => setSelectedRestaurant(restaurant)}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Restaurant Menu Modal (opens when a restaurant card is clicked) */}
      {selectedRestaurant && (
        <MenuModal 
          restaurant={selectedRestaurant}
          onClose={() => setSelectedRestaurant(null)}
          cart={cart}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
        />
      )}

      {/* Cart Modal (opens when cart button is clicked) */}
      {isCartOpen && (
        <CartModal 
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          onClearCart={handleClearCart}
        />
      )}
    </div>
  );
}

export default App;
