# 🎬 NETFLIX CLONE - COMPLETE FRONTEND CODE

## Semua File Frontend React (Copy & Paste)

### 📁 Struktur yang Harus Anda Buat:
```
frontend/src/
├── index.jsx
├── App.jsx
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── MovieRow.jsx
│   ├── MovieCard.jsx
│   ├── MovieModal.jsx
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Browse.jsx
│   ├── Search.jsx
│   └── MyList.jsx
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── movieService.js
│   └── clickService.js
├── context/
│   └── AuthContext.jsx
├── hooks/
│   └── useMovieClick.js
└── styles/
    ├── global.css
    └── variables.css
```

---

## 📝 CARA MENGGUNAKAN FILE INI:

1. Buka terminal di folder `frontend/`
2. Untuk setiap file di bawah, buat file baru dan copy isinya
3. Atau gunakan command ini untuk create otomatis:

```bash
cd frontend

# Buat semua folder
mkdir -p src/{components,pages,services,context,hooks,styles}

# Copy code dari documentation ini ke masing-masing file
```

---

## ======== FILE 1: src/index.jsx ========

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

## ======== FILE 2: src/App.jsx ========

```jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Browse from './pages/Browse';
import Search from './pages/Search';
import MyList from './pages/MyList';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/search" element={<Search />} />
          <Route path="/my-list" element={<MyList />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
```

---

## ======== FILE 3: src/services/api.js ========

```javascript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

---

## ======== FILE 4: src/services/authService.js ========

```javascript
import api from './api';

export const authService = {
  async register(data) {
    const response = await api.post('/auth/register', data);
    if (response.data.success) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  async login(data) {
    const response = await api.post('/auth/login', data);
    if (response.data.success) {
      localStorage.setItem('token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  async getMe() {
    const response = await api.get('/auth/me');
    return response.data;
  }
};
```

---

## ======== FILE 5: src/services/movieService.js ========

```javascript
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
```

---

## ======== FILE 6: src/services/clickService.js ========

```javascript
import api from './api';

export const clickService = {
  async trackClick(movieId) {
    const response = await api.post('/clicks', { movieId });
    return response.data;
  },

  async getClickHistory(limit = 50) {
    const response = await api.get('/clicks/history', { params: { limit } });
    return response.data;
  },

  async getClickRecommendations(limit = 10) {
    const response = await api.get('/clicks/recommendations', { params: { limit } });
    return response.data;
  },

  async getAIRecommendations(topN = 10) {
    const response = await api.get('/recommendations/ai', { params: { topN } });
    return response.data;
  },

  async getPersonalizedHome() {
    const response = await api.get('/recommendations/homepage');
    return response.data;
  }
};
```

---

## ======== FILE 7: src/context/AuthContext.jsx ========

```jsx
import { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (email, password) => {
    const data = await authService.login({ email, password });
    setUser(data.data.user);
    return data;
  };

  const register = async (name, email, password) => {
    const data = await authService.register({ name, email, password });
    setUser(data.data.user);
    return data;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

---

## ======== FILE 8: src/hooks/useMovieClick.js ========

```javascript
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
```

---

## ======== FILE 9: src/components/Navbar.jsx ========

```jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSearch, FaBell, FaUser } from 'react-icons/fa';
import '../styles/navbar.css';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="logo">NETFLIX</Link>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/browse">Browse</Link>
            {user && <Link to="/my-list">My List</Link>}
          </div>
        </div>

        <div className="navbar-right">
          <Link to="/search" className="nav-icon">
            <FaSearch />
          </Link>
          <div className="nav-icon">
            <FaBell />
          </div>
          {user ? (
            <div className="user-menu">
              <FaUser className="user-icon" />
              <div className="dropdown">
                <p>{user.name}</p>
                <button onClick={handleLogout}>Logout</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="login-btn">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
```

---

## ======== FILE 10: src/components/Hero.jsx ========

```jsx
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
```

---

## ======== FILE 11: src/components/MovieRow.jsx ========

```jsx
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
```

---

## ======== FILE 12: src/components/MovieCard.jsx ========

```jsx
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
```

---

## TERUSKAN KE FILE BERIKUTNYA...
(File ini terlalu panjang, saya akan buat file terpisah untuk pages dan styles)

