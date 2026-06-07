import { useCallback, useEffect, useState } from 'react';
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  listarProductos,
} from '../api/productos';
import type { Producto } from '../types/producto';
import './ProductosPage.css';

type FormState = {
  nombre: string;
  precio: string;
};

const emptyForm: FormState = { nombre: '', precio: '' };

export function ProductosPage() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProductos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listarProductos();
      setProductos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudieron cargar los productos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProductos();
  }, [loadProductos]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function startEdit(producto: Producto) {
    setEditingId(producto.id);
    setForm({
      nombre: producto.nombre,
      precio: String(producto.precio),
    });
    setError(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);

    const precio = Number(form.precio);
    if (!form.nombre.trim() || Number.isNaN(precio) || precio <= 0) {
      setError('Completá nombre y un precio mayor a cero.');
      setSaving(false);
      return;
    }

    try {
      if (editingId === null) {
        await crearProducto({ nombre: form.nombre.trim(), precio });
      } else {
        await actualizarProducto(editingId, { nombre: form.nombre.trim(), precio });
      }

      resetForm();
      await loadProductos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el producto.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number, nombre: string) {
    if (!window.confirm(`¿Eliminar "${nombre}"?`)) {
      return;
    }

    setError(null);
    try {
      await eliminarProducto(id);
      if (editingId === id) {
        resetForm();
      }
      await loadProductos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo eliminar el producto.');
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>ABM de Productos</h1>
        <p>Frontend React consumiendo la API REST en capas.</p>
      </header>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <section className="panel">
        <h2>{editingId === null ? 'Nuevo producto' : `Editar producto #${editingId}`}</h2>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Nombre
            <input
              type="text"
              value={form.nombre}
              onChange={(event) => setForm({ ...form, nombre: event.target.value })}
              placeholder="Ej: Notebook"
              required
            />
          </label>
          <label>
            Precio
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={form.precio}
              onChange={(event) => setForm({ ...form, precio: event.target.value })}
              placeholder="Ej: 1500"
              required
            />
          </label>
          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {saving ? 'Guardando…' : editingId === null ? 'Crear' : 'Actualizar'}
            </button>
            {editingId !== null && (
              <button type="button" className="secondary" onClick={resetForm} disabled={saving}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="panel">
        <h2>Listado</h2>
        {loading ? (
          <p className="muted">Cargando productos…</p>
        ) : productos.length === 0 ? (
          <p className="muted">No hay productos cargados.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.id}</td>
                  <td>{producto.nombre}</td>
                  <td>${producto.precio.toFixed(2)}</td>
                  <td className="actions">
                    <button type="button" onClick={() => startEdit(producto)}>
                      Editar
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => void handleDelete(producto.id, producto.nombre)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
