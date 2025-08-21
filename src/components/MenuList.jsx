import React from 'react';
import './MenuList.css';

const MenuList = ({ menuItems, addToCart }) => {
  return (
    <div className="menu-list">
      {menuItems.map(item => (
        <div key={item.id} className="menu-item">
          <div className="item-details">
            <span className="item-name">{item.name}</span>
            <span className="item-category">{item.category}</span>
          </div>
          <div className="item-actions">
            <span className="item-price">₹{item.price}</span>
            <button onClick={() => addToCart(item)} className="add-to-cart-btn">
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MenuList;