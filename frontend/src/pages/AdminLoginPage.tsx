import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function AdminLoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? '/admin/productos';

  if (isAuthenticated) {
    return <Navigate to="/admin/productos" replace />;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await login(username, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Credenciales inválidas.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="brutal-page login-page">
      <div className="brutal-panel login-panel">
        <h1 className="brutal-title">Admin Login</h1>
        <p className="brutal-subtitle">JWT protegido. Dev: admin / Admin123!</p>

        {error && <div className="brutal-alert" style={{ marginTop: '1rem' }}>{error}</div>}

        <form className="brutal-grid-form" style={{ marginTop: '1rem' }} onSubmit={handleSubmit}>
          <label className="brutal-label">
            Usuario
            <input
              className="brutal-input"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label className="brutal-label">
            Contraseña
            <input
              className="brutal-input"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          <button type="submit" className="brutal-btn" disabled={loading}>
            {loading ? 'Entrando…' : 'Ingresar'}
          </button>
        </form>
      </div>
      <style>{`
        .login-page {
          display: grid;
          place-items: center;
          min-height: 60vh;
        }
        .login-panel {
          width: min(100%, 420px);
        }
      `}</style>
    </div>
  );
}
