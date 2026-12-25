import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from './ProductCard';
import { useCartStore } from '../../store/cartStore';
import type { Product } from '../../types/product';

const mockProduct: Product = {
  id: 1,
  title: 'Футболка',
  price: 1000,
  description: 'Описание',
  category: 'clothing',
  image: 'img.jpg',
};

beforeEach(() => {
  useCartStore.setState({ items: [] });
  localStorage.clear();
});

describe('ProductCard', () => {
  it('рендерит название и цену', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText('Футболка')).toBeInTheDocument();
    expect(screen.getByText('$1000.00')).toBeInTheDocument();
  });

  it('добавляет товар в корзину по клику', () => {
    render(<ProductCard product={mockProduct} />);

    fireEvent.click(screen.getByRole('button', { name: /add to cart/iu }));

    const items = useCartStore.getState().items;
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe(1);
    expect(items[0].quantity).toBe(1);
  });
});
