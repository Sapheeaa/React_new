import { useEffect, useState } from 'react';
import type { Product } from '../types/product';

const ERROR_MESSAGES = {
  network: 'Не удалось подключиться к серверу. Проверьте интернет-соединение.',
  server: 'Сервер временно недоступен. Попробуйте позже.',
  parse: 'Сервер вернул некорректные данные. Попробуйте позже.',
  unknown: 'Что-то пошло не так. Попробуйте обновить страницу.',
} as const;

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        const response = await fetch('https://fakestoreapi.com/products', {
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
    }

    fetchProducts();

    return () => controller.abort();
  }, []);

  return { products, loading, error };
}

function toUserMessage(err: unknown): string {
  if (err instanceof TypeError) return ERROR_MESSAGES.network;
  if (err instanceof Error && err.message.startsWith('HTTP ')) return ERROR_MESSAGES.server;
  if (err instanceof SyntaxError) return ERROR_MESSAGES.parse;
  return ERROR_MESSAGES.unknown;
}
