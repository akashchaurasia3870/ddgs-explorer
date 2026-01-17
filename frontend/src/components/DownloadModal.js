import React, { useState } from 'react';
import { FiDownload, FiX, FiCheck, FiAlertCircle } from 'react-icons/fi';

const DownloadModal = ({ isOpen, onClose, items, onDownload }) => {
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState({});
  const [results, setResults] = useState([]);

  const handleDownload = async () => {
    setDownloading(true);
    setResults([]);
    
    try {
      const downloadResults = await onDownload(items, (progressData) => {
        setProgress(progressData);
      });
      setResults(downloadResults);
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setDownloading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900/95 backdrop-blur-xl rounded-2xl border border-white/20 max-w-md w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h3 className="text-xl font-semibold text-white">Download Files</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 max-h-96 overflow-y-auto">
          <p className="text-gray-300 mb-4">
            {items.length} file{items.length > 1 ? 's' : ''} selected for download
          </p>

          <div className="space-y-3 mb-6">
            {items.map((item, index) => (
              <div key={index} className="bg-white/5 rounded-lg p-3 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-700 rounded-lg overflow-hidden">
                    <img 
                      src={item.thumbnail || item.url} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">
                      {item.title}
                    </p>
                    <p className="text-gray-400 text-xs truncate">
                      {item.filename}
                    </p>
                  </div>
                  {results.length > 0 && (
                    <div className="flex-shrink-0">
                      {results[index]?.success ? (
                        <FiCheck className="w-5 h-5 text-green-400" />
                      ) : (
                        <FiAlertCircle className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                  )}
                </div>
                
                {downloading && progress.current === index + 1 && (
                  <div className="mt-2">
                    <div className="bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress.progress || 0}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      {Math.round(progress.progress || 0)}%
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {downloading && (
            <div className="text-center text-cyan-400 mb-4">
              <div className="inline-flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
                Downloading {progress.current || 0} of {progress.total || items.length}...
              </div>
            </div>
          )}

          {results.length > 0 && !downloading && (
            <div className="text-center text-green-400 mb-4">
              <FiCheck className="w-6 h-6 mx-auto mb-2" />
              Download completed!
            </div>
          )}
        </div>

        <div className="flex gap-3 p-6 border-t border-white/10">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <FiDownload className="w-4 h-4" />
            {downloading ? 'Downloading...' : 'Download All'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DownloadModal;