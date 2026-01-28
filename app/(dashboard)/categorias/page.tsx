"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { categoriesService, Category } from "@/lib/api/categories";
import { useStores } from "@/hooks/useStores";

export default function CategoriasPage() {
  const { stores, loading: storesLoading } = useStores();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStore, setSelectedStore] = useState<number | null>(null);

  useEffect(() => {
    if (stores.length > 0 && !selectedStore) {
      setSelectedStore(stores[0].id);
    }
  }, [stores]);

  useEffect(() => {
    if (selectedStore) {
      loadCategories();
    }
  }, [selectedStore]);

  const loadCategories = async () => {
    if (!selectedStore) return;

    try {
      setLoading(true);
      setError(null);
      const response = await categoriesService.getCategories(selectedStore);

      if (response.success && response.data) {
        setCategories(response.data.categories);
      } else {
        setError(response.message || 'Error al cargar categorías');
      }
    } catch (err: any) {
      setError(err.message || 'Error al cargar categorías');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta categoría?')) {
      return;
    }

    try {
      const response = await categoriesService.deleteCategory(id);
      if (response.success) {
        setCategories(categories.filter(c => c.id !== id));
      } else {
        alert(response.message || 'Error al eliminar categoría');
      }
    } catch (err: any) {
      alert(err.message || 'Error al eliminar categoría');
    }
  };

  if (storesLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-gray-600">Cargando tiendas...</p>
        </div>
      </div>
    );
  }

  if (stores.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Categorías</h1>
          <p className="text-gray-600 mt-2">Organiza tus productos por categorías</p>
        </div>
        <Card>
          <div className="p-6 text-center">
            <p className="text-gray-500">No tienes tiendas disponibles. Crea una tienda primero.</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Categorías</h1>
          <p className="text-gray-600 mt-2">Organiza tus productos por categorías</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Nueva Categoría
        </Button>
      </div>

      {stores.length > 1 && (
        <Card>
          <div className="p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Seleccionar Tienda
            </label>
            <select
              value={selectedStore || ''}
              onChange={(e) => setSelectedStore(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name}
                </option>
              ))}
            </select>
          </div>
        </Card>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-gray-600">Cargando categorías...</p>
        </div>
      ) : categories.length === 0 ? (
        <Card>
          <div className="p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Sin categorías</h3>
            <p className="text-sm text-gray-500">Crea tu primera categoría para organizar tus productos</p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card key={category.id} className="hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {category.Store && (
                  <p className="text-sm text-gray-500">Tienda: {category.Store.name}</p>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
