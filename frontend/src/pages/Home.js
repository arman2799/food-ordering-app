import React, { useEffect, useState } from 'react';
import RestaurantCard from '../components/RestaurantCard';
import { getRestaurants } from '../services/api';
import '../styles/Home.css';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await getRestaurants();
        setRestaurants(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  if (loading) return <div className="home"><p>Loading restaurants...</p></div>;
  if (error) return <div className="home"><p>Error: {error}</p></div>;

  return (
    <div className="home">
      <h1>Available Restaurants</h1>
      <div className="restaurants-grid">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant._id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Home;
