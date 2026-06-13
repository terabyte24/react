import React from 'react';

// Modal popup showing restaurant menu items
function MenuModal({ restaurant, onClose, cart, onAddToCart, onRemoveFromCart }) {
  if (!restaurant) return null;

  // Function to check how many items of this type are in the cart
  const getItemQuantity = (itemId) => {
    const cartItem = cart.find((item) => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="menu-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal-btn" onClick={onClose}>✕</button>
        
        {/* Restaurant banner inside modal */}
        <div className="menu-restaurant-banner" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url(${restaurant.image})` }}>
          <div className="banner-details">
            <span className="banner-rating">{restaurant.rating} ★</span>
            <h1>{restaurant.name}</h1>
            <p className="banner-cuisines">{restaurant.cuisine}</p>
            <p className="banner-time-price">⏱️ {restaurant.deliveryTime} | ₹{restaurant.priceForTwo} for two</p>
          </div>
        </div>

        {/* Menu items list */}
        <div className="menu-items-container">
          <h2>Recommended Menu ({restaurant.menu.length})</h2>
          
          <div className="menu-list">
            {restaurant.menu.map((item) => {
              const qty = getItemQuantity(item.id);
              
              return (
                <div key={item.id} className="menu-item-card">
                  <div className="menu-item-info">
                    <div className="veg-indicator-row">
                      {item.isVeg ? (
                        <span className="veg-tag-icon veg">🌱 Veg</span>
                      ) : (
                        <span className="veg-tag-icon non-veg">🔺 Non-Veg</span>
                      )}
                      {item.rating && <span className="item-star-rating">⭐ {item.rating}</span>}
                    </div>
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-price">₹{item.price}</p>
                    <p className="item-description">{item.description}</p>
                  </div>
                  
                  <div className="menu-item-image-col">
                    {item.image && (
                      <img src={item.image} alt={item.name} className="menu-item-img" />
                    )}
                    
                    <div className="item-action-container">
                      {qty === 0 ? (
                        <button 
                          className="add-to-cart-btn" 
                          onClick={() => onAddToCart(item, restaurant.name)}
                        >
                          ADD
                        </button>
                      ) : (
                        <div className="qty-controller">
                          <button onClick={() => onRemoveFromCart(item.id)}>-</button>
                          <span>{qty}</span>
                          <button onClick={() => onAddToCart(item, restaurant.name)}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MenuModal;
