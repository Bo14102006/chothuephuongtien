import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser, saveUser, removeUser } from '../utils/storage';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = getUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    if (username && password) {
      const userData = {
        id: 1,
        username: username,
        name: 'Nguyễn Văn A',
        email: 'admin@example.com',
        role: 'admin',
        phone: '0901234567',
        token: 'mock-token-' + Date.now()
      };
      setUser(userData);
      saveUser(userData);
      return { success: true };
    }
    return { success: false, error: 'Sai tên đăng nhập hoặc mật khẩu' };
  };

  const logout = () => {
    setUser(null);
    removeUser();
    navigate('/login');
  };

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  };
};