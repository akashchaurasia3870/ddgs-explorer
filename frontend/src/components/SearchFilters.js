import React, { useState } from 'react';
import { FiSearch, FiChevronDown, FiDownload } from 'react-icons/fi';
import { HiOutlineDocumentText, HiOutlineNewspaper } from 'react-icons/hi';
import { BsImage, BsCameraVideo } from 'react-icons/bs';

const SearchFilters = ({ 
  searchType, 
  setSearchType, 
  keywords, 
  setKeywords, 
  maxResults, 
  setMaxResults, 
  download, 
  setDownload, 
  onSearch, 
  loading,
  filters,
  setFilters,
  gridCols,
  setGridCols
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  const searchTypes = [
    { type: 'text', icon: HiOutlineDocumentText, label: 'Text' },
    { type: 'images', icon: BsImage, label: 'Images' },
    { type: 'videos', icon: BsCameraVideo, label: 'Videos' },
    { type: 'news', icon: HiOutlineNewspaper, label: 'News' }
  ];

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="w-screen bg-white/5 backdrop-blur-xl border-b border-white/10 px-4 py-2">
      {/* Main Search Row */}
      <div className="flex items-center gap-2 text-xs">
        {/* Search Types */}
        <div className="flex gap-1">
          {searchTypes.map(({ type, icon: Icon, label }) => (
            <button
              key={type}
              onClick={() => setSearchType(type)}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-all ${
                searchType === type
                  ? 'bg-cyan-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <Icon className="w-3 h-3" />
              {label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="flex-1 relative max-w-md">
          <FiSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3" />
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder={`Search ${searchType}...`}
            className="w-full pl-6 pr-2 py-1 bg-white/10 border border-white/20 rounded text-white text-xs placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-cyan-500"
          />
        </div>

        {/* Quick Filters */}
        <select
          value={maxResults}
          onChange={(e) => setMaxResults(parseInt(e.target.value))}
          className="px-1 py-1 bg-white/10 border border-white/20 rounded text-white text-xs focus:outline-none"
        >
          <option value={5} className="bg-gray-800">5</option>
          <option value={10} className="bg-gray-800">10</option>
          <option value={20} className="bg-gray-800">20</option>
          <option value={50} className="bg-gray-800">50</option>
        </select>
        
        <select
          value={gridCols}
          onChange={(e) => setGridCols(parseInt(e.target.value))}
          className="px-1 py-1 bg-white/10 border border-white/20 rounded text-white text-xs focus:outline-none"
        >
          <option value={4} className="bg-gray-800">4 Cols</option>
          <option value={5} className="bg-gray-800">5 Cols</option>
        </select>
        
        <select
          value={filters.timelimit || ''}
          onChange={(e) => updateFilter('timelimit', e.target.value || null)}
          className="px-1 py-1 bg-white/10 border border-white/20 rounded text-white text-xs focus:outline-none"
        >
          <option value="" className="bg-gray-800">Any</option>
          <option value="d" className="bg-gray-800">Day</option>
          <option value="w" className="bg-gray-800">Week</option>
          <option value="m" className="bg-gray-800">Month</option>
          {(searchType === 'text' || searchType === 'news') && (
            <option value="y" className="bg-gray-800">Year</option>
          )}
        </select>
        
        {/* Type-specific filters */}
        {searchType === 'images' && (
          <>
            <select
              value={filters.size || ''}
              onChange={(e) => updateFilter('size', e.target.value || null)}
              className="px-1 py-1 bg-white/10 border border-white/20 rounded text-white text-xs focus:outline-none"
            >
              <option value="" className="bg-gray-800">Size</option>
              <option value="Small" className="bg-gray-800">S</option>
              <option value="Medium" className="bg-gray-800">M</option>
              <option value="Large" className="bg-gray-800">L</option>
            </select>
            <select
              value={filters.color || ''}
              onChange={(e) => updateFilter('color', e.target.value || null)}
              className="px-1 py-1 bg-white/10 border border-white/20 rounded text-white text-xs focus:outline-none"
            >
              <option value="" className="bg-gray-800">Color</option>
              <option value="Red" className="bg-gray-800">Red</option>
              <option value="Blue" className="bg-gray-800">Blue</option>
              <option value="Green" className="bg-gray-800">Green</option>
              <option value="Black" className="bg-gray-800">Black</option>
              <option value="White" className="bg-gray-800">White</option>
            </select>
            <select
              value={filters.type_image || ''}
              onChange={(e) => updateFilter('type_image', e.target.value || null)}
              className="px-1 py-1 bg-white/10 border border-white/20 rounded text-white text-xs focus:outline-none"
            >
              <option value="" className="bg-gray-800">Type</option>
              <option value="photo" className="bg-gray-800">Photo</option>
              <option value="clipart" className="bg-gray-800">Clip</option>
              <option value="gif" className="bg-gray-800">GIF</option>
            </select>
          </>
        )}
        
        {searchType === 'videos' && (
          <>
            <select
              value={filters.resolution || ''}
              onChange={(e) => updateFilter('resolution', e.target.value || null)}
              className="px-1 py-1 bg-white/10 border border-white/20 rounded text-white text-xs focus:outline-none"
            >
              <option value="" className="bg-gray-800">Quality</option>
              <option value="high" className="bg-gray-800">High</option>
              <option value="standard" className="bg-gray-800">Std</option>
            </select>
            <select
              value={filters.duration || ''}
              onChange={(e) => updateFilter('duration', e.target.value || null)}
              className="px-1 py-1 bg-white/10 border border-white/20 rounded text-white text-xs focus:outline-none"
            >
              <option value="" className="bg-gray-800">Length</option>
              <option value="short" className="bg-gray-800">Short</option>
              <option value="medium" className="bg-gray-800">Med</option>
              <option value="long" className="bg-gray-800">Long</option>
            </select>
          </>
        )}
        
        {/* Download Toggle */}
        {(searchType === 'images' || searchType === 'videos') && (
          <label className="flex items-center gap-1 px-1 py-1 bg-white/10 rounded cursor-pointer">
            <input
              type="checkbox"
              checked={download}
              onChange={(e) => setDownload(e.target.checked)}
              className="w-3 h-3"
            />
            <FiDownload className="w-3 h-3 text-cyan-400" />
          </label>
        )}
        
        {/* Search Button */}
        <button 
          onClick={onSearch}
          disabled={loading || !keywords.trim()}
          className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-xs"
        >
          {loading ? (
            <>
              <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />
              ...
            </>
          ) : (
            <>
              <FiSearch className="w-3 h-3" />
              Search
            </>
          )}
        </button>
        
        {/* Logo */}
        <div className="ml-4 text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          🔍 DDGS Search
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;