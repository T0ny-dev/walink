import React from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import './Header.css';

const Header = ({ cartCount, onCartClick }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-container">
            <img src="/logo.jpeg" alt="Amor Casero" className="logo-image" />
            <h1 className="logo-text">AMOR CASERO</h1>
          </div>
        </div>
        
        <div className="header-actions">
          <button 
            className="cart-button"
            onClick={onCartClick}
            aria-label="Ver carrito"
          >
            <FaShoppingCart className="cart-icon" />
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
