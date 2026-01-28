import apiClient from './client';

export interface Company {
  id: number;
  name: string;
  plan: string;
  email?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PlatformUser {
  id: number;
  name: string;
  email: string;
  role: string;
  company_id: number;
  createdAt: string;
  updatedAt: string;
  Company?: Company;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
}

// Servicios de administración de plataforma
export const platformService = {
  // Obtener todas las tiendas (companies)
  async getCompanies(): Promise<ApiResponse<Company[]>> {
    const response = await apiClient.get<ApiResponse<Company[]>>('/api/platform/companies');
    return response.data;
  },

  // Obtener una tienda por ID
  async getCompany(id: number): Promise<ApiResponse<Company>> {
    const response = await apiClient.get<ApiResponse<Company>>(`/api/platform/companies/${id}`);
    return response.data;
  },

  // Crear una nueva tienda
  async createCompany(data: { name: string; email?: string; plan?: string }): Promise<ApiResponse<Company>> {
    const response = await apiClient.post<ApiResponse<Company>>('/api/platform/companies', data);
    return response.data;
  },

  // Actualizar una tienda
  async updateCompany(id: number, data: { name?: string; email?: string; plan?: string }): Promise<ApiResponse<Company>> {
    const response = await apiClient.put<ApiResponse<Company>>(`/api/platform/companies/${id}`, data);
    return response.data;
  },

  // Eliminar una tienda
  async deleteCompany(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/api/platform/companies/${id}`);
    return response.data;
  },

  // Obtener todos los usuarios
  async getUsers(): Promise<ApiResponse<PlatformUser[]>> {
    const response = await apiClient.get<ApiResponse<PlatformUser[]>>('/api/platform/users');
    return response.data;
  },

  // Obtener un usuario por ID
  async getUser(id: number): Promise<ApiResponse<PlatformUser>> {
    const response = await apiClient.get<ApiResponse<PlatformUser>>(`/api/platform/users/${id}`);
    return response.data;
  },

  // Crear un nuevo usuario
  async createUser(data: {
    name: string;
    email: string;
    password: string;
    company_id: number;
    role?: string;
  }): Promise<ApiResponse<PlatformUser>> {
    const response = await apiClient.post<ApiResponse<PlatformUser>>('/api/platform/users', data);
    return response.data;
  },

  // Actualizar un usuario
  async updateUser(id: number, data: {
    name?: string;
    email?: string;
    role?: string;
    company_id?: number;
  }): Promise<ApiResponse<PlatformUser>> {
    const response = await apiClient.put<ApiResponse<PlatformUser>>(`/api/platform/users/${id}`, data);
    return response.data;
  },

  // Eliminar un usuario
  async deleteUser(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/api/platform/users/${id}`);
    return response.data;
  },
};

