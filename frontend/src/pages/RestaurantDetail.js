import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MenuItem from '../components/MenuItem';
import { getMenuByRestaurant, getRestaurantById } from '../services/api';
import '../styles/RestaurantDetail.css';

const RestaurantDetail = () => {
  const { restaurantId } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const restaurantResponse = await getRestaurantById(restaurantId);
        setRestaurant(restaurantResponse.data);

        const menuResponse = await getMenuByRestaurant(restaurantId);
        setMenuItems(menuResponse.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [restaurantId]);

  if (loading) return <div><p>Loading...</p></div>;
  if (error) return <div><p>Error: {error}</p></div>;

  return (
    <div className="restaurant-detail">
      <div className="restaurant-header">
        <img src={restaurant?.image || 'https://via.placeholder.com/600'} alt={restaurant?.name} />
        <h1>{restaurant?.name}</h1>
        <p>{restaurant?.description}</p>
        <p>📍 {restaurant?.address}</p>
      </div>
      <div className="menu-items">
        <h2>Menu</h2>
        {menuItems.length === 0 ? (
          <p>No menu items available</p>
        ) : (
          <div className="items-grid">
            {menuItems.map((item) => (
              <MenuItem key={item._id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetail;
