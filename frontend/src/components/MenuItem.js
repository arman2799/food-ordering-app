import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import '../styles/MenuItem.css';

const MenuItem = ({ item }) => {
  const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart({ ...item, quantity });
    setQuantity(1);
  };

  return (
    <div className="menu-item">
      <img src={item.image || 'https://via.placeholder.com/200'} alt={item.name} />
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <p className="price">${item.price}</p>
      <div className="item-actions">
        <input 
          type="number" 
          min="1" 
          value={quantity} 
          onChange={(e) => setQuantity(parseInt(e.target.value))}
        />
        <button onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </div>
  );
};

export default MenuItem;
