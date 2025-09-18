"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { authApi, User, AuthResponse, LoginRequest, SignUpRequest, setAuthToken, getAuthToken, setUserData, getUserData, clearAuthData } from './api-client';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<{ success: boolean; message: string; errors?: any }>;
  register: (userData: SignUpRequest) => Promise<{ success: boolean; message: string; errors?: any }>;
  logout: () => Promise<void>;
  logoutAll: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user && !!token;

  // Initialize auth state from cookies
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const savedToken = getAuthToken();
        const savedUser = getUserData();

        if (savedToken && savedUser) {
          setToken(savedToken);
          setUser(savedUser);
          
          // Verify token is still valid by fetching user data
          try {
            const response = await authApi.getUser();
            if (response.success && response.data) {
              setUser(response.data.user);
              setUserData(response.data.user);
            }
          } catch (error) {
            // Token is invalid, clear auth data
            clearAuthData();
            setToken(null);
            setUser(null);
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        clearAuthData();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (credentials: LoginRequest): Promise<{ success: boolean; message: string; errors?: any }> => {
    try {
      setIsLoading(true);
      
      const response = await authApi.login(credentials);

      if (response.success && response.data) {
        const { user: userData, token: authToken } = response.data;
        
        // Store auth data
        setAuthToken(authToken);
        setUserData(userData);
        
        // Update state
        setToken(authToken);
        setUser(userData);

        return { success: true, message: response.message };
      } else {
        return { 
          success: false, 
          message: response.message || 'Login failed',
          errors: response.errors 
        };
      }
    } catch (error: any) {
      console.error('Login error:', error);
      
      if (error.response?.data) {
        return {
          success: false,
          message: error.response.data.message || 'Login failed',
          errors: error.response.data.errors
        };
      }
      
      return {
        success: false,
        message: 'Network error. Please try again.'
      };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: SignUpRequest): Promise<{ success: boolean; message: string; errors?: any }> => {
    try {
      setIsLoading(true);
      
      const response = await authApi.register(userData);

      if (response.success && response.data) {
        const { user: newUser, token: authToken } = response.data;
        
        // Store auth data
        setAuthToken(authToken);
        setUserData(newUser);
        
        // Update state
        setToken(authToken);
        setUser(newUser);

        return { success: true, message: response.message };
      } else {
        return { 
          success: false, 
          message: response.message || 'Registration failed',
          errors: response.errors 
        };
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      
      if (error.response?.data) {
        return {
          success: false,
          message: error.response.data.message || 'Registration failed',
          errors: error.response.data.errors
        };
      }
      
      return {
        success: false,
        message: 'Network error. Please try again.'
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // Call logout API if token exists
      if (token) {
        await authApi.logout();
      }
    } catch (error) {
      console.error('Logout API error:', error);
      // Continue with local logout even if API call fails
    } finally {
      // Clear auth data
      clearAuthData();
      setToken(null);
      setUser(null);
    }
  };

  const logoutAll = async (): Promise<void> => {
    try {
      // Call logout all devices API if token exists
      if (token) {
        await authApi.logoutAll();
      }
    } catch (error) {
      console.error('Logout all devices API error:', error);
      // Continue with local logout even if API call fails
    } finally {
      // Clear auth data
      clearAuthData();
      setToken(null);
      setUser(null);
    }
  };

  const refreshUser = async (): Promise<void> => {
    try {
      if (!token) return;

      const response = await authApi.getUser();
      if (response.success && response.data) {
        setUser(response.data.user);
        setUserData(response.data.user);
      }
    } catch (error) {
      console.error('Refresh user error:', error);
      // If refresh fails, logout user
      await logout();
    }
  };

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
    logoutAll,
    refreshUser,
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
