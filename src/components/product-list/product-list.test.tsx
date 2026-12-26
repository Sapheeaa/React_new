import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { ProductList } from './product-list';
import type { Product } from '../../types/product';
import { ERROR_MESSAGES } from '../../constants/messages';

const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Футболка',
    price: 1000,
    description: 'Описание',
    category: 'clothing',
    image: 'img1.jpg',
  },
  {
    id: 2,
    title: 'Кепка',
    price: 500,
    description: 'Описание',
    category: 'clothing',
    image: 'img2.jpg',
  },
];

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockProducts),
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ProductList', () => {
  it('показывает скелетоны во время загрузки', () => {
    render(<ProductList />);
    expect(screen.queryByText('Футболка')).not.toBeInTheDocument();
  });

  it('рендерит карточки после загрузки', async () => {
    render(<ProductList />);
    await waitFor(() => expect(screen.getByText('Футболка')).toBeInTheDocument());
    expect(screen.getByText('Кепка')).toBeInTheDocument();
  });

  it('показывает ошибку при сбое запроса', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    render(<ProductList />);
    await waitFor(() => expect(screen.getByText(ERROR_MESSAGES.server)).toBeInTheDocument());
  });
});
