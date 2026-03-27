import React, { useEffect, useState } from 'react';
import { getUserOrders } from '../services/api';
import '../styles/Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) return;
        
        const response = await getUserOrders(userId);
        setOrders(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <div className="orders"><p>Loading orders...</p></div>;
  if (error) return <div className="orders"><p>Error: {error}</p></div>;

  return (
    <div className="orders">
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <h3>Order #{order._id.slice(-6)}</h3>
              <p>Restaurant: {order.restaurantId?.name}</p>
              <p>Status: <strong className={`status-${order.status.toLowerCase()}`}>{order.status}</strong></p>
              <p>Total: ${order.totalPrice.toFixed(2)}</p>
              <p>Delivery: {order.deliveryAddress}</p>
              <p>Items: {order.items.length}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
