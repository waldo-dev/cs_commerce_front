import apiClient from './client';

export interface Payment {
  id: number;
  order_id: number;
  provider: string;
  amount: string;
  status: string;
  created_at?: string;
  Order?: {
    id: number;
    total: string;
    Store?: {
      id: number;
      name: string;
    };
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
}

export const paymentsService = {
  // Listar pagos
  async getPayments(orderId: number): Promise<ApiResponse<{ payments: Payment[] }>> {
    const response = await apiClient.get<ApiResponse<{ payments: Payment[] }>>(`/api/payments?order_id=${orderId}`);
    return response.data;
  },

  // Obtener pago por ID
  async getPayment(id: number): Promise<ApiResponse<{ payment: Payment }>> {
    const response = await apiClient.get<ApiResponse<{ payment: Payment }>>(`/api/payments/${id}`);
    return response.data;
  },

  // Crear pago
  async createPayment(data: {
    order_id: number;
    provider: string;
    amount: number;
    status?: string;
  }): Promise<ApiResponse<{ payment: Payment }>> {
    const response = await apiClient.post<ApiResponse<{ payment: Payment }>>('/api/payments', data);
    return response.data;
  },

  // Actualizar pago
  async updatePayment(id: number, data: {
    provider?: string;
    amount?: number;
    status?: string;
  }): Promise<ApiResponse<{ payment: Payment }>> {
    const response = await apiClient.put<ApiResponse<{ payment: Payment }>>(`/api/payments/${id}`, data);
    return response.data;
  },

  // Eliminar pago
  async deletePayment(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/api/payments/${id}`);
    return response.data;
  },
};

