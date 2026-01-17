class SearchStore {
  constructor() {
    this.cache = new Map();
    this.maxCacheSize = 100;
  }

  generateKey(searchType, keywords, maxResults, download, filters = {}) {
    const filterStr = JSON.stringify(filters);
    return `${searchType}:${keywords.toLowerCase().trim()}:${maxResults}:${download}:${filterStr}`;
  }

  get(searchType, keywords, maxResults, download, filters = {}) {
    const key = this.generateKey(searchType, keywords, maxResults, download, filters);
    const cached = this.cache.get(key);
    
    if (cached && Date.now() - cached.timestamp < 300000) { // 5 minutes cache
      return cached.data;
    }
    
    return null;
  }

  set(searchType, keywords, maxResults, download, filters, data) {
    const key = this.generateKey(searchType, keywords, maxResults, download, filters);
    
    if (this.cache.size >= this.maxCacheSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  clear() {
    this.cache.clear();
  }
}

export const searchStore = new SearchStore();