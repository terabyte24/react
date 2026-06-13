import React from 'react';
import RestaurantCard from './RestaurantCard';

function RestaurantList({ restaurants, onSelectRestaurant, activeFilter, setActiveFilter }) {
  // Simple buttons to select filters
  return (
    <div className="restaurant-list-section">
      <div className="filter-bar">
        <h2>Popular restaurants in your area</h2>
        <div className="filters-container">
          <button 
            className={`filter-chip ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-chip ${activeFilter === 'rating' ? 'active' : ''}`}
            onClick={() => setActiveFilter('rating')}
          >
            Rating 4.0+ ⭐
          </button>
          <button 
            className={`filter-chip ${activeFilter === 'veg' ? 'active' : ''}`}
            onClick={() => setActiveFilter('veg')}
          >
            Pure Veg 🌱
          </button>
          <button 
            className={`filter-chip ${activeFilter === 'fast' ? 'active' : ''}`}
            onClick={() => setActiveFilter('fast')}
          >
            Fast Delivery ⚡
          </button>
        </div>
      </div>

      {restaurants.length === 0 ? (
        <div className="no-results">
          <h3>Oops! No restaurants found matching your search.</h3>
          <p>Try searching for another dish, cuisine, or restaurant.</p>
        </div>
      ) : (
        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <RestaurantCard 
              key={restaurant.id} 
              restaurant={restaurant} 
              onClick={() => onSelectRestaurant(restaurant)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default RestaurantList;
