import apiClient from './client';

export interface Customer {
  id: number;
  name?: string;
  email?: string;
  phone?: string;
  store_id: number;
  created_at?: string;
  Store?: {
    id: number;
    name: string;
  };
}

export interface CustomerFilters {
  store_id: number;
  search?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
}

export const customersService = {
  // Listar clientes
  async getCustomers(filters: CustomerFilters): Promise<ApiResponse<{ customers: Customer[] }>> {
    const params = new URLSearchParams();
    params.append('store_id', filters.store_id.toString());
    if (filters.search) params.append('search', filters.search);

    const response = await apiClient.get<ApiResponse<{ customers: Customer[] }>>(`/api/customers?${params.toString()}`);
    return response.data;
  },

  // Obtener cliente por ID
  async getCustomer(id: number, storeId: number): Promise<ApiResponse<{ customer: Customer }>> {
    const response = await apiClient.get<ApiResponse<{ customer: Customer }>>(`/api/customers/${id}?store_id=${storeId}`);
    return response.data;
  },

  // Crear cliente
  async createCustomer(data: {
    store_id: number;
    name?: string;
    email?: string;
    phone?: string;
  }): Promise<ApiResponse<{ customer: Customer }>> {
    const response = await apiClient.post<ApiResponse<{ customer: Customer }>>('/api/customers', data);
    return response.data;
  },

  // Actualizar cliente
  async updateCustomer(id: number, data: {
    name?: string;
    email?: string;
    phone?: string;
  }): Promise<ApiResponse<{ customer: Customer }>> {
    const response = await apiClient.put<ApiResponse<{ customer: Customer }>>(`/api/customers/${id}`, data);
    return response.data;
  },

  // Eliminar cliente
  async deleteCustomer(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/api/customers/${id}`);
    return response.data;
  },
};

