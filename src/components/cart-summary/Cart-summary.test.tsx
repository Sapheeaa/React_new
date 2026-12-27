// src/components/CartSummary/CartSummary.test.tsx

import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CartSummary } from './Cart-summary';
import { useCartStore } from '../../store/cart-store';

const product = { id: 1, title: 'Футболка', price: 1000, image: 'img.jpg' };

beforeEach(() => {
  useCartStore.setState({ items: [] });
  localStorage.clear();
});

describe('CartSummary', () => {
  it('показывает пустое состояние', () => {
    render(<CartSummary />);
    expect(screen.getByText('Корзина пуста')).toBeInTheDocument();
  });

  it('рендерит товар и сумму', () => {
    useCartStore.getState().addItem(product);
    render(<CartSummary />);

    expect(screen.getByText('Футболка')).toBeInTheDocument();
    expect(screen.getByText('$1000.00', { selector: 'strong' })).toBeInTheDocument();
  });

  it('увеличивает количество по кнопке +', () => {
    useCartStore.getState().addItem(product);
    render(<CartSummary />);

    fireEvent.click(screen.getByLabelText(/увеличить/iu));
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it('удаляет товар при quantity <= 0 по кнопке −', () => {
    useCartStore.getState().addItem(product);
    render(<CartSummary />);

    fireEvent.click(screen.getByLabelText(/уменьшить/iu));
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('удаляет товар по кнопке ×', () => {
    useCartStore.getState().addItem(product);
    render(<CartSummary />);

    fireEvent.click(screen.getByLabelText(/удалить/iu));
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
