import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem } from '../types/cart';
import type { Producto } from '../types/producto';

const STORAGE_KEY = 'ti-cart';

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  total: number;
  addItem: (producto: Producto, quantity?: number) => void;
  removeItem: (productoId: number) => void;
  updateQuantity: (productoId: number, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readStorage());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((producto: Producto, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.productoId === producto.id);
      if (existing) {
        return current.map((item) =>
          item.productoId === producto.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [
        ...current,
        {
          productoId: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          imagenUrl: producto.imagenUrl,
          quantity,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((productoId: number) => {
    setItems((current) => current.filter((item) => item.productoId !== productoId));
  }, []);

  const updateQuantity = useCallback((productoId: number, quantity: number) => {
    if (quantity <= 0) {
      setItems((current) => current.filter((item) => item.productoId !== productoId));
      return;
    }

    setItems((current) =>
      current.map((item) => (item.productoId === productoId ? { ...item, quantity } : item)),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.precio * item.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({ items, itemCount, total, addItem, removeItem, updateQuantity, clearCart }),
    [items, itemCount, total, addItem, removeItem, updateQuantity, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
}
