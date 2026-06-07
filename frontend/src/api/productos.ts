import type { ActualizarProducto, CrearProducto, Producto } from '../types/producto';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5005';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Error HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function listarProductos(): Promise<Producto[]> {
  const response = await fetch(`${API_URL}/api/productos`);
  return handleResponse<Producto[]>(response);
}

export async function crearProducto(dto: CrearProducto): Promise<Producto> {
  const response = await fetch(`${API_URL}/api/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
  return handleResponse<Producto>(response);
}

export async function actualizarProducto(
  id: number,
  dto: ActualizarProducto,
): Promise<Producto> {
  const response = await fetch(`${API_URL}/api/productos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
  return handleResponse<Producto>(response);
}

export async function eliminarProducto(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/api/productos/${id}`, {
    method: 'DELETE',
  });
  await handleResponse<void>(response);
}
