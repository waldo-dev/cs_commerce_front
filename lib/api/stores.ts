import apiClient from './client';

export interface Store {
  id: number;
  name: string;
  domain: string;
  theme: string;
  company_id: number;
  created_at?: string;
  Company?: {
    id: number;
    name: string;
    plan: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
}

export const storesService = {
  // Listar todas las tiendas
  async getStores(): Promise<ApiResponse<{ stores: Store[] }>> {
    const response = await apiClient.get<ApiResponse<{ stores: Store[] }>>('/api/stores');
    return response.data;
  },

  // Obtener tienda por ID
  async getStore(id: number): Promise<ApiResponse<{ store: Store }>> {
    const response = await apiClient.get<ApiResponse<{ store: Store }>>(`/api/stores/${id}`);
    return response.data;
  },

  // Crear tienda
  async createStore(data: { name: string; domain: string; theme?: string }): Promise<ApiResponse<{ store: Store }>> {
    const response = await apiClient.post<ApiResponse<{ store: Store }>>('/api/stores', data);
    return response.data;
  },

  // Actualizar tienda
  async updateStore(id: number, data: { name?: string; domain?: string; theme?: string }): Promise<ApiResponse<{ store: Store }>> {
    const response = await apiClient.put<ApiResponse<{ store: Store }>>(`/api/stores/${id}`, data);
    return response.data;
  },

  // Eliminar tienda
  async deleteStore(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/api/stores/${id}`);
    return response.data;
  },
};

