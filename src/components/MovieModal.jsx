import { FaTimes, FaPlay } from 'react-icons/fa';
import '../styles/modal.css';

function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>
        
        <div className="modal-header" style={{
          backgroundImage: `linear-gradient(to bottom, transparent, rgba(0,0,0,0.9)), url(${movie.backdropUrl || movie.posterUrl})`
        }}>
          <h2>{movie.title}</h2>
          <button className="modal-play">
            <FaPlay /> Play
          </button>
        </div>
        
        <div className="modal-body">
          <div className="modal-info">
            <span className="rating">{movie.rating} Rating</span>
            <span className="year">{movie.releaseYear}</span>
            <span className="duration">{movie.duration} min</span>
          </div>
          <p className="description">{movie.description}</p>
          <div className="genres">
            <strong>Genres:</strong> {Array.isArray(movie.genres) ? movie.genres.join(', ') : movie.genres}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
