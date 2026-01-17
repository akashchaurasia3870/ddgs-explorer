import React, { useState } from 'react';
import { FiDownload, FiExternalLink, FiPlay, FiClock } from 'react-icons/fi';
import { downloadManager } from '../utils/downloadManager';

const VideoCard = ({ result }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    setIsLoading(true);
    try {
      window.open(result.content, '_blank');
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group">
      {(result.image || result.images?.medium) && (
        <div className="mb-4 overflow-hidden rounded-xl relative">
          <img 
            src={result.image || result.images?.medium} 
            alt={result.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
            <FiClock className="w-3 h-3" />
            {result.duration}
          </div>
        </div>
      )}
      
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white line-clamp-2 group-hover:text-cyan-400 transition-colors">
          {result.title}
        </h3>
        
        <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
          {result.description}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-4">
            {result.publisher && (
              <span className="truncate max-w-[120px]">{result.publisher}</span>
            )}
            {result.statistics?.viewCount && (
              <span>{result.statistics.viewCount} views</span>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <a 
            href={result.content} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors"
          >
            <FiPlay className="w-3 h-3" />
            Watch
          </a>
          <a 
            href={result.content} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors"
          >
            View <FiExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;