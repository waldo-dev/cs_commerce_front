"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService, User } from '@/lib/api/auth';
import { useRouter } from 'next/navigation';
import { isPlatformAdmin } from '@/lib/utils/roles';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    company_id: number;
    role?: string;
  }) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function redirectByRole(user: User, router: any) {
  const isPlatform = isPlatformAdmin(user);
  
  if (isPlatform) {
    router.replace('/platform');
  } else {
    router.replace('/');
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedUser = authService.getStoredUser();
    const token = authService.getStoredToken();

    if (storedUser && token) {
      authService
        .verifyToken()
        .then((response) => {
          if (response.success && response.data?.user) {
            setUser(response.data.user);
            localStorage.setItem('user', JSON.stringify(response.data.user));
            redirectByRole(response.data.user, router);
          } else {
            authService.logout();
          }
        })
        .catch(() => {
          authService.logout();
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authService.login({ email, password });
    
    if (response.success && response.data) {
      setUser(response.data.user);
      redirectByRole(response.data.user, router);
    } else {
      throw new Error(response.message || 'Error al iniciar sesión');
    }
  };

  const register = async (data: {
    name: string;
    email: string;
    password: string;
    company_id: number;
    role?: string;
  }) => {
    const response = await authService.register(data);
    
    if (response.success && response.data) {
      setUser(response.data.user);
      redirectByRole(response.data.user, router);
    } else {
      throw new Error(response.message || 'Error al registrar usuario');
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    router.push('/login');
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
      }}
    >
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
