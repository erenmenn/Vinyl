import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import { movieService } from '../services/movieService';
import '../styles/pages.css';

function Browse() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await movieService.getCategories();
        const categoryPromises = data.data.categories.map(async (category) => {
          const movies = await movieService.getMoviesByCategory(category);
          return {
            title: category.replace('_', ' ').toUpperCase(),
            movies: movies.data.movies
          };
        });
        
        const categoriesData = await Promise.all(categoryPromises);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="browse-page">
      <Navbar />
      <div className="browse-content">
        <h1>Browse All</h1>
        {categories.map((category, index) => (
          <MovieRow key={index} title={category.title} movies={category.movies} />
        ))}
      </div>
    </div>
  );
}

export default Browse;
