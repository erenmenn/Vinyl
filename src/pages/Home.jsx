import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import Footer from '../components/Footer';
import { movieService } from '../services/movieService';
import { clickService } from '../services/clickService';
import { useAuth } from '../context/AuthContext';
import '../styles/pages.css';

function Home() {
  const { user } = useAuth();
  const [heroMovie, setHeroMovie] = useState(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (user) {
          // Get personalized homepage
          const data = await clickService.getPersonalizedHome();
          setRows(data.data.rows);
          setHeroMovie(data.data.rows[0]?.movies[0]);
        } else {
          // Get default categories
          const trending = await movieService.getMoviesByCategory('trending');
          const topRated = await movieService.getMoviesByCategory('top_rated');
          const action = await movieService.getMoviesByCategory('action');
          const sciFi = await movieService.getMoviesByCategory('sci-fi');

          setHeroMovie(trending.data.movies[0]);
          setRows([
            { title: 'Trending Now', movies: trending.data.movies, type: 'trending' },
            { title: 'Top Rated', movies: topRated.data.movies, type: 'top_rated' },
            { title: 'Action', movies: action.data.movies, type: 'action' },
            { title: 'Sci-Fi', movies: sciFi.data.movies, type: 'sci-fi' }
          ]);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home">
      <Navbar />
      <Hero movie={heroMovie} />
      <div className="rows-container">
        {rows.map((row, index) => (
          <MovieRow key={index} title={row.title} movies={row.movies} />
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default Home;
