import React from 'react';
import { FaShoppingCart, FaTimes, FaMinus, FaPlus, FaTrash } from 'react-icons/fa';
import './Cart.css';

const Cart = ({ cart, onClose, onRemoveItem, onUpdateQuantity, onCheckout, totalPrice }) => {
  const formatPrice = (price) => {
    return `₡${price.toLocaleString()}`;
  };

  return (
    <div className="cart-overlay">
      <div className="cart-container slide-in">
        <div className="cart-header">
          <h2 className="cart-title">Tu Carrito</h2>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        
        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <FaShoppingCart />
              </div>
              <p className="empty-cart-text">Tu carrito está vacío</p>
              <p className="empty-cart-subtext">Agrega algunos productos deliciosos</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <div className="item-icon">{item.image}</div>
                      <div className="item-details">
                        <h4 className="item-name">{item.name}</h4>
                        <p className="item-price">{formatPrice(item.price)}</p>
                      </div>
                    </div>
                    
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      >
                        <FaMinus />
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      >
                        <FaPlus />
                      </button>
                    </div>
                    
                    <div className="item-total">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                    
                    <button 
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                      title="Eliminar del carrito"
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="cart-summary">
                <div className="total-section">
                  <div className="total-line">
                    <span className="total-label">Total:</span>
                    <span className="total-amount">{formatPrice(totalPrice)}</span>
                  </div>
                </div>
                
                <button 
                  className="checkout-btn"
                  onClick={onCheckout}
                >
                  Proceder al Pedido
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
