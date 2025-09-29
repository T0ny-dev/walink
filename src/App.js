import React, { useState } from 'react';
import Header from './components/Header';
import Menu from './components/Menu';
import Cart from './components/Cart';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);

  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    setShowCart(false);
    setShowOrderForm(true);
  };

  const handleOrderComplete = () => {
    setCart([]);
    setShowOrderForm(false);
    setShowCart(false);
  };

  return (
    <div className="App">
      <Header 
        cartCount={cart.length} 
        onCartClick={() => setShowCart(true)}
      />
      
      <main className="main-content">
        <Menu onAddToCart={addToCart} />
      </main>

      {showCart && (
        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onRemoveItem={removeFromCart}
          onUpdateQuantity={updateQuantity}
          onCheckout={handleCheckout}
          totalPrice={getTotalPrice()}
        />
      )}

      {showOrderForm && (
        <OrderForm
          cart={cart}
          totalPrice={getTotalPrice()}
          onClose={() => setShowOrderForm(false)}
          onOrderComplete={handleOrderComplete}
        />
      )}
      
      <Footer />
    </div>
  );
}

export default App;
