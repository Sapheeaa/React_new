import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useProducts } from './use-products';
import { ERROR_MESSAGES } from '../constants/messages';
import type { Product } from '../types/product';

const mockProduct: Product = {
  id: 1,
  title: 'Футболка',
  price: 1000,
  description: 'Описание',
  category: 'clothing',
  image: 'img.jpg',
};

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useProducts', () => {
  it('возвращает товары после успешного запроса', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve([mockProduct]),
      }),
    );

    const { result } = renderHook(() => useProducts());

    expect(result.current.loading).toBe(true);

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.products).toEqual([mockProduct]);
    expect(result.current.error).toBeNull();
  });

  it('возвращает ошибку при HTTP 500', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: () => Promise.resolve([mockProduct]),
      }),
    );

    const { result } = renderHook(() => useProducts());
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe(ERROR_MESSAGES.server);
    expect(result.current.products).toEqual([]);
  });

  it('возвращает ошибку сети при TypeError', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    const { result } = renderHook(() => useProducts());
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe(ERROR_MESSAGES.network);
  });
});
