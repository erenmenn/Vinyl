# 🎬 NETFLIX CLONE - FRONTEND CODE PART 2 (Pages & Styles)

## ======== FILE 13: src/pages/Home.jsx ========

```jsx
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
```

---

## ======== FILE 14: src/pages/Login.jsx ========

```jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-background"></div>
      <div className="auth-container">
        <h1 className="auth-logo">NETFLIX</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Sign In</h2>
          {error && <div className="error-message">{error}</div>}
          
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          
          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
          
          <div className="auth-footer">
            New to Netflix? <Link to="/register">Sign up now</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
```

---

## ======== FILE 15: src/pages/Register.jsx ========

```jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await register(formData.name, formData.email, formData.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-background"></div>
      <div className="auth-container">
        <h1 className="auth-logo">NETFLIX</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Sign Up</h2>
          {error && <div className="error-message">{error}</div>}
          
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          
          <button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
          
          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign in now</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
```

---

## ======== FILE 16: src/pages/Browse.jsx ========

```jsx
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
```

---

## ======== FILE 17: src/pages/Search.jsx ========

```jsx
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
```

---

## ======== FILE 18: src/pages/MyList.jsx ========

```jsx
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import { clickService } from '../services/clickService';
import '../styles/pages.css';

function MyList() {
  const [clickHistory, setClickHistory] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [history, recs] = await Promise.all([
          clickService.getClickHistory(20),
          clickService.getClickRecommendations(10)
        ]);

        setClickHistory(history.data.clicks.map(c => c.movie));
        setRecommendations(recs.data.recommendations);
      } catch (error) {
        console.error('Error fetching my list:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="my-list-page">
      <Navbar />
      <div className="my-list-content">
        <h1>My List</h1>
        {clickHistory.length > 0 && (
          <MovieRow title="Recently Clicked" movies={clickHistory} />
        )}
        {recommendations.length > 0 && (
          <MovieRow title="Recommended For You" movies={recommendations} />
        )}
        {clickHistory.length === 0 && recommendations.length === 0 && (
          <div className="empty-list">
            <p>Your list is empty. Start exploring movies!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyList;
```

---

## ======== FILE 19: src/components/Footer.jsx ========

```jsx
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2024 Netflix Clone. Powered by AI Recommendations.</p>
        <div className="footer-links">
          <a href="#">Terms of Use</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Help Center</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
```

---

## ======== FILE 20: src/components/MovieModal.jsx ========

```jsx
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
```

---

## 🎨 STYLES - CSS FILES

### ======== FILE 21: src/styles/global.css ========

```css
:root {
  --netflix-red: #E50914;
  --netflix-black: #141414;
  --netflix-dark: #000000;
  --netflix-gray: #808080;
  --netflix-light-gray: #e5e5e5;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  background-color: var(--netflix-black);
  color: white;
  overflow-x: hidden;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  font-size: 24px;
  color: white;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  cursor: pointer;
  border: none;
  outline: none;
  font-family: inherit;
}
```

### ======== FILE 22: src/styles/navbar.css ========

```css
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  padding: 20px 50px;
  background: linear-gradient(to bottom, rgba(0,0,0,0.7), transparent);
  z-index: 100;
  transition: background-color 0.3s ease;
}

.navbar.scrolled {
  background-color: var(--netflix-black);
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 30px;
}

.logo {
  font-size: 32px;
  font-weight: bold;
  color: var(--netflix-red);
  letter-spacing: 1px;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-links a {
  color: white;
  font-size: 14px;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: var(--netflix-gray);
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-icon {
  font-size: 20px;
  cursor: pointer;
  transition: opacity 0.3s;
}

.nav-icon:hover {
  opacity: 0.7;
}

.user-menu {
  position: relative;
  cursor: pointer;
}

.user-icon {
  font-size: 32px;
}

.dropdown {
  display: none;
  position: absolute;
  top: 100%;
  right: 0;
  background-color: rgba(0,0,0,0.9);
  padding: 10px;
  border-radius: 4px;
  min-width: 150px;
}

.user-menu:hover .dropdown {
  display: block;
}

.dropdown button {
  width: 100%;
  padding: 10px;
  background-color: transparent;
  color: white;
  border: 1px solid white;
  border-radius: 4px;
  margin-top: 10px;
}

.dropdown button:hover {
  background-color: white;
  color: black;
}

.login-btn {
  padding: 8px 16px;
  background-color: var(--netflix-red);
  color: white;
  border-radius: 4px;
  font-size: 14px;
}

.login-btn:hover {
  background-color: #f40612;
}
```

### ======== FILE 23: src/styles/hero.css ========

```css
.hero {
  height: 80vh;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  padding: 0 50px 100px;
  position: relative;
}

.hero-content {
  max-width: 500px;
  z-index: 10;
}

.hero-title {
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 20px;
}

.hero-description {
  font-size: 18px;
  line-height: 1.5;
  margin-bottom: 30px;
  color: var(--netflix-light-gray);
}

.hero-buttons {
  display: flex;
  gap: 15px;
}

.btn {
  padding: 12px 30px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s;
}

.btn-play {
  background-color: white;
  color: black;
}

.btn-play:hover {
  background-color: rgba(255,255,255,0.75);
}

.btn-info {
  background-color: rgba(109,109,110,0.7);
  color: white;
}

.btn-info:hover {
  background-color: rgba(109,109,110,0.4);
}
```

### ======== FILE 24: src/styles/movierow.css ========

```css
.movie-row {
  margin-bottom: 40px;
  padding: 0 50px;
}

.row-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 15px;
}

.row-container {
  position: relative;
}

.row-posters {
  display: flex;
  gap: 10px;
  overflow-x: scroll;
  overflow-y: hidden;
  scroll-behavior: smooth;
  scrollbar-width: none;
}

.row-posters::-webkit-scrollbar {
  display: none;
}

.row-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(0,0,0,0.5);
  color: white;
  width: 50px;
  height: 100%;
  border: none;
  cursor: pointer;
  z-index: 10;
  transition: background-color 0.3s;
  font-size: 24px;
}

.row-btn:hover {
  background-color: rgba(0,0,0,0.8);
}

.row-btn.left {
  left: 0;
}

.row-btn.right {
  right: 0;
}
```

### ======== FILE 25: src/styles/moviecard.css ========

```css
.movie-card {
  min-width: 200px;
  height: 300px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border-radius: 4px;
  transition: transform 0.3s;
}

.movie-card:hover {
  transform: scale(1.05);
  z-index: 5;
}

.movie-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.movie-card-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
  padding: 15px;
  opacity: 0;
  transition: opacity 0.3s;
}

.movie-card:hover .movie-card-info {
  opacity: 1;
}

.movie-card-info h3 {
  font-size: 14px;
  margin-bottom: 8px;
}

.movie-meta {
  display: flex;
  gap: 10px;
  font-size: 12px;
  margin-bottom: 5px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 3px;
  color: #ffd700;
}

.genres {
  font-size: 11px;
  color: var(--netflix-gray);
}
```

---

## 📝 LANJUTAN STYLES DI FILE BERIKUTNYA...
