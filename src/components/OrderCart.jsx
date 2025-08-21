import React from 'react';
import './OrderCart.css';

const OrderCart = ({ cartItems }) => {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="order-cart">
      <h2 className="cart-title">Current Order</h2>
      {cartItems.length === 0 ? (
        <p className="cart-empty-message">Your cart is empty.</p>
      ) : (
        <ul className="cart-items-list">
          {cartItems.map((item, index) => (
            <li key={index} className="cart-item">
              <span className="cart-item-name">{item.name}</span>
              <span className="cart-item-price">₹{item.price}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="cart-total">
        <strong>Total:</strong>
        <span>₹{totalPrice}</span>
      </div>
    </div>
  );
};

export default OrderCart;