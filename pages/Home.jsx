import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      <h1>🏪 Hệ thống quản lý cho thuê phương tiện</h1>
      <p>Giải pháp quản lý cho thuê xe và xử lý sự cố giao thông chuyên nghiệp</p>
      
      <div className="dashboard-cards">
        <Link to="/vehicles" className="dashboard-card">
          <div className="card-icon">🚘</div>
          <h3>Quản lý phương tiện</h3>
          <p>Xem danh sách xe, đặt xe, trả xe</p>
        </Link>

        <Link to="/incidents" className="dashboard-card">
          <div className="card-icon">⚠️</div>
          <h3>Quản lý sự cố</h3>
          <p>Theo dõi và xử lý các báo cáo sự cố giao thông</p>
        </Link>
      </div>

      <div className="stats">
        <h2>📋 Hướng dẫn sử dụng</h2>
        <ul>
          <li>✅ <strong>Đặt xe:</strong> Chọn xe có trạng thái "Có sẵn" và điền thông tin thuê</li>
          <li>⚠️ <strong>Báo cáo sự cố:</strong> Khi xe đang được thuê, có thể báo cáo sự cố giao thông</li>
          <li>🔄 <strong>Trả xe:</strong> Xác nhận khi khách hàng trả xe</li>
          <li>📊 <strong>Theo dõi sự cố:</strong> Xem danh sách sự cố và xác nhận đã xử lý</li>
          <li>🔍 <strong>Tìm kiếm:</strong> Tìm xe theo tên hoặc tỉnh thành</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;