import React from 'react';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="max-w-2xl mx-auto mb-10 px-6">
      <div className="relative">
        <input
          type="text"
          placeholder="Search by author name..."
          value={searchTerm}
          onChange={onSearchChange}
          className="w-full px-6 py-4 pl-14 bg-white border-none rounded-2xl shadow-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-800 text-lg transition-all"
        />
        <svg
          className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
    </div>
  );
};

export default SearchBar;
