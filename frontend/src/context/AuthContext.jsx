import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const stored = localStorage.getItem('userInfo');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setUser(parsed);
          // Verify with backend
          const res = await api.get('/auth/me');
          if (res.success && res.data) {
            const updated = { ...parsed, ...res.data };
            setUser(updated);
            localStorage.setItem('userInfo', JSON.stringify(updated));
          }
        } catch (error) {
          console.warn('Auth token verification failed:', error.message);
          localStorage.removeItem('userInfo');
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.success && res.data) {
      setUser(res.data);
      localStorage.setItem('userInfo', JSON.stringify(res.data));
    }
    return res;
  };

  const register = async (name, email, password, phone, role) => {
    const res = await api.post('/auth/register', { name, email, password, phone, role });
    if (res.success && res.data) {
      setUser(res.data);
      localStorage.setItem('userInfo', JSON.stringify(res.data));
    }
    return res;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      // Ignore logout API error
    } finally {
      setUser(null);
      localStorage.removeItem('userInfo');
    }
  };

  const updateProfile = async (data) => {
    const res = await api.put('/users/profile', data);
    if (res.success && res.data) {
      const updated = { ...user, ...res.data };
      setUser(updated);
      localStorage.setItem('userInfo', JSON.stringify(updated));
    }
    return res;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
