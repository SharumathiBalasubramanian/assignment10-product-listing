import React from 'react';

// FilterSort.jsx - Component for Filtering and Sorting Products
function FilterSort({ category, onCategoryChange, sort, onSortChange }) {
  const resetFilters = () => {
    onCategoryChange('all');
    onSortChange('default');
  };

  return (
    <div className="product-controls">
      {/* Category Filter */}
      <select
        className="category-select"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="all">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Furniture">Furniture</option>
        <option value="Sports">Sports</option>
        <option value="Accessories">Accessories</option>
      </select>

      {/* Sorting Options */}
      <select
        className="sort-select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="default">Sort By</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="name-desc">Name: Z to A</option>
      </select>

      {/* Reset Button */}
      <button
        className="reset-filter-btn"
        onClick={resetFilters}
      >
        Reset
      </button>
    </div>
  );
}

export default FilterSort;