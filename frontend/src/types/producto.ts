export interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

export interface CrearProducto {
  nombre: string;
  precio: number;
}

export interface ActualizarProducto {
  nombre: string;
  precio: number;
}
