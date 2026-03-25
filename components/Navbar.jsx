import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">🚗 VEHICLE RENTAL</Link>
      </div>
      <div className="nav-links">
        <Link to="/">🏠 Trang chủ</Link>
        <Link to="/vehicles">🚘 Danh sách xe</Link>
        <Link to="/incidents">⚠️ Quản lý sự cố</Link>
      </div>
      <div className="nav-user">
        <span className="user-name">👤 {user?.name || user?.username || 'User'}</span>
        <button onClick={handleLogout} className="btn-logout">
          Đăng xuất
        </button>
      </div>
    </nav>
  );
};

export default Navbar;