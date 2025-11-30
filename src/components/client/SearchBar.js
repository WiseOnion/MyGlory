import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';

const SearchBar = ({ 
  initialQuery = '', 
  initialLocation = '',
  onSearch,
  showLocation = true,
  className = '',
  inline = false 
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);

  const handleSearch = () => {
    const searchParams = new URLSearchParams();
    if (query.trim()) searchParams.append('q', query.trim());
    if (location.trim()) searchParams.append('location', location.trim());
    
    const queryString = searchParams.toString();
    const searchUrl = `/search${queryString ? `?${queryString}` : ''}`;
    
    if (onSearch) {
      onSearch({ query, location });
    } else {
      navigate(searchUrl);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  if (inline) {
    return (
      <div className={`flex gap-3 ${className}`}>
        <div className="flex-1 flex items-center gap-2 bg-white rounded-lg px-4 py-3">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search braids, silk press, locs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400"
          />
        </div>
        {showLocation && (
          <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-3 min-w-fit">
            <MapPin className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Location"
              className="w-32 bg-transparent outline-none text-gray-900"
            />
          </div>
        )}
        <button
          onClick={handleSearch}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          Search
        </button>
      </div>
    );
  }

  return (
    <div className={`bg-gray-50 rounded-xl p-4 ${className}`}>
      <div className="flex gap-3">
        <div className="flex-1 flex items-center gap-2 bg-white rounded-lg px-4 py-3">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search braids, silk press, locs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400"
          />
        </div>
        {showLocation && (
          <div className="flex items-center gap-2 bg-white rounded-lg px-4 py-3 min-w-fit">
            <MapPin className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Location"
              className="w-32 bg-transparent outline-none text-gray-900"
            />
          </div>
        )}
        <button
          onClick={handleSearch}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchBar;