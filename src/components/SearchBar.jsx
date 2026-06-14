import React from 'react';
function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-container">
      <input
        className="search-input"
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;