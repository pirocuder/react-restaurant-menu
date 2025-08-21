import React, { useState } from 'react';
import './App.css';
import MenuList from './components/MenuList';
import OrderCart from './components/OrderCart';
import CategoryFilter from './components/CategoryFilter';

// This is our Mock Backend Data
const menuData = [
  { id: 1, name: 'Paneer Tikka', category: 'Appetizer', price: 250 },
  { id: 2, name: 'Vegetable Biryani', category: 'Main Course', price: 350 },
  { id: 3, name: 'Dal Makhani', category: 'Main Course', price: 300 },
  { id: 4, name: 'Gulab Jamun', category: 'Dessert', price: 150 },
  { id: 5, name: 'Spring Rolls', category: 'Appetizer', price: 220 },
  { id: 6, name: 'Butter Naan', category: 'Breads', price: 60 },
  { id: 7, name: 'Chocolate Lava Cake', category: 'Dessert', price: 180 },
  { id: 8, name: 'Kadai Paneer', category: 'Main Course', price: 320 },
];

const categories = ['All', ...new Set(menuData.map(item => item.category))];

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');

  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  const filteredMenu = activeCategory === 'All'
    ? menuData
    : menuData.filter(item => item.category === activeCategory);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Restaurant Digital Menu</h1>
      </header>
      <main className="main-content">
        <div className="menu-section">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
          <MenuList menuItems={filteredMenu} addToCart={addToCart} />
        </div>
        <div className="cart-section">
          <OrderCart cartItems={cartItems} />
        </div>
      </main>
    </div>
  );
}

export default App;