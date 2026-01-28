import apiClient from './client';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  company_id: number;
  role?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  company_id: number;
  createdAt: string;
  updatedAt: string;
  Company?: {
    id: number;
    name: string;
    plan: string;
    email?: string;
  };
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
}

// Servicios de autenticación
export const authService = {
  // Login
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/api/auth/login', credentials);
    
    if (response.data.success && response.data.data) {
      // Guardar token y usuario en localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
      }
    }
    
    return response.data;
  },

  // Registro
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/api/auth/register', data);
    
    if (response.data.success && response.data.data) {
      // Guardar token y usuario en localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
      }
    }
    
    return response.data;
  },

  // Verificar token
  async verifyToken(): Promise<ApiResponse<{ user: User }>> {
    const response = await apiClient.get<ApiResponse<{ user: User }>>('/api/auth/verify');
    return response.data;
  },

  // Obtener perfil
  async getProfile(): Promise<ApiResponse<{ user: User }>> {
    const response = await apiClient.get<ApiResponse<{ user: User }>>('/api/auth/profile');
    return response.data;
  },

  // Actualizar perfil
  async updateProfile(data: { name?: string; email?: string }): Promise<ApiResponse<{ user: User }>> {
    const response = await apiClient.put<ApiResponse<{ user: User }>>('/api/auth/profile', data);
    
    // Actualizar usuario en localStorage si se actualiza exitosamente
    if (response.data.success && response.data.data?.user) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
      }
    }
    
    return response.data;
  },

  // Cambiar contraseña
  async changePassword(data: { currentPassword: string; newPassword: string }): Promise<ApiResponse<null>> {
    const response = await apiClient.put<ApiResponse<null>>('/api/auth/change-password', data);
    return response.data;
  },

  // Logout
  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  // Obtener usuario del localStorage
  getStoredUser(): User | null {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          return JSON.parse(userStr);
        } catch {
          return null;
        }
      }
    }
    return null;
  },

  // Obtener token del localStorage
  getStoredToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  },
};

