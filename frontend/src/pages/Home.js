import React, { useState, useEffect } from 'react';
import { searchAPI } from '../api';
import { searchStore } from '../store/searchStore';
import TextCard from '../components/TextCard';
import ImageCard from '../components/ImageCard';
import VideoCard from '../components/VideoCard';
import NewsCard from '../components/NewsCard';
import SearchFilters from '../components/SearchFilters';

function Home() {
  const [searchType, setSearchType] = useState('text');
  const [keywords, setKeywords] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [userId] = useState('user123');
  const [maxResults, setMaxResults] = useState(10);
  const [download, setDownload] = useState(false);
  const [lastSearchQuery, setLastSearchQuery] = useState('');
  const [gridCols, setGridCols] = useState(5);
  const [filters, setFilters] = useState({
    timelimit: null,
    size: null,
    color: null,
    type_image: null,
    resolution: null,
    duration: null
  });

  useEffect(() => {
    if (lastSearchQuery && keywords) {
      handleSearch();
    }
  }, [searchType]);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!keywords.trim()) return;

    // Check cache first
    const cachedResult = searchStore.get(searchType, keywords, maxResults, download, filters);
    if (cachedResult) {
      setResults(cachedResult.data);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    setResults([]);
    setLastSearchQuery(keywords);

    try {
      const searchData = {
        keywords: keywords.trim(),
        user_id: userId,
        max_results: maxResults,
        download: download && (searchType === 'images' || searchType === 'videos'),
        region: 'us-en',
        safesearch: 'moderate',
        ...filters
      };

      let response;
      switch (searchType) {
        case 'text':
          response = await searchAPI.searchText(searchData);
          break;
        case 'images':
          response = await searchAPI.searchImages(searchData);
          break;
        case 'videos':
          response = await searchAPI.searchVideos(searchData);
          break;
        case 'news':
          response = await searchAPI.searchNews(searchData);
          break;
        default:
          throw new Error('Invalid search type');
      }

      if (response.status === 'success') {
        setResults(response.data);
        // Cache the result
        searchStore.set(searchType, keywords, maxResults, download, filters, response);
        if (response.download_path) {
          alert(`Content downloaded to: ${response.download_path}`);
        }
      } else {
        setError(response.message || 'Search failed');
      }
    } catch (err) {
      console.error('Search error details:', err);
      setError(err.response?.data?.message || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const getGridClass = () => {
    const colClass = gridCols === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-5';
    return `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ${colClass} gap-6`;
  };

  const renderResults = () => {
    if (!results.length) return null;

    return (
      <div className="mt-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-cyan-400">Results ({results.length})</h3>
          <div className="text-sm text-gray-400">
            {searchStore.cache.has(searchStore.generateKey(searchType, lastSearchQuery, maxResults, download, filters)) ? 
              '📋 From cache' : '🌐 Fresh results'
            }
          </div>
        </div>
        
        <div className={getGridClass()}>
          {results.map((result, index) => {
            switch (searchType) {
              case 'text':
                return <TextCard key={index} result={result} />;
              case 'images':
                return <ImageCard key={index} result={result} />;
              case 'videos':
                return <VideoCard key={index} result={result} />;
              case 'news':
                return <NewsCard key={index} result={result} />;
              default:
                return null;
            }
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Search Filter Bar */}
      <SearchFilters
        searchType={searchType}
        setSearchType={setSearchType}
        keywords={keywords}
        setKeywords={setKeywords}
        maxResults={maxResults}
        setMaxResults={setMaxResults}
        download={download}
        setDownload={setDownload}
        onSearch={handleSearch}
        loading={loading}
        filters={filters}
        setFilters={setFilters}
        gridCols={gridCols}
        setGridCols={setGridCols}
      />

      {error && (
        <div className="mx-6 mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 backdrop-blur-sm">
          {error}
        </div>
      )}

      <main className="w-full px-6 py-8">
        {renderResults()}
      </main>
    </div>
  );
}

export default Home;