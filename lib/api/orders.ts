import apiClient from './client';

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: string;
  Product?: {
    id: number;
    name: string;
    price: string;
  };
}

export interface Order {
  id: number;
  store_id: number;
  customer_id?: number;
  total: string;
  status: 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled';
  payment_status: 'unpaid' | 'paid' | 'refunded' | 'partial';
  created_at?: string;
  Store?: {
    id: number;
    name: string;
  };
  Customer?: {
    id: number;
    name: string;
    email: string;
  };
  OrderItems?: OrderItem[];
}

export interface OrderFilters {
  store_id: number;
  status?: string;
  payment_status?: string;
  customer_id?: number;
}

export interface CreateOrderItem {
  product_id: number;
  quantity: number;
  price: number;
}

export interface CreateOrderData {
  store_id: number;
  customer_id?: number;
  items: CreateOrderItem[];
  status?: string;
  payment_status?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
}

export const ordersService = {
  // Listar órdenes
  async getOrders(filters: OrderFilters): Promise<ApiResponse<{ orders: Order[] }>> {
    const params = new URLSearchParams();
    params.append('store_id', filters.store_id.toString());
    if (filters.status) params.append('status', filters.status);
    if (filters.payment_status) params.append('payment_status', filters.payment_status);
    if (filters.customer_id) params.append('customer_id', filters.customer_id.toString());

    const response = await apiClient.get<ApiResponse<{ orders: Order[] }>>(`/api/orders?${params.toString()}`);
    return response.data;
  },

  // Obtener orden por ID
  async getOrder(id: number, storeId: number): Promise<ApiResponse<{ order: Order }>> {
    const response = await apiClient.get<ApiResponse<{ order: Order }>>(`/api/orders/${id}?store_id=${storeId}`);
    return response.data;
  },

  // Crear orden
  async createOrder(data: CreateOrderData): Promise<ApiResponse<{ order: Order }>> {
    const response = await apiClient.post<ApiResponse<{ order: Order }>>('/api/orders', data);
    return response.data;
  },

  // Actualizar orden
  async updateOrder(id: number, data: {
    status?: string;
    payment_status?: string;
    customer_id?: number;
  }): Promise<ApiResponse<{ order: Order }>> {
    const response = await apiClient.put<ApiResponse<{ order: Order }>>(`/api/orders/${id}`, data);
    return response.data;
  },

  // Eliminar orden
  async deleteOrder(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/api/orders/${id}`);
    return response.data;
  },
};

