export interface CartItem {
  productoId: number;
  nombre: string;
  precio: number;
  imagenUrl?: string | null;
  quantity: number;
}
