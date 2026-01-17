import React from 'react';
import { FiExternalLink } from 'react-icons/fi';

const TextCard = ({ result }) => {
  const getHostname = (url) => {
    try {
      return new URL(url).hostname;
    } catch {
      return 'Unknown source';
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group">
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white line-clamp-2 group-hover:text-cyan-400 transition-colors">
          {result.title}
        </h3>
        
        <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
          {result.body}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="truncate max-w-[120px]">{getHostname(result.href)}</span>
        </div>
        
        <a 
          href={result.href} 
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

export default TextCard;