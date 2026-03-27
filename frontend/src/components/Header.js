import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

const Header = ({ user }) => {
  return (
    <header className="header">
      <div className="header-container">
        <h1>🍔 Food Ordering App</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          {user ? (
            <>
              <Link to="/orders">My Orders</Link>
              <span>Welcome, {user.name}</span>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
