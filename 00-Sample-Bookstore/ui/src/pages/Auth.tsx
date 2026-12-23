import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api, type User } from "../api";
import { useApp } from "../app-context";
import { ErrorBox } from "../components";

export function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<unknown>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await api<{ token: string; user: User }>("POST", "/auth/login", { email, password });
      login(r.token, r.user);
      navigate((location.state as { from?: string } | null)?.from ?? "/");
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  const fill = (e: string, p: string) => (setEmail(e), setPassword(p));

  return (
    <div className="narrow" data-testid="login-page">
      <h1>Log in</h1>
      <ErrorBox error={error} testId="login-error" />
      <form className="form" onSubmit={submit} data-testid="login-form">
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="login-email-input" autoComplete="username" />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} data-testid="login-password-input" autoComplete="current-password" />
        </label>
        <button className="btn" type="submit" disabled={busy} data-testid="login-submit-button">Log in</button>
      </form>
      <div className="demo" data-testid="demo-accounts">
        <strong>Demo accounts</strong>
        <p>
          User: <code>user@samplebooks.test</code> / <code>User@1234</code>{" "}
          <button className="link" type="button" onClick={() => fill("user@samplebooks.test", "User@1234")} data-testid="fill-user-button">Fill</button>
        </p>
      </div>
    </div>
  );
}
