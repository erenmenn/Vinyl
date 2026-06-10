import { useState, useRef } from 'react';
import MovieCard from './MovieCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import '../styles/movierow.css';

function MovieRow({ title, movies }) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const rowRef = useRef(null);

  const scroll = (direction) => {
    const row = rowRef.current;
    if (!row) return;

    const scrollAmount = direction === 'left' ? -300 : 300;
    row.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    setScrollPosition(row.scrollLeft + scrollAmount);
  };

  return (
    <div className="movie-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        {scrollPosition > 0 && (
          <button className="row-btn left" onClick={() => scroll('left')}>
            <FaChevronLeft />
          </button>
        )}
        <div className="row-posters" ref={rowRef}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        <button className="row-btn right" onClick={() => scroll('right')}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}

export default MovieRow;
