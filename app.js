import React from 'react';

function App() {
  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '50px',
      fontFamily: 'Arial, sans-serif',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
        🚗 Hệ thống cho thuê phương tiện
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>
        Ứng dụng đã chạy thành công!
      </p>
      <button 
        onClick={() => alert('Chào mừng bạn đến với hệ thống!')}
        style={{
          background: 'white',
          color: '#667eea',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold'
        }}
      >
        Bắt đầu sử dụng
      </button>
    </div>
  );
}

export default App;