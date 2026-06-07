import { Link } from 'react-router-dom';
import { resolveImageUrl } from '../../api/config';
import { useCart } from '../../context/CartContext';
import type { Producto } from '../../types/producto';
import './ProductCard.css';

interface ProductCardProps {
  producto: Producto;
  featured?: boolean;
}

export function ProductCard({ producto, featured = false }: ProductCardProps) {
  const { addItem } = useCart();
  const imageUrl = resolveImageUrl(producto.imagenUrl);

  return (
    <article className={`product-card brutal-panel ${featured ? 'featured' : ''}`}>
      <div className="product-card-media">
        {imageUrl ? (
          <img src={imageUrl} alt={producto.nombre} />
        ) : (
          <div className="product-card-placeholder">SIN IMG</div>
        )}
      </div>
      <div className="product-card-body">
        <p className="product-card-price">${producto.precio.toLocaleString('es-AR')}</p>
        <h2 className="product-card-title">{producto.nombre}</h2>
        {producto.descripcion && <p className="product-card-desc">{producto.descripcion}</p>}
        <div className="product-card-actions">
          <button type="button" className="brutal-btn" onClick={() => addItem(producto)}>
            Agregar
          </button>
          <Link to={`/producto/${producto.id}`} className="brutal-btn ghost">
            Ver
          </Link>
        </div>
      </div>
    </article>
  );
}
