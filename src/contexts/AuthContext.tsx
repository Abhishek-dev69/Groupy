import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginCredentials } from '../models/auth';
import { authService } from '../api/auth';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { toast } from 'react-toastify';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useLocalStorage<string | null>('auth_token', null);

  const isAuthenticated = !!user && !!token;

  useEffect(() => {
    const initializeAuth = async () => {
      if (token) {
        try {
          // TODO: Implement token validation and user fetching
          const userData = await authService.getCurrentUser();
          setUser(userData);
        } catch (error) {
          console.error('Auth initialization failed:', error);
          setToken(null);
          toast.error('Session expired. Please log in again.');
        }
      }
      setIsLoading(false);
    };

    // Listen for auth failures from API client
    const handleAuthLogout = () => {
      setToken(null);
      setUser(null);
      toast.error('Session expired. Please log in again.');
    };

    window.addEventListener('auth:logout', handleAuthLogout);
    initializeAuth();

    return () => {
      window.removeEventListener('auth:logout', handleAuthLogout);
    };
  }, [token, setToken]);

  const login = async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true);
      const response = await authService.login(credentials);
      setToken(response.token);
      setUser(response.user);
      toast.success('Welcome back!');
    } catch (error) {
      toast.error('Login failed. Please check your credentials.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    try {
      setIsLoading(true);
      // TODO: Implement Google OAuth flow
      const response = await authService.loginWithGoogle();
      setToken(response.token);
      setUser(response.user);
      toast.success('Welcome!');
    } catch (error) {
      toast.error('Google login failed.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithApple = async () => {
    try {
      setIsLoading(true);
      // TODO: Implement Apple OAuth flow
      const response = await authService.loginWithApple();
      setToken(response.token);
      setUser(response.user);
      toast.success('Welcome!');
    } catch (error) {
      toast.error('Apple login failed.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Clear local state first to ensure UI updates immediately
      setToken(null);
      setUser(null);
      
      // Then call backend logout endpoint
      await authService.logout();
      toast.info('You have been logged out.');
    } catch (error) {
      // Even if backend logout fails, we've already cleared local state
      console.error('Logout error:', error);
      toast.warn('Logged out locally. Some cleanup may have failed.');
    }
  };

  const updateUser = (userData: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...userData } : null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    loginWithGoogle,
    loginWithApple,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};