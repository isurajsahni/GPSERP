'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USERS } from '@/lib/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('gpsfdk_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid email or password');
    if (found.status !== 'Active') throw new Error('Account is deactivated. Contact admin.');
    const { password: _, ...safeUser } = found;
    const withToken = { ...safeUser, token: btoa(JSON.stringify({ id: safeUser.id, role: safeUser.role, exp: Date.now() + 86400000 })) };
    setUser(withToken);
    localStorage.setItem('gpsfdk_user', JSON.stringify(withToken));
    return withToken;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('gpsfdk_user');
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('gpsfdk_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
