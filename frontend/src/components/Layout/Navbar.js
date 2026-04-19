import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaShoppingCart, FaBox, FaUserTie, FaLeaf, FaHome, FaStore, FaClipboardList, FaHeadset, FaSignInAlt, FaUserPlus } from 'react-icons/fa';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState('');

  // Close mobile menu when route changes
  useEffect(() => {
    setActivePath(location.pathname);
    setIsMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout(() => {
      navigate('/login');
    });
  };

  // Check if current route is active
  const isActive = (path) => {
    return activePath === path ? 'active' : '';
  };

  // Role-based styling
  const getRoleStyle = () => {
    const baseStyle = {
      padding: '0.25rem 0.75rem',
      borderRadius: '1rem',
      fontSize: '0.75rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      marginLeft: '0.5rem',
      color: 'white',
    };

    switch(user?.role) {
      case 'admin':
        return { ...baseStyle, backgroundColor: '#9c27b0' };
      case 'farmer':
        return { ...baseStyle, backgroundColor: '#4caf50' };
      case 'consumer':
        return { ...baseStyle, backgroundColor: '#2196f3' };
      default:
        return baseStyle;
    }
  };

  // Render navigation links based on user role
  const renderNavLinks = () => {
    if (!isAuthenticated) return null;

    return (
      <>
        <Link 
          to="/" 
          className={`nav-link ${isActive('/')}`}
        >
          <FaHome className="nav-icon" />
          <span>Home</span>
        </Link>

        <Link 
          to="/products" 
          className={`nav-link ${isActive('/products')}`}
        >
          <FaStore className="nav-icon" />
          <span>Products</span>
        </Link>

        {/* Consumer-specific links */}
        {user?.role === 'consumer' && (
          <>
            <Link 
              to="/cart" 
              className={`nav-link ${isActive('/cart')}`}
            >
              <FaShoppingCart className="nav-icon" />
              <span>Cart</span>
            </Link>
            <Link 
              to="/consumer-dashboard" 
              className={`nav-link ${isActive('/consumer-dashboard')}`}
            >
              <FaUserTie className="nav-icon" />
              <span>My Account</span>
            </Link>
          </>
        )}

        {/* Farmer-specific links */}
        {user?.role === 'farmer' && (
          <Link 
            to="/farmer-dashboard" 
            className={`nav-link ${isActive('/farmer-dashboard')} farmer-link`}
          >
            <FaLeaf className="nav-icon" />
            <span>My Farm</span>
          </Link>
        )}

        {/* Admin-specific links */}
        {user?.role === 'admin' && (
          <>
            <Link 
              to="/admin-dashboard" 
              className={`nav-link ${isActive('/admin-dashboard')} admin-link`}
            >
              <FaHome className="nav-icon" />
              <span>Dashboard</span>
            </Link>
            <Link 
              to="/admin/products" 
              className={`nav-link ${isActive('/admin/products')}`}
            >
              <FaBox className="nav-icon" />
              <span>Products</span>
            </Link>
            <Link 
              to="/admin/orders" 
              className={`nav-link ${isActive('/admin/orders')}`}
            >
              <FaClipboardList className="nav-icon" />
              <span>Orders</span>
            </Link>
            <Link 
              to="/admin/support" 
              className={`nav-link ${isActive('/admin/support')}`}
            >
              <FaHeadset className="nav-icon" />
              <span>Support</span>
            </Link>
          </>
        )}

        {/* Support link only for consumers and farmers */}
        {user?.role !== 'admin' && (
          <Link 
            to="/support" 
            className={`nav-link ${isActive('/support')}`}
          >
            <FaHeadset className="nav-icon" />
            <span>Support</span>
          </Link>
        )}

        {/* Orders link only for consumers */}
        {user?.role === 'consumer' && (
          <Link 
            to="/orders" 
            className={`nav-link ${isActive('/orders')}`}
          >
            <FaClipboardList className="nav-icon" />
            <span>My Orders</span>
          </Link>
        )}
      </>
    );
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🌾 Farm2Home
          <span className="brand-caption">Fresh from farm to your home</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-menu">
          {renderNavLinks()}
        </div>

        {/* Auth Buttons */}
        <div className="navbar-auth">
          {isAuthenticated ? (
            <div className="user-menu">
              <div className="user-greeting">
                <span className="welcome-text">Hi, {user?.name.split(' ')[0]}</span>
                <span className="user-role" style={getRoleStyle()}>
                  {user?.role}
                </span>
              </div>
              <button 
                onClick={handleLogout} 
                className="btn btn-outline btn-sm"
                aria-label="Logout"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link 
                to="/login" 
                className="btn btn-outline"
                state={{ from: location.pathname }}
                aria-label="Login"
              >
                <FaSignInAlt className="btn-icon" />
                <span>Login</span>
              </Link>
              <Link 
                to="/register" 
                className="btn btn-primary"
                state={{ from: location.pathname }}
                aria-label="Register"
              >
                <FaUserPlus className="btn-icon" />
                <span>Register</span>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`mobile-menu-toggle ${isMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <Link 
          to="/" 
          className={`nav-link ${isActive('/')}`}
          onClick={() => setIsMenuOpen(false)}
        >
          Home
        </Link>
        {isAuthenticated ? (
          <>
            {renderNavLinks()}
            <button 
              onClick={() => {
                handleLogout();
                setIsMenuOpen(false);
              }} 
              className="btn btn-outline btn-block"
            >
              Logout
            </button>
          </>
        ) : (
          <div className="mobile-auth-buttons">
            <Link 
              to="/login" 
              className="btn btn-outline btn-block"
              onClick={() => setIsMenuOpen(false)}
              state={{ from: location.pathname }}
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="btn btn-primary btn-block"
              onClick={() => setIsMenuOpen(false)}
              state={{ from: location.pathname }}
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
