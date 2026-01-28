import apiClient from './client';

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: string;
  stock: number;
  image?: string;
  store_id: number;
  category_id?: number;
  created_at?: string;
  Store?: {
    id: number;
    name: string;
  };
  Category?: {
    id: number;
    name: string;
  };
}

export interface ProductFilters {
  store_id: number;
  category_id?: number;
  search?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
}

export const productsService = {
  // Listar productos
  async getProducts(filters: ProductFilters): Promise<ApiResponse<{ products: Product[] }>> {
    const params = new URLSearchParams();
    params.append('store_id', filters.store_id.toString());
    if (filters.category_id) params.append('category_id', filters.category_id.toString());
    if (filters.search) params.append('search', filters.search);

    const response = await apiClient.get<ApiResponse<{ products: Product[] }>>(`/api/products?${params.toString()}`);
    return response.data;
  },

  // Obtener producto por ID
  async getProduct(id: number, storeId: number): Promise<ApiResponse<{ product: Product }>> {
    const response = await apiClient.get<ApiResponse<{ product: Product }>>(`/api/products/${id}?store_id=${storeId}`);
    return response.data;
  },

  // Crear producto
  async createProduct(data: {
    store_id: number;
    category_id?: number;
    name: string;
    description?: string;
    price: number;
    stock?: number;
    image?: string;
  }): Promise<ApiResponse<{ product: Product }>> {
    const response = await apiClient.post<ApiResponse<{ product: Product }>>('/api/products', data);
    return response.data;
  },

  // Actualizar producto
  async updateProduct(id: number, data: {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;
    category_id?: number;
    image?: string;
  }): Promise<ApiResponse<{ product: Product }>> {
    const response = await apiClient.put<ApiResponse<{ product: Product }>>(`/api/products/${id}`, data);
    return response.data;
  },

  // Eliminar producto
  async deleteProduct(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/api/products/${id}`);
    return response.data;
  },
};

