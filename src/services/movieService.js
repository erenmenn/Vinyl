import api from './api';

export const movieService = {
  async getMovies(params = {}) {
    const response = await api.get('/movies', { params });
    return response.data;
  },

  async getMovieById(id) {
    const response = await api.get(`/movies/${id}`);
    return response.data;
  },

  async getMoviesByCategory(category, limit = 20) {
    const response = await api.get(`/movies/category/${category}`, {
      params: { limit }
    });
    return response.data;
  },

  async searchMovies(query) {
    const response = await api.get(`/movies/search/${query}`);
    return response.data;
  },

  async getCategories() {
    const response = await api.get('/movies/categories/all');
    return response.data;
  }
};
