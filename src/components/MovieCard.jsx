import { useMovieClick } from '../hooks/useMovieClick';
import { FaStar } from 'react-icons/fa';
import '../styles/moviecard.css';

function MovieCard({ movie }) {
  const { trackClick } = useMovieClick();

  const handleClick = () => {
    trackClick(movie.id);
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <img 
        src={movie.posterUrl} 
        alt={movie.title}
        loading="lazy"
      />
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <div className="movie-meta">
          <span className="rating">
            <FaStar /> {movie.rating}
          </span>
          <span className="year">{movie.releaseYear}</span>
        </div>
        <p className="genres">{Array.isArray(movie.genres) ? movie.genres.join(' • ') : movie.genres}</p>
      </div>
    </div>
  );
}

export default MovieCard;
