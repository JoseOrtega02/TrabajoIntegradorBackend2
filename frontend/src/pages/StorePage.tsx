import { useEffect, useState } from 'react';
import { listarProductos } from '../api/productos';
import { BentoGrid } from '../components/store/BentoGrid';
import { ProductCard } from '../components/store/ProductCard';
import type { Producto } from '../types/producto';

export function StorePage() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void listarProductos()
      .then(setProductos)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'No se pudo cargar la tienda.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="brutal-page">
      <section className="store-hero brutal-panel" style={{ marginBottom: '1rem' }}>
        <h1 className="brutal-title">Catálogo Brutal</h1>
        <p className="brutal-subtitle">
          Grid bento asimétrico. Productos reales desde la API REST en capas.
        </p>
      </section>

      {error && <div className="brutal-alert">{error}</div>}

      {loading ? (
        <p className="brutal-muted">Cargando catálogo…</p>
      ) : productos.length === 0 ? (
        <p className="brutal-muted">No hay productos publicados.</p>
      ) : (
        <BentoGrid>
          {productos.map((producto, index) => (
            <ProductCard key={producto.id} producto={producto} featured={index === 0} />
          ))}
        </BentoGrid>
      )}
    </div>
  );
}
