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
