import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { ApiError } from "./api";
import { useApp } from "./app-context";

export function Layout() {
  const { user, cart, logout } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <>
      <header className="topbar" data-testid="site-header">
        <Link to="/" className="brand" data-testid="nav-home-link">
          📚 Sample Bookstore
        </Link>
        <nav>
          {user && (
            <>
              <NavLink to="/" end data-testid="nav-catalog-link">Books</NavLink>
              <NavLink to="/cart" data-testid="nav-cart-link">
                Cart <span className="badge" data-testid="nav-cart-count">{cart?.itemCount ?? 0}</span>
              </NavLink>
            </>
          )}
          {user && <NavLink to="/orders" data-testid="nav-orders-link">My Orders</NavLink>}
        </nav>
        <div className="userbox">
          {user ? (
            <>
              <span data-testid="nav-user-name">{user.name}</span>
              <button
                className="btn btn-secondary"
                data-testid="nav-logout-button"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Log out
              </button>
            </>
          ) : !/^\/login\/?$/.test(pathname) ? (
            <NavLink to="/login" data-testid="nav-login-link">Log in</NavLink>
          ) : null}
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer" data-testid="site-footer">
        Sample Bookstore · a practice app for test automation · all data is fictional
      </footer>
    </>
  );
}

export function RequireAuth() {
  const { user, ready } = useApp();
  const location = useLocation();
  if (!ready) return <p data-testid="loading">Loading…</p>;
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return <Outlet />;
}

export function ErrorBox({ error, testId = "error-message" }: { error: unknown; testId?: string }) {
  if (!error) return null;
  const msg = error instanceof Error ? error.message : String(error);
  const details = error instanceof ApiError ? error.details : [];
  return (
    <div className="alert alert-error" role="alert" data-testid={testId}>
      <div>{msg}</div>
      {details.length > 0 && (
        <ul>
          {details.map((d, i) => (
            <li key={i} data-testid={`error-detail-${d.field || i}`}>
              {d.field ? `${d.field}: ` : ""}
              {d.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Stars({ value }: { value: number | null }) {
  if (value == null) return <span className="muted" data-testid="rating-none">No ratings yet</span>;
  return (
    <span data-testid="rating-value" aria-label={`${value} out of 5`}>
      {"★".repeat(Math.round(value))}
      {"☆".repeat(5 - Math.round(value))} <small>{value.toFixed(1)}</small>
    </span>
  );
}
