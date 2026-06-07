export interface Producto {
  id: number;
  nombre: string;
  descripcion?: string | null;
  precio: number;
  imagenUrl?: string | null;
}

export interface CrearProducto {
  nombre: string;
  descripcion?: string | null;
  precio: number;
}

export interface ActualizarProducto {
  nombre: string;
  descripcion?: string | null;
  precio: number;
}
