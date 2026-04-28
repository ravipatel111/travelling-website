import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const AuthProvider = ({ children }) => {
  const [user, setUser]   = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('jd_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      const stored = localStorage.getItem('jd_user');
      if (stored) setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = useCallback((userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem('jd_token', jwtToken);
    localStorage.setItem('jd_user', JSON.stringify(userData));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('jd_token');
    localStorage.removeItem('jd_user');
  }, []);

  // Helper: authenticated fetch
  const authFetch = useCallback(async (path, options = {}) => {
    const res = await fetch(`${API}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...(options.headers || {}) },
    });
    return res;
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading, authFetch, API }}>
      {children}
    </AuthContext.Provider>
  );
};
