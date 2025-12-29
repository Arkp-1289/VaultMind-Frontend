import vaultmindimg from "../assets/vaultmindimg.webp";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const { user } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
       <Link to="/home"><img src={vaultmindimg} alt="VaultMind Logo" className="navbar-logo" /></Link>
        <span className="navbar-title brand-text">VaultMind</span>
      </div>

      <div className="navbar-right">
        {isAuthenticated ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button onClick={handleLogout} className="nav-btn logout-btn-item">
              Logout
            </button>
            <div className="navbar-user-container" onClick={() => setShowDropdown(!showDropdown)}>
              <div className="navbar-user">
                <span className="user-icon">👤</span>
                <span className="navbar-username" style={{color: 'white'}}>{user.id}</span>
              </div>
              {showDropdown && (
                <div className="dropdown-menu">
                  <Link to="/view-profile" className="dropdown-item">View Profile</Link>
                  <Link to="/set-master-key" className="dropdown-item">Reset Key</Link>
                  <Link to="/update-master-key" className="dropdown-item">Update Key</Link>  
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            <Link to="/" className="nav-btn login-btn">
              Login
            </Link>
            <Link to="/register" className="nav-btn signup-btn">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
