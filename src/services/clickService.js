import api from './api';

export const clickService = {
  async trackClick(movieId) {
    const response = await api.post('/clicks', { movieId });
    return response.data;
  },

  async getClickHistory(limit = 50) {
    const response = await api.get('/clicks/history', { params: { limit } });
    return response.data;
  },

  async getClickRecommendations(limit = 10) {
    const response = await api.get('/clicks/recommendations', { params: { limit } });
    return response.data;
  },

  async getAIRecommendations(topN = 10) {
    const response = await api.get('/recommendations/ai', { params: { topN } });
    return response.data;
  },

  async getPersonalizedHome() {
    const response = await api.get('/recommendations/homepage');
    return response.data;
  }
};
