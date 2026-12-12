import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pawhealth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('pawhealth_token') || null);
  const [loading, setLoading] = useState(true);

  const saveSession = (authToken, userData) => {
    localStorage.setItem('pawhealth_token', authToken);
    localStorage.setItem('pawhealth_user', JSON.stringify(userData));
    setToken(authToken);
    setUser(userData);
  };

  const clearSession = useCallback(() => {
    localStorage.removeItem('pawhealth_token');
    localStorage.removeItem('pawhealth_user');
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await api.get('/auth/me');
        if (res.data?.success && res.data?.user) {
          setUser(res.data.user);
          localStorage.setItem('pawhealth_user', JSON.stringify(res.data.user));
        } else {
          clearSession();
        }
      } catch {
        clearSession();
      } finally {
        setLoading(false);
      }
    };
    verifyUser();
  }, [token, clearSession]);

  const register = async (formData) => {
    const res = await api.post('/auth/register', formData);
    if (res.data?.success) {
      saveSession(res.data.token, res.data.user);
    }
    return res.data;
  };

  const login = async (credentials) => {
    const res = await api.post('/auth/login', credentials);
    if (res.data?.success) {
      saveSession(res.data.token, res.data.user);
    }
    return res.data;
  };

  const seedDemo = async () => {
    const res = await api.post('/auth/seed-demo');
    return res.data;
  };

  const logout = () => {
    clearSession();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        register,
        login,
        logout,
        seedDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};