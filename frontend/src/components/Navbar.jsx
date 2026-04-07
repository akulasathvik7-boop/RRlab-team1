import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Shield } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass-nav">
      <div className="container nav-content">
        <Link to="/" className="nav-brand gradient-text" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shield size={24} color="#8b5cf6" />
          GrievanceDesk
        </Link>
        <div className="nav-links">
          {user ? (
            <>
              {user.role === 'Admin' && <Link to="/admin" className="nav-link" style={{ color: 'var(--accent-secondary)' }}>Admin Panel</Link>}
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <span className="user-badge" style={{ color: 'var(--text-muted)' }}>| {user.name}</span>
              <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 1rem' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.4rem 1rem' }}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
