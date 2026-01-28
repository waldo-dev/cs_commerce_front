"use client";

import { Card } from "@/components/ui/Card";
import { useAuth } from "@/contexts/AuthContext";
import { Building2, Users, Package, ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function PlatformDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard de Plataforma</h1>
        <p className="text-gray-600 mt-2">
          Bienvenido, {user?.name || 'Administrador'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href="/platform/tiendas">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Total de Tiendas</h3>
                  <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
                </div>
                <Building2 className="w-12 h-12 text-blue-500" />
              </div>
            </div>
          </Card>
        </Link>
        
        <Link href="/platform/usuarios">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Total de Usuarios</h3>
                  <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
                </div>
                <Users className="w-12 h-12 text-green-500" />
              </div>
            </div>
          </Card>
        </Link>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Total de Productos</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
              </div>
              <Package className="w-12 h-12 text-purple-500" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Total de Órdenes</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
              </div>
              <ShoppingCart className="w-12 h-12 text-orange-500" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Tiendas Recientes</h2>
            <div className="space-y-4">
              <p className="text-gray-500 text-sm">No hay tiendas registradas</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Usuarios Recientes</h2>
            <div className="space-y-4">
              <p className="text-gray-500 text-sm">No hay usuarios registrados</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

