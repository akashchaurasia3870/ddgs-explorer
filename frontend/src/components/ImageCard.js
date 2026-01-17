import React, { useState } from 'react';
import { FiDownload, FiExternalLink } from 'react-icons/fi';
import { downloadManager } from '../utils/downloadManager';

const ImageCard = ({ result }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    setIsLoading(true);
    try {
      const filename = downloadManager.generateFilename(result.image, result.title, 'image');
      
      try {
        const response = await fetch(result.image, { mode: 'no-cors' });
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } catch (corsError) {
        await downloadManager.downloadSingle(result.image, filename);
      }
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group">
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
      
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white line-clamp-2 group-hover:text-cyan-400 transition-colors">
          {result.title}
        </h3>
        
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{result.width} × {result.height}</span>
          <span className="truncate max-w-[120px]">{result.source}</span>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={handleDownload}
            disabled={isLoading}
            className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors"
          >
            {isLoading ? (
              <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <FiDownload className="w-3 h-3" />
            )}
            Download
          </button>
          <a 
            href={result.url} 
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

export default ImageCard;