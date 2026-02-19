import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMe = async () => {
    try {
      const { data } = await axiosClient.get('/auth/me');
      setUser(data.user);
    } catch (_error) {
      localStorage.removeItem('planzee_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('planzee_token');
    if (token) fetchMe();
    else setLoading(false);
  }, []);

  const login = ({ token, user: userData }) => {
    localStorage.setItem('planzee_token', token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('planzee_token');
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
