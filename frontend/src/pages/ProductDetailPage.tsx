import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { resolveImageUrl } from '../api/config';
import { obtenerProducto } from '../api/productos';
import { useCart } from '../context/CartContext';
import type { Producto } from '../types/producto';

export function ProductDetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [producto, setProducto] = useState<Producto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const productId = Number(id);
    if (Number.isNaN(productId)) {
      setError('Producto inválido.');
      setLoading(false);
      return;
    }

    void obtenerProducto(productId)
      .then(setProducto)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Producto no encontrado.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="brutal-page brutal-muted">Cargando producto…</p>;
  }

  if (error || !producto) {
    return (
      <div className="brutal-page">
        <div className="brutal-alert">{error ?? 'Producto no encontrado.'}</div>
        <Link to="/" className="brutal-btn ghost" style={{ marginTop: '1rem', display: 'inline-block' }}>
          Volver
        </Link>
      </div>
    );
  }

  const imageUrl = resolveImageUrl(producto.imagenUrl);

  return (
    <div className="brutal-page">
      <div className="detail-grid">
        <div className="brutal-panel detail-media">
          {imageUrl ? (
            <img src={imageUrl} alt={producto.nombre} />
          ) : (
            <div className="detail-placeholder">SIN IMAGEN</div>
          )}
        </div>
        <div className="brutal-panel detail-info">
          <p className="detail-price">${producto.precio.toLocaleString('es-AR')}</p>
          <h1 className="brutal-title">{producto.nombre}</h1>
          <p className="brutal-subtitle">{producto.descripcion ?? 'Sin descripción.'}</p>
          <div className="brutal-actions" style={{ marginTop: '1.5rem' }}>
            <button type="button" className="brutal-btn" onClick={() => addItem(producto)}>
              Agregar al carrito
            </button>
            <Link to="/carrito" className="brutal-btn secondary">
              Ir al carrito
            </Link>
          </div>
        </div>
      </div>
      <style>{`
        .detail-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 1rem;
        }
        .detail-media {
          padding: 0;
          overflow: hidden;
          min-height: 420px;
        }
        .detail-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .detail-placeholder {
          min-height: 420px;
          display: grid;
          place-items: center;
          font-family: var(--font-display);
          font-size: 2rem;
          background: var(--accent-alt);
        }
        .detail-price {
          margin: 0 0 0.75rem;
          font-weight: 700;
          background: var(--ink);
          color: var(--surface);
          display: inline-block;
          padding: 0.35rem 0.6rem;
        }
        @media (max-width: 800px) {
          .detail-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
