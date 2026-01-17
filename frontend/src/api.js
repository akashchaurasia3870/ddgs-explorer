import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/v1/search';

// Add request interceptor for logging
axios.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for logging
axios.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const searchAPI = {
  searchText: async (searchData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/text`, searchData);
      return response.data;
    } catch (error) {
      console.error('Text search failed:', error);
      throw error;
    }
  },

  searchImages: async (searchData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/images`, searchData);
      return response.data;
    } catch (error) {
      console.error('Image search failed:', error);
      throw error;
    }
  },

  searchVideos: async (searchData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/videos`, searchData);
      return response.data;
    } catch (error) {
      console.error('Video search failed:', error);
      throw error;
    }
  },

  searchNews: async (searchData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/news`, searchData);
      return response.data;
    } catch (error) {
      console.error('News search failed:', error);
      throw error;
    }
  },

  getDownloadedContent: async (logId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/content/${logId}`);
      return response.data;
    } catch (error) {
      console.error('Get downloaded content failed:', error);
      throw error;
    }
  }
};