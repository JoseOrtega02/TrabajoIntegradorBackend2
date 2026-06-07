import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Shell.css';

export function Shell() {
  const { itemCount } = useCart();
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="shell">
      <header className="shell-header brutal-panel">
        <div className="shell-brand">
          <Link to="/" className="shell-logo">
            BRUTAL<span>MART</span>
          </Link>
          <p className="shell-tagline">Ecommerce crudo. Grid bento. Cero filtros.</p>
        </div>
        <nav className="shell-nav">
          <Link to="/" className="shell-link">
            Tienda
          </Link>
          <Link to="/carrito" className="shell-link">
            Carrito ({itemCount})
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/admin/productos" className="shell-link">
                Admin
              </Link>
              <button type="button" className="brutal-btn ghost" onClick={logout}>
                Salir
              </button>
            </>
          ) : (
            <Link to="/admin/login" className="shell-link">
              Admin
            </Link>
          )}
        </nav>
      </header>
      <main className="shell-main">
        <Outlet />
      </main>
      <footer className="shell-footer brutal-panel">
        <span>Trabajo Integrador — Harness Engineering</span>
        <span>API REST + React brutalista</span>
      </footer>
    </div>
  );
}
