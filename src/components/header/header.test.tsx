import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from './header';
import { ThemeProvider } from '../../context/theme-context';
import { useCartStore } from '../../store/cart-store';

const product = {
  id: 1,
  title: 'Футболка',
  price: 1000,
  image: 'img.jpg',
};

const renderHeader = () =>
  render(
    <ThemeProvider>
      <Header />
    </ThemeProvider>,
  );

beforeEach(() => {
  useCartStore.setState({ items: [] });
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('Header', () => {
  it('показывает бейдж с общим количеством штук', () => {
    useCartStore.getState().addItem(product);
    useCartStore.getState().addItem(product);
    useCartStore.getState().addItem({ ...product, id: 2, title: 'Кепка' });
    useCartStore.getState().addItem({ ...product, id: 2, title: 'Кепка' });
    useCartStore.getState().addItem({ ...product, id: 2, title: 'Кепка' });

    renderHeader();

    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('не показывает бейдж при пустой корзине', () => {
    renderHeader();
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('открывает flyout по клику на корзину', () => {
    renderHeader();

    expect(screen.queryByText('Your cart')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Your cart' }));

    expect(screen.getByText('Your cart')).toBeInTheDocument();
    expect(screen.getByLabelText('Закрыть корзину')).toBeInTheDocument();
  });

  it('закрывает flyout по кнопке ×', () => {
    renderHeader();

    fireEvent.click(screen.getByRole('button', { name: 'Your cart' }));
    expect(screen.getByLabelText('Закрыть корзину')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Закрыть корзину'));
    expect(screen.queryByText('Your cart')).not.toBeInTheDocument();
  });

  it('переключает тему по кнопке', () => {
    renderHeader();

    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.click(screen.getByRole('button', { name: 'Переключить тему' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
