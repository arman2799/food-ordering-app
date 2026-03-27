import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import '../styles/Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return <div className="cart"><p>Your cart is empty</p></div>;
  }

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      {cart.map((item) => (
        <div key={item._id} className="cart-item">
          <h4>{item.name}</h4>
          <p>${item.price}</p>
          <input 
            type="number" 
            min="1" 
            value={item.quantity}
            onChange={(e) => updateQuantity(item._id, parseInt(e.target.value))}
          />
          <button onClick={() => removeFromCart(item._id)}>Remove</button>
        </div>
      ))}
      <div className="cart-total">
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
      </div>
    </div>
  );
};

export default Cart;
