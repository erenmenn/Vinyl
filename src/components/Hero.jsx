import { FaPlay, FaInfoCircle } from 'react-icons/fa';
import { useMovieClick } from '../hooks/useMovieClick';
import '../styles/hero.css';

function Hero({ movie }) {
  const { trackClick } = useMovieClick();

  if (!movie) return null;

  const handlePlay = () => {
    trackClick(movie.id);
    // Implement play functionality
  };

  return (
    <div className="hero" style={{
      backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url(${movie.backdropUrl || movie.posterUrl})`
    }}>
      <div className="hero-content">
        <h1 className="hero-title">{movie.title}</h1>
        <p className="hero-description">{movie.description}</p>
        <div className="hero-buttons">
          <button className="btn btn-play" onClick={handlePlay}>
            <FaPlay /> Play
          </button>
          <button className="btn btn-info">
            <FaInfoCircle /> More Info
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
