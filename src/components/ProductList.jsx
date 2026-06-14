import React from 'react';
import ProductCard from '../components/ProductCard';

// ProductList.jsx - Component to Display a List of Products
function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <h3 className="no-products-message">
        No products found. Please adjust your filters.
      </h3>
    );
  }

  return (
    <div className="products-container">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;
