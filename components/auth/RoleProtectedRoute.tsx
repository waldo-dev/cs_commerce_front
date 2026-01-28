"use client";

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { isPlatformAdmin, isStoreAdmin } from '@/lib/utils/roles';

interface RoleProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: ('platform' | 'store')[];
}

export function RoleProtectedRoute({ children, allowedRoles }: RoleProtectedRouteProps) {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();
  const hasRedirected = useRef(false);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const isPlatform = isPlatformAdmin(user);
  const isStore = isStoreAdmin(user);

  const hasAccess = allowedRoles.some(role => {
    if (role === 'platform' && isPlatform) return true;
    if (role === 'store' && isStore) return true;
    return false;
  });

  useEffect(() => {
    if (!hasAccess && !hasRedirected.current) {
      hasRedirected.current = true;
      let redirectPath = '/login';
      if (isPlatform) {
        redirectPath = '/platform';
      } else if (isStore) {
        redirectPath = '/';
      }
      router.replace(redirectPath);
    }
  }, [hasAccess, isPlatform, isStore]);

  if (!hasAccess) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Redirigiendo...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
