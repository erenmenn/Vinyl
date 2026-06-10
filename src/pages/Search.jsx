import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { movieService } from '../services/movieService';
import '../styles/search.css';

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const data = await movieService.searchMovies(query);
      setResults(data.data.movies);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-page">
      <Navbar />
      <div className="search-container">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">
            <FaSearch />
          </button>
        </form>

        {loading && <div className="loading">Searching...</div>}

        {results.length > 0 && (
          <div className="search-results">
            <h2>Results for "{query}"</h2>
            <div className="results-grid">
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}

        {!loading && results.length === 0 && query && (
          <div className="no-results">
            <p>No movies found for "{query}"</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
