"use client";

import { useState, useEffect } from 'react';
import { storesService, Store } from '@/lib/api/stores';
import { useAuth } from '@/contexts/AuthContext';

export function useStores() {
  const { user } = useAuth();
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      loadStores();
    }
  }, [user]);

  const loadStores = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await storesService.getStores();
      if (response.success && response.data) {
        setStores(response.data.stores);
      } else {
        setError(response.message || 'Error al cargar tiendas');
      }
    } catch (err: any) {
      setError(err.message || 'Error al cargar tiendas');
    } finally {
      setLoading(false);
    }
  };

  return {
    stores,
    loading,
    error,
    refetch: loadStores,
  };
}

