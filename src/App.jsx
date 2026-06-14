import React, { useState } from 'react';
import { productData } from './data/products';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import FilterSort from './components/FilterSort';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import'./styles/App.css'

function App() {
  // State Management
  const [products] = useState(productData);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');
  const [showCart, setShowCart] = useState(false);

  // Add Product to Cart
  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  // Remove Product from Cart
  const handleRemoveFromCart = (productId) => {
    const updatedCart = cart.filter(
      (item) => item.id !== productId
    );
    setCart(updatedCart);
  };

  // Filter Products
  let processedProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sort Products
  if (sortOrder === 'price-asc') {
    processedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'price-desc') {
    processedProducts.sort((a, b) => b.price - a.price);
  } else if (sortOrder === 'name-asc') {
    processedProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  } else if (sortOrder === 'name-desc') {
    processedProducts.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  return (
    <div className="shopping-app">
      <Navbar
        cartCount={cart.length}
        toggleCart={() => setShowCart(!showCart)}
      />

      {showCart ? (
        <Cart
          cartItems={cart}
          onRemove={handleRemoveFromCart}
        />
      ) : (
        <main className="main-content">
          <div className="filter-section">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />

            <FilterSort
              category={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sort={sortOrder}
              onSortChange={setSortOrder}
            />
          </div>

          <ProductList
            products={processedProducts}
            onAddToCart={handleAddToCart}
          />
        </main>
      )}
    </div>
  );
}

export default App;