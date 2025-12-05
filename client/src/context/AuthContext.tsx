import { createContext, useContext, useEffect, useState } from 'react';
import { api, setAuthToken } from '../api/http';
import type { UserProfile } from '../types';

interface AuthResponse {
  token: string;
  user: UserProfile;
}

interface AuthContextValue {
  user: UserProfile | null;
  token: string | null;
  loading: boolean;
  login: (body: { email: string; password: string }) => Promise<void>;
  register: (body: {
    name: string;
    email: string;
    password: string;
    favoriteSport?: string;
  }) => Promise<void>;
  googleLogin: (credential: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const getInitialToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('playbook-token');
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(getInitialToken());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        setAuthToken(token);
        const { data } = await api.get('/api/auth/me');
        setUser(data.user);
      } catch (error) {
        console.warn('Failed to load profile', error);
        setAuthToken(null);
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, [token]);

  const handleAuthSuccess = (payload: AuthResponse) => {
    setAuthToken(payload.token);
    setToken(payload.token);
    setUser(payload.user);
  };

  const login = async (body: { email: string; password: string }) => {
    const { data } = await api.post<AuthResponse>('/api/auth/login', body);
    handleAuthSuccess(data);
  };

  const register = async (body: {
    name: string;
    email: string;
    password: string;
    favoriteSport?: string;
  }) => {
    const { data } = await api.post<AuthResponse>('/api/auth/register', body);
    handleAuthSuccess(data);
  };

  const googleLogin = async (credential: string) => {
    const { data } = await api.post<AuthResponse>('/api/auth/google', { credential });
    handleAuthSuccess(data);
  };

  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
    } catch (error) {
      console.warn('Logout warning', error);
    } finally {
      setAuthToken(null);
      setToken(null);
      setUser(null);
    }
  };

  const refreshProfile = async () => {
    if (!token) return;
    const { data } = await api.get('/api/auth/me');
    setUser(data.user);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        googleLogin,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};


