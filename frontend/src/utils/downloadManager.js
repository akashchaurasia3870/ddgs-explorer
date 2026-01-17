import axios from 'axios';

class DownloadManager {
  constructor() {
    this.downloadQueue = [];
    this.isProcessing = false;
  }

  async downloadSingle(url, filename, onProgress) {
    try {
      // Try direct download first
      const response = await fetch(url);
      if (!response.ok) throw new Error('Direct download failed');
      
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename;
      link.style.display = 'none';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      window.URL.revokeObjectURL(downloadUrl);
      return true;
    } catch (error) {
      console.error('Direct download failed, trying proxy:', error);
      throw error;
    }
  }

  async downloadMultiple(items, onProgress) {
    this.downloadQueue = items;
    this.isProcessing = true;
    
    const results = [];
    
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      try {
        await this.downloadSingle(item.url, item.filename, (progress) => {
          onProgress && onProgress({
            current: i + 1,
            total: items.length,
            progress: progress.loaded / progress.total * 100,
            filename: item.filename
          });
        });
        results.push({ success: true, filename: item.filename });
      } catch (error) {
        results.push({ success: false, filename: item.filename, error: error.message });
      }
    }
    
    this.isProcessing = false;
    return results;
  }

  generateFilename(url, title, type = 'image') {
    const timestamp = Date.now();
    const extension = type === 'image' ? '.jpg' : '.mp4';
    const cleanTitle = title ? title.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 50) : 'download';
    return `${cleanTitle}_${timestamp}${extension}`;
  }
}

export const downloadManager = new DownloadManager();