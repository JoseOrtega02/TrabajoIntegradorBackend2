import { Link } from 'react-router-dom';
import { resolveImageUrl } from '../api/config';
import { useCart } from '../context/CartContext';

export function CartPage() {
  const { items, total, updateQuantity, removeItem } = useCart();

  return (
    <div className="brutal-page">
      <h1 className="brutal-title">Carrito</h1>
      <p className="brutal-subtitle">Persistido en localStorage. Sin backend de órdenes.</p>

      {items.length === 0 ? (
        <div className="brutal-panel" style={{ marginTop: '1rem' }}>
          <p>Tu carrito está vacío.</p>
          <Link to="/" className="brutal-btn" style={{ marginTop: '1rem', display: 'inline-block' }}>
            Ir a la tienda
          </Link>
        </div>
      ) : (
        <div className="cart-layout" style={{ marginTop: '1rem' }}>
          <div className="cart-items">
            {items.map((item) => {
              const imageUrl = resolveImageUrl(item.imagenUrl);
              return (
                <article key={item.productoId} className="brutal-panel cart-row">
                  <div className="cart-thumb">
                    {imageUrl ? <img src={imageUrl} alt={item.nombre} /> : <span>—</span>}
                  </div>
                  <div>
                    <h2 className="cart-name">{item.nombre}</h2>
                    <p>${item.precio.toLocaleString('es-AR')} c/u</p>
                    <div className="brutal-actions">
                      <button
                        type="button"
                        className="brutal-btn ghost"
                        onClick={() => updateQuantity(item.productoId, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        className="brutal-btn ghost"
                        onClick={() => updateQuantity(item.productoId, item.quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="brutal-btn danger"
                        onClick={() => removeItem(item.productoId)}
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                  <strong>${(item.precio * item.quantity).toLocaleString('es-AR')}</strong>
                </article>
              );
            })}
          </div>
          <aside className="brutal-panel cart-summary">
            <h2>TOTAL</h2>
            <p className="cart-total">${total.toLocaleString('es-AR')}</p>
            <Link to="/checkout" className="brutal-btn" style={{ display: 'inline-block' }}>
              Checkout
            </Link>
          </aside>
        </div>
      )}

      <style>{`
        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 1rem;
        }
        .cart-items { display: grid; gap: 1rem; }
        .cart-row {
          display: grid;
          grid-template-columns: 96px 1fr auto;
          gap: 1rem;
          align-items: center;
        }
        .cart-thumb {
          width: 96px;
          height: 96px;
          border: 3px solid var(--ink);
          overflow: hidden;
          background: var(--accent-alt);
          display: grid;
          place-items: center;
        }
        .cart-thumb img { width: 100%; height: 100%; object-fit: cover; }
        .cart-name { margin: 0 0 0.35rem; text-transform: uppercase; font-size: 1rem; }
        .cart-summary h2 { margin: 0; }
        .cart-total {
          font-family: var(--font-display);
          font-size: 2rem;
          margin: 0.5rem 0 1rem;
        }
        @media (max-width: 800px) {
          .cart-layout { grid-template-columns: 1fr; }
          .cart-row { grid-template-columns: 72px 1fr; }
        }
      `}</style>
    </div>
  );
}
