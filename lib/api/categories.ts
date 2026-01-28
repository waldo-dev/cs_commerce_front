import apiClient from './client';

export interface Category {
  id: number;
  name: string;
  store_id: number;
  Store?: {
    id: number;
    name: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
}

export const categoriesService = {
  // Listar categorías
  async getCategories(storeId: number): Promise<ApiResponse<{ categories: Category[] }>> {
    const response = await apiClient.get<ApiResponse<{ categories: Category[] }>>(`/api/categories?store_id=${storeId}`);
    return response.data;
  },

  // Obtener categoría por ID
  async getCategory(id: number, storeId: number): Promise<ApiResponse<{ category: Category }>> {
    const response = await apiClient.get<ApiResponse<{ category: Category }>>(`/api/categories/${id}?store_id=${storeId}`);
    return response.data;
  },

  // Crear categoría
  async createCategory(data: { store_id: number; name: string }): Promise<ApiResponse<{ category: Category }>> {
    const response = await apiClient.post<ApiResponse<{ category: Category }>>('/api/categories', data);
    return response.data;
  },

  // Actualizar categoría
  async updateCategory(id: number, data: { name?: string }): Promise<ApiResponse<{ category: Category }>> {
    const response = await apiClient.put<ApiResponse<{ category: Category }>>(`/api/categories/${id}`, data);
    return response.data;
  },

  // Eliminar categoría
  async deleteCategory(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/api/categories/${id}`);
    return response.data;
  },
};

