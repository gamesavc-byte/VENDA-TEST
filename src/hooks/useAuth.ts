import { useState, useEffect } from 'react';
import { User, AuthState } from '../types/auth';

const ADMIN_CREDENTIALS = {
  username: 'ADMEC',
  password: 'MEC753'
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false
  });

  useEffect(() => {
    const savedAuth = localStorage.getItem('automax_auth');
    if (savedAuth) {
      try {
        const parsedAuth = JSON.parse(savedAuth);
        setAuthState(parsedAuth);
      } catch (error) {
        localStorage.removeItem('automax_auth');
      }
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const user: User = { username, role: 'admin' };
      const newAuthState: AuthState = { user, isAuthenticated: true };
      
      setAuthState(newAuthState);
      localStorage.setItem('automax_auth', JSON.stringify(newAuthState));
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false });
    localStorage.removeItem('automax_auth');
  };

  const isAdmin = () => {
    return authState.isAuthenticated && authState.user?.role === 'admin';
  };

  return {
    ...authState,
    isAuthenticated: authState.isAuthenticated,
    isAdmin: authState.isAuthenticated && authState.user?.role === 'admin',
    username: authState.user?.username,
    login,
    logout,
  };
};