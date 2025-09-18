import { useAuth as useAuthContext } from '../auth-context';

// Re-export the main useAuth hook for convenience
export { useAuth } from '../auth-context';

// Additional custom hooks for specific auth operations
export const useAuthActions = () => {
  const { login, register, logout, refreshUser } = useAuthContext();
  
  return {
    login,
    register,
    logout,
    refreshUser,
  };
};

export const useAuthState = () => {
  const { user, token, isLoading, isAuthenticated } = useAuthContext();
  
  return {
    user,
    token,
    isLoading,
    isAuthenticated,
  };
};

export const useUser = () => {
  const { user } = useAuthContext();
  return user;
};

export const useIsAuthenticated = () => {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated;
};

export const useIsLoading = () => {
  const { isLoading } = useAuthContext();
  return isLoading;
};
