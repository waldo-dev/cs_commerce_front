import { User } from '@/lib/api/auth';

export type UserRole = 'administrador de plataforma' | 'administrador de tienda' | 'cliente' | 'CUSTOMER' | 'platform_admin' | 'super_admin' | 'admin' | 'store_admin';

export const ROLES = {
  PLATFORM_ADMIN: 'administrador de plataforma',
  PLATFORM_ADMIN_EN: 'platform_admin',
  SUPER_ADMIN_EN: 'super_admin',
  STORE_ADMIN: 'administrador de tienda',
  STORE_ADMIN_EN: 'admin',
  STORE_ADMIN_ALT: 'store_admin',
  CUSTOMER: 'cliente',
  CUSTOMER_ALT: 'CUSTOMER',
} as const;

export function isPlatformAdmin(user: User | null): boolean {
  if (!user) return false;
  return user.role === ROLES.PLATFORM_ADMIN || 
         user.role === ROLES.PLATFORM_ADMIN_EN || 
         user.role === ROLES.SUPER_ADMIN_EN;
}

export function isStoreAdmin(user: User | null): boolean {
  if (!user) return false;
  return user.role === ROLES.STORE_ADMIN || 
         user.role === ROLES.STORE_ADMIN_EN || 
         user.role === ROLES.STORE_ADMIN_ALT;
}

/**
 * Obtiene el tipo de rol del usuario
 */
export function getUserRoleType(user: User | null): 'platform' | 'store' | null {
  if (isPlatformAdmin(user)) return 'platform';
  if (isStoreAdmin(user)) return 'store';
  return null;
}

