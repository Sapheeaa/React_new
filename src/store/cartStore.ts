import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, CartState } from '../types/cart';

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id);
          if (existing) {
            const updateItems = state.items.map((item) => {
              if (item.id === product.id) {
                return { ...item, quantity: item.quantity + 1 };
              }
              return item;
            });

            return { items: updateItems };
          }

          const newItem: CartItem = { ...product, quantity: 1 };
          const updatedItems = [...state.items, newItem];
          return { items: updatedItems };
        }),

      removeItem: (id) =>
        set((state) => {
          const updateItems = state.items.filter((item) => item.id !== id);
          return { items: updateItems };
        }),

      setQuantity: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            const updatedItems = state.items.filter((item) => item.id !== id);
            return { items: updatedItems };
          }

          const updatedItems = state.items.map((item) => {
            if (item.id === id) {
              return { ...item, quantity };
            }
            return item;
          });
          return { items: updatedItems };
        }),
    }),
    { name: 'cart-storage' },
  ),
);
