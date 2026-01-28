"use client";

import { Card } from "@/components/ui/Card";
import { useAuth } from "@/contexts/AuthContext";
import { useState, useEffect } from "react";
import { useStores } from "@/hooks/useStores";
import { productsService } from "@/lib/api/products";
import { categoriesService } from "@/lib/api/categories";
import { ordersService } from "@/lib/api/orders";
import { Package, FolderTree, ShoppingCart, DollarSign } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();
  const { stores } = useStores();
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    pendingOrders: 0,
    monthlySales: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (stores.length > 0) {
      loadStats();
    } else {
      setLoading(false);
    }
  }, [stores]);

  const loadStats = async () => {
    try {
      setLoading(true);
      let totalProducts = 0;
      let totalCategories = 0;
      let totalPendingOrders = 0;
      let totalMonthlySales = 0;

      // Calcular estadísticas para todas las tiendas del usuario
      for (const store of stores) {
        // Productos
        const productsResponse = await productsService.getProducts({ store_id: store.id });
        if (productsResponse.success && productsResponse.data) {
          totalProducts += productsResponse.data.products.length;
        }

        // Categorías
        const categoriesResponse = await categoriesService.getCategories(store.id);
        if (categoriesResponse.success && categoriesResponse.data) {
          totalCategories += categoriesResponse.data.categories.length;
        }

        // Órdenes pendientes
        const pendingOrdersResponse = await ordersService.getOrders({
          store_id: store.id,
          status: 'pending',
        });
        if (pendingOrdersResponse.success && pendingOrdersResponse.data) {
          totalPendingOrders += pendingOrdersResponse.data.orders.length;
        }

        // Ventas del mes (órdenes completadas)
        const completedOrdersResponse = await ordersService.getOrders({
          store_id: store.id,
          status: 'completed',
        });
        if (completedOrdersResponse.success && completedOrdersResponse.data) {
          const now = new Date();
          const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
          
          completedOrdersResponse.data.orders.forEach((order) => {
            const orderDate = order.created_at ? new Date(order.created_at) : null;
            if (orderDate && orderDate >= firstDayOfMonth) {
              totalMonthlySales += parseFloat(order.total);
            }
          });
        }
      }

      setStats({
        products: totalProducts,
        categories: totalCategories,
        pendingOrders: totalPendingOrders,
        monthlySales: totalMonthlySales,
      });
    } catch (error) {
      // Error silencioso - las estadísticas simplemente no se cargarán
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Bienvenido, {user?.name || 'Usuario'}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <div className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Total de Productos</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.products}</p>
                  </div>
                  <Package className="w-12 h-12 text-blue-500" />
                </div>
              </div>
            </Card>
            
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Categorías</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.categories}</p>
                  </div>
                  <FolderTree className="w-12 h-12 text-green-500" />
                </div>
              </div>
            </Card>
            
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Órdenes Pendientes</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.pendingOrders}</p>
                  </div>
                  <ShoppingCart className="w-12 h-12 text-orange-500" />
                </div>
              </div>
            </Card>
            
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Ventas del Mes</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">
                      ${stats.monthlySales.toLocaleString('es-CL')}
                    </p>
                  </div>
                  <DollarSign className="w-12 h-12 text-purple-500" />
                </div>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Resumen de Tiendas</h2>
                <div className="space-y-4">
                  {stores.length === 0 ? (
                    <p className="text-gray-500 text-sm">No tienes tiendas disponibles</p>
                  ) : (
                    stores.map((store) => (
                      <div key={store.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="text-sm font-medium text-gray-900">{store.name}</span>
                        <span className="text-xs text-gray-500">{store.domain}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </Card>
            
            <Card>
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Información de Cuenta</h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Compañía</p>
                    <p className="text-sm font-medium text-gray-900">
                      {user?.Company?.name || 'Sin compañía'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Plan</p>
                    <p className="text-sm font-medium text-gray-900">
                      {user?.Company?.plan || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-sm font-medium text-gray-900">{user?.email}</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
