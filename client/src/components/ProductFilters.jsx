import { useState } from 'react';
import { FaFilter } from 'react-icons/fa';

export const ProductFilters = ({ onFilterChange }) => {
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState([0, 500]);

  const handleFilterChange = () => {
    onFilterChange({
      category,
      search,
      priceRange
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <FaFilter />
        <h3 className="text-lg font-semibold">Filters</h3>
      </div>

      <div className="space-y-4">
        {/* Search */}
        <div>
          <label className="text-sm font-medium">Search</label>
          <input
            type="text"
            placeholder="Search dresses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input text-sm mt-1"
          />
        </div>

        {/* Category */}
        <div>
          <label className="text-sm font-medium">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input text-sm mt-1"
          >
            <option value="">All Categories</option>
            <option value="Women">Women</option>
            <option value="Men">Men</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="text-sm font-medium">
            Price Range: ${priceRange[0]} - ${priceRange[1]}
          </label>
          <div className="flex gap-2 mt-2">
            <input
              type="range"
              min="0"
              max="500"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
              className="w-full"
            />
            <input
              type="range"
              min="0"
              max="500"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full"
            />
          </div>
        </div>

        <button
          onClick={handleFilterChange}
          className="btn btn-primary w-full"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};
