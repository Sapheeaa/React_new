import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from './cart-store';

const product = {
  id: 1,
  title: 'Футболка',
  price: 1000,
  image: 'img.jpg',
};

beforeEach(() => {
  useCartStore.setState({ items: [] });
  localStorage.clear();
});

describe('cartStore', () => {
  describe('addItem', () => {
    it('добавляет новый товар с quantity: 1', () => {
      useCartStore.getState().addItem(product);
      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0]).toEqual({ ...product, quantity: 1 });
    });

    it('увеличивает quantity, если товар уже в корзине', () => {
      useCartStore.getState().addItem(product);
      useCartStore.getState().addItem(product);
      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].quantity).toBe(2);
    });

    it('добавляет второй товар отдельно', () => {
      const product2 = { ...product, id: 2, title: 'Кепка' };
      useCartStore.getState().addItem(product);
      useCartStore.getState().addItem(product2);
      expect(useCartStore.getState().items).toHaveLength(2);
    });
  });

  describe('removeItem', () => {
    it('удаляет товар по id', () => {
      useCartStore.getState().addItem(product);
      useCartStore.getState().removeItem(1);
      expect(useCartStore.getState().items).toHaveLength(0);
    });

    it('не трогает другие товары', () => {
      const product2 = { ...product, id: 2, title: 'Кепка' };
      useCartStore.getState().addItem(product);
      useCartStore.getState().addItem(product2);
      useCartStore.getState().removeItem(1);
      const items = useCartStore.getState().items;
      expect(items).toHaveLength(1);
      expect(items[0].id).toBe(2);
    });
  });

  describe('setQuantity', () => {
    it('устанавливает новое количество', () => {
      useCartStore.getState().addItem(product);
      useCartStore.getState().setQuantity(1, 5);
      expect(useCartStore.getState().items[0].quantity).toBe(5);
    });

    it('удаляет товар при quantity <= 0', () => {
      useCartStore.getState().addItem(product);
      useCartStore.getState().setQuantity(1, 0);
      expect(useCartStore.getState().items).toHaveLength(0);
    });

    it('удаляет товар при отрицательном quantity', () => {
      useCartStore.getState().addItem(product);
      useCartStore.getState().setQuantity(1, -3);
      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });
});
