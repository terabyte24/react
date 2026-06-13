import React from 'react';

// Header component - has the logo, search bar, and cart button
function Header(props) {
  // We pass search query and cart count from App.js using props
  const { searchQuery, setSearchQuery, cartCount, onCartClick } = props;

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => window.location.reload()}>
          <span className="logo-red">Tiffin</span>
          <span className="logo-sub">Tap</span>
        </div>
        
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input 
            type="text" 
            placeholder="Search for restaurant, cuisine or a dish..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button className="cart-btn" onClick={onCartClick}>
          <span className="cart-icon">🛒</span>
          <span className="cart-text">Cart</span>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}

export default Header;
