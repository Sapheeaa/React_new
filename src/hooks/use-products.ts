import { useEffect, useState } from 'react';
import { PRODUCTS_ENDPOINT } from '../constants/api';
import { ERROR_MESSAGES } from '../constants/messages';
import type { Product } from '../types/product';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const response = await fetch(PRODUCTS_ENDPOINT, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data: Product[] = await response.json();
        setProducts(data);
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(toUserMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  return { products, loading, error };
};

const toUserMessage = (err: unknown): string => {
  if (err instanceof TypeError) return ERROR_MESSAGES.network;
  if (err instanceof Error && err.message.startsWith('HTTP ')) return ERROR_MESSAGES.server;
  if (err instanceof SyntaxError) return ERROR_MESSAGES.parse;
  return ERROR_MESSAGES.unknown;
};
