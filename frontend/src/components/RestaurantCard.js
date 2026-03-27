import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/RestaurantCard.css';

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurant/${restaurant._id}`} className="restaurant-card-link">
      <div className="restaurant-card">
        <img src={restaurant.image || 'https://via.placeholder.com/300'} alt={restaurant.name} />
        <div className="restaurant-info">
          <h3>{restaurant.name}</h3>
          <p>{restaurant.cuisineType}</p>
          <p className="address">{restaurant.address}</p>
          <div className="restaurant-meta">
            <span className="rating">⭐ {restaurant.rating}</span>
            <span className={`status ${restaurant.isOpen ? 'open' : 'closed'}`}>
              {restaurant.isOpen ? 'Open' : 'Closed'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
