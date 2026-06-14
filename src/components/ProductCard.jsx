import React from 'react';

// ProductCard.jsx - Component to Display Individual Product Details
function ProductCard({ product, onAddToCart }) {
  return (
    <div className="item-card">
      {/* Product Image */}
      <div className="item-image">{product.image}</div>

      {/* Product Name */}
      <h3>{product.name}</h3>

      {/* Product Category */}
      <p className="item-category">{product.category}</p>

      {/* Product Description */}
      <p className="item-description">{product.description}</p>

      {/* Product Price */}
      <p className="item-price">
        ${product.price.toFixed(2)}
      </p>

      {/* Add to Cart Button */}
      <button
        className="add-cart-btn"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;