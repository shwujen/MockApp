import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  token: string | null;
  username: string | null;
  role: string | null;
  login: (token: string, user: { username: string; role: string }) => void;
  logout: (message?: string) => void;
  authMessage: string | null;
  clearAuthMessage: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [username, setUsername] = useState<string | null>(localStorage.getItem('user_name'));
  const [role, setRole] = useState<string | null>(localStorage.getItem('user_role'));
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const login = (newToken: string, user: { username: string; role: string }) => {
    setToken(newToken);
    setUsername(user.username);
    setRole(user.role);
    localStorage.setItem('token', newToken);
    localStorage.setItem('user_name', user.username);
    localStorage.setItem('user_role', user.role);
    setAuthMessage(null);
  };

  const logout = (message?: string) => {
    setToken(null);
    setUsername(null);
    setRole(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_role');
    if (message) {
      setAuthMessage(message);
    }
    navigate('/login');
  };

  const clearAuthMessage = () => setAuthMessage(null);

  // Axios interceptor for 401 handling globally
  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          const msg = error.response?.data?.message || '認證已過期，請重新登入';
          logout(msg);
        }
        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ token, username, role, login, logout, authMessage, clearAuthMessage }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
