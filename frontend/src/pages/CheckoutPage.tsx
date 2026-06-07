import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [confirmed, setConfirmed] = useState(false);

  if (items.length === 0 && !confirmed) {
    return <Navigate to="/carrito" replace />;
  }

  if (confirmed) {
    return (
      <div className="brutal-page">
        <div className="brutal-success">
          <h1 className="brutal-title">Pedido confirmado</h1>
          <p className="brutal-subtitle">
            Simulación de checkout completada. No hay pasarela de pago en este integrador.
          </p>
          <Link to="/" className="brutal-btn" style={{ marginTop: '1rem', display: 'inline-block' }}>
            Volver a la tienda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="brutal-page">
      <h1 className="brutal-title">Checkout</h1>
      <p className="brutal-subtitle">Resumen del pedido antes de confirmar.</p>

      <div className="checkout-grid" style={{ marginTop: '1rem' }}>
        <section className="brutal-panel">
          <h2>Items ({items.length})</h2>
          <ul className="checkout-list">
            {items.map((item) => (
              <li key={item.productoId}>
                {item.quantity}× {item.nombre} — $
                {(item.precio * item.quantity).toLocaleString('es-AR')}
              </li>
            ))}
          </ul>
        </section>
        <aside className="brutal-panel">
          <h2>Total</h2>
          <p className="checkout-total">${total.toLocaleString('es-AR')}</p>
          <button
            type="button"
            className="brutal-btn"
            onClick={() => {
              clearCart();
              setConfirmed(true);
            }}
          >
            Confirmar pedido
          </button>
          <Link to="/carrito" className="brutal-btn ghost" style={{ marginTop: '0.75rem', display: 'inline-block' }}>
            Volver
          </Link>
        </aside>
      </div>

      <style>{`
        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 1rem;
        }
        .checkout-list {
          margin: 0;
          padding-left: 1.2rem;
          display: grid;
          gap: 0.5rem;
        }
        .checkout-total {
          font-family: var(--font-display);
          font-size: 2rem;
          margin: 0.5rem 0 1rem;
        }
        @media (max-width: 800px) {
          .checkout-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
