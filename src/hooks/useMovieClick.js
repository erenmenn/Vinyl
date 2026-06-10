import { useCallback } from 'react';
import { clickService } from '../services/clickService';

export const useMovieClick = () => {
  const trackClick = useCallback(async (movieId) => {
    try {
      await clickService.trackClick(movieId);
    } catch (error) {
      console.error('Failed to track click:', error);
    }
  }, []);

  return { trackClick };
};
