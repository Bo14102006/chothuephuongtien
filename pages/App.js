import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Component tạm thời để test
const Home = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <h1>🚗 Hệ thống cho thuê phương tiện</h1>
    <p>Chào mừng bạn đến với ứng dụng!</p>
    <button onClick={() => window.location.href = '/vehicles'}>Xem danh sách xe</button>
  </div>
);

const Vehicles = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <h2>🚘 Danh sách phương tiện</h2>
    <p>Đang tải dữ liệu...</p>
  </div>
);

const Incidents = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <h2>⚠️ Quản lý sự cố</h2>
    <p>Đang tải dữ liệu...</p>
  </div>
);

const Login = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <h2>🔐 Đăng nhập</h2>
    <p>Demo: Nhập bất kỳ để đăng nhập</p>
    <button onClick={() => window.location.href = '/'}>Đăng nhập</button>
  </div>
);

const Navbar = () => (
  <nav style={{ background: '#667eea', padding: '15px', color: 'white' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ fontSize: '20px', fontWeight: 'bold' }}>🚗 VEHICLE RENTAL</div>
      <div>
        <a href="/" style={{ color: 'white', margin: '0 10px', textDecoration: 'none' }}>Trang chủ</a>
        <a href="/vehicles" style={{ color: 'white', margin: '0 10px', textDecoration: 'none' }}>Xe</a>
        <a href="/incidents" style={{ color: 'white', margin: '0 10px', textDecoration: 'none' }}>Sự cố</a>
      </div>
    </div>
  </nav>
);

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('auth_token');
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        <Route path="/vehicles" element={
          <ProtectedRoute>
            <Vehicles />
          </ProtectedRoute>
        } />
        <Route path="/incidents" element={
          <ProtectedRoute>
            <Incidents />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;