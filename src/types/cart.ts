export interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}
export interface CartState {
  items: CartItem[];

  addItem: (product: Omit<CartItem, 'quantity'>) => void;

  removeItem: (id: number) => void;

  setQuantity: (id: number, quantity: number) => void;
}
