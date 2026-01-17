import React from 'react';
import { FiExternalLink, FiCalendar, FiUser } from 'react-icons/fi';

const NewsCard = ({ result }) => {
  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Unknown date';
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group">
      {result.image && (
        <div className="mb-4 overflow-hidden rounded-xl">
          <img 
            src={result.image} 
            alt={result.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
      )}
      
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white line-clamp-2 group-hover:text-cyan-400 transition-colors">
          {result.title}
        </h3>
        
        <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
          {result.body}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-4">
            {result.date && (
              <div className="flex items-center gap-1">
                <FiCalendar className="w-3 h-3" />
                <span>{formatDate(result.date)}</span>
              </div>
            )}
            {result.source && (
              <div className="flex items-center gap-1">
                <FiUser className="w-3 h-3" />
                <span className="truncate max-w-[120px]">{result.source}</span>
              </div>
            )}
          </div>
        </div>
        
        <a 
          href={result.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors mt-3"
        >
          Read More <FiExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};

export default NewsCard;