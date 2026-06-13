import React from 'react';

// Card showing restaurant info, clicking it opens the menu
function RestaurantCard({ restaurant, onClick }) {
  // Destructuring props
  const { name, cuisine, rating, deliveryTime, priceForTwo, image } = restaurant;

  // Get CSS class based on rating value
  const getRatingClass = (rate) => {
    if (rate >= 4.3) return 'rating-high';
    if (rate >= 4.0) return 'rating-medium';
    return 'rating-average';
  };

  return (
    <div className="restaurant-card" onClick={onClick}>
      <div className="card-image-container">
        <img src={image} alt={name} className="card-image" />
        <span className="delivery-tag">{deliveryTime}</span>
      </div>
      <div className="card-details">
        <div className="card-header-row">
          <h3 className="restaurant-name">{name}</h3>
          <span className={`restaurant-rating ${getRatingClass(rating)}`}>
            {rating} ★
          </span>
        </div>
        <div className="card-info-row">
          <p className="restaurant-cuisine">{cuisine}</p>
          <p className="restaurant-price">₹{priceForTwo} for two</p>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;
