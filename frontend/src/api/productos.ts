import type { ActualizarProducto, CrearProducto, Producto } from '../types/producto';
import { apiFetch } from './client';

export async function listarProductos(): Promise<Producto[]> {
  return apiFetch<Producto[]>('/api/productos');
}

export async function obtenerProducto(id: number): Promise<Producto> {
  return apiFetch<Producto>(`/api/productos/${id}`);
}

export async function crearProducto(dto: CrearProducto, token: string): Promise<Producto> {
  return apiFetch<Producto>(
    '/api/productos',
    { method: 'POST', body: JSON.stringify(dto) },
    token,
  );
}

export async function actualizarProducto(
  id: number,
  dto: ActualizarProducto,
  token: string,
): Promise<Producto> {
  return apiFetch<Producto>(
    `/api/productos/${id}`,
    { method: 'PUT', body: JSON.stringify(dto) },
    token,
  );
}

export async function eliminarProducto(id: number, token: string): Promise<void> {
  await apiFetch<void>(`/api/productos/${id}`, { method: 'DELETE' }, token);
}

export async function subirImagen(id: number, archivo: File, token: string): Promise<Producto> {
  const formData = new FormData();
  formData.append('archivo', archivo);

  return apiFetch<Producto>(
    `/api/productos/${id}/imagen`,
    { method: 'POST', body: formData },
    token,
  );
}
