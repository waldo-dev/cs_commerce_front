import apiClient from './client';

export interface Shipment {
  id: number;
  order_id: number;
  address?: string;
  city?: string;
  tracking_code?: string;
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

export const shipmentsService = {
  // Listar envíos
  async getShipments(orderId: number): Promise<ApiResponse<{ shipments: Shipment[] }>> {
    const response = await apiClient.get<ApiResponse<{ shipments: Shipment[] }>>(`/api/shipments?order_id=${orderId}`);
    return response.data;
  },

  // Obtener envío por ID
  async getShipment(id: number): Promise<ApiResponse<{ shipment: Shipment }>> {
    const response = await apiClient.get<ApiResponse<{ shipment: Shipment }>>(`/api/shipments/${id}`);
    return response.data;
  },

  // Crear envío
  async createShipment(data: {
    order_id: number;
    address?: string;
    city?: string;
    tracking_code?: string;
    status?: string;
  }): Promise<ApiResponse<{ shipment: Shipment }>> {
    const response = await apiClient.post<ApiResponse<{ shipment: Shipment }>>('/api/shipments', data);
    return response.data;
  },

  // Actualizar envío
  async updateShipment(id: number, data: {
    address?: string;
    city?: string;
    tracking_code?: string;
    status?: string;
  }): Promise<ApiResponse<{ shipment: Shipment }>> {
    const response = await apiClient.put<ApiResponse<{ shipment: Shipment }>>(`/api/shipments/${id}`, data);
    return response.data;
  },

  // Eliminar envío
  async deleteShipment(id: number): Promise<ApiResponse<null>> {
    const response = await apiClient.delete<ApiResponse<null>>(`/api/shipments/${id}`);
    return response.data;
  },
};

