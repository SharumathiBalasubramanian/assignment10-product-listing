import React from 'react';

// Navbar.jsx - Navigation Bar Component
function Navbar({ cartCount, toggleCart }) {
  return (
    <nav className="header-navbar">
      <div className="brand-logo">
        <h1>Product Store</h1>
      </div>

      {/* Cart Button */}
      <button
        className="shopping-cart-btn"
        onClick={toggleCart}
      >
        🛒 Cart
        <span className="cart-item-count">
          {cartCount}
        </span>
      </button>
    </nav>
  );
}

export default Navbar;