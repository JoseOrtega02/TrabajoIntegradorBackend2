import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { resolveImageUrl } from '../api/config';
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  listarProductos,
  subirImagen,
} from '../api/productos';
import { useAuth } from '../context/AuthContext';
import type { Producto } from '../types/producto';

type FormState = {
  nombre: string;
  descripcion: string;
  precio: string;
};

const emptyForm: FormState = { nombre: '', descripcion: '', precio: '' };

export function AdminProductsPage() {
  const { token, logout } = useAuth();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProductos = useCallback(async () => {
    if (!token) {
      return;
    }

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
  }, [token]);

  useEffect(() => {
    void loadProductos();
  }, [loadProductos]);

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(imageFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setImageFile(null);
  }

  function startEdit(producto: Producto) {
    setEditingId(producto.id);
    setForm({
      nombre: producto.nombre,
      descripcion: producto.descripcion ?? '',
      precio: String(producto.precio),
    });
    setImageFile(null);
    setError(null);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!token) {
      return;
    }

    setSaving(true);
    setError(null);

    const precio = Number(form.precio);
    if (!form.nombre.trim() || Number.isNaN(precio) || precio <= 0) {
      setError('Completá nombre y un precio mayor a cero.');
      setSaving(false);
      return;
    }

    try {
      const payload = {
        nombre: form.nombre.trim(),
        descripcion: form.descripcion.trim() || null,
        precio,
      };

      let producto: Producto;
      if (editingId === null) {
        producto = await crearProducto(payload, token);
      } else {
        producto = await actualizarProducto(editingId, payload, token);
      }

      if (imageFile) {
        producto = await subirImagen(producto.id, imageFile, token);
      }

      resetForm();
      await loadProductos();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo guardar el producto.';
      if (message.includes('401')) {
        logout();
      }
      setError(message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number, nombre: string) {
    if (!token || !window.confirm(`¿Eliminar "${nombre}"?`)) {
      return;
    }

    setError(null);
    try {
      await eliminarProducto(id, token);
      if (editingId === id) {
        resetForm();
      }
      await loadProductos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo eliminar el producto.');
    }
  }

  return (
    <div className="brutal-page">
      <h1 className="brutal-title">Admin Productos</h1>
      <p className="brutal-subtitle">CRUD protegido con JWT + upload de imágenes.</p>

      {error && <div className="brutal-alert" style={{ marginTop: '1rem' }}>{error}</div>}

      <section className="brutal-panel" style={{ marginTop: '1rem' }}>
        <h2>{editingId === null ? 'Nuevo producto' : `Editar #${editingId}`}</h2>
        <form className="brutal-grid-form" onSubmit={handleSubmit}>
          <label className="brutal-label">
            Nombre
            <input
              className="brutal-input"
              value={form.nombre}
              onChange={(event) => setForm({ ...form, nombre: event.target.value })}
              required
            />
          </label>
          <label className="brutal-label">
            Descripción
            <textarea
              className="brutal-textarea"
              value={form.descripcion}
              onChange={(event) => setForm({ ...form, descripcion: event.target.value })}
              maxLength={500}
            />
          </label>
          <label className="brutal-label">
            Precio
            <input
              className="brutal-input"
              type="number"
              min="0.01"
              step="0.01"
              value={form.precio}
              onChange={(event) => setForm({ ...form, precio: event.target.value })}
              required
            />
          </label>
          <label className="brutal-label">
            Imagen (JPG, PNG, WEBP)
            <input
              className="brutal-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => setImageFile(event.target.files?.[0] ?? null)}
            />
          </label>
          {previewUrl && (
            <img src={previewUrl} alt="Preview" className="admin-preview" />
          )}
          <div className="brutal-actions">
            <button type="submit" className="brutal-btn" disabled={saving}>
              {saving ? 'Guardando…' : editingId === null ? 'Crear' : 'Actualizar'}
            </button>
            {editingId !== null && (
              <button type="button" className="brutal-btn secondary" onClick={resetForm} disabled={saving}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="brutal-panel" style={{ marginTop: '1rem' }}>
        <h2>Inventario</h2>
        {loading ? (
          <p className="brutal-muted">Cargando…</p>
        ) : productos.length === 0 ? (
          <p className="brutal-muted">Sin productos.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Img</th>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((producto) => {
                  const imageUrl = resolveImageUrl(producto.imagenUrl);
                  return (
                    <tr key={producto.id}>
                      <td>
                        {imageUrl ? (
                          <img src={imageUrl} alt={producto.nombre} className="admin-thumb" />
                        ) : (
                          '—'
                        )}
                      </td>
                      <td>{producto.id}</td>
                      <td>{producto.nombre}</td>
                      <td>${producto.precio.toLocaleString('es-AR')}</td>
                      <td>
                        <div className="brutal-actions">
                          <button type="button" className="brutal-btn ghost" onClick={() => startEdit(producto)}>
                            Editar
                          </button>
                          <button
                            type="button"
                            className="brutal-btn danger"
                            onClick={() => void handleDelete(producto.id, producto.nombre)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <style>{`
        .admin-preview {
          max-width: 200px;
          border: 3px solid var(--ink);
          box-shadow: 4px 4px 0 var(--ink);
        }
        .admin-table-wrap { overflow-x: auto; }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
        }
        .admin-table th,
        .admin-table td {
          border: 3px solid var(--ink);
          padding: 0.65rem;
          text-align: left;
          vertical-align: middle;
        }
        .admin-thumb {
          width: 56px;
          height: 56px;
          object-fit: cover;
          border: 2px solid var(--ink);
        }
      `}</style>
    </div>
  );
}
