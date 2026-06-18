import { useState } from "react";
import { loginUsuario } from "./services/api";
import styles from "./Login.module.css";

export default function Login({ onLogin }) {
  const [dni, setDni] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!dni.trim() || !password.trim()) {
      setError("Por favor, introduce el DNI y la contraseña.");
      return;
    }

    setCargando(true);
    try {
      const resultado = await loginUsuario(dni.trim(), password);
      onLogin({ nombre: resultado.dni });
    } catch (err) {
      setError(err.message || "Error al conectar con el servidor.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.topbar}>Generador de facturas</div>

      <div className={styles.content}>
        <div className={`card border-0 shadow-sm ${styles.loginCard}`}>
          <div className={`card-header ${styles.cardHeader}`}>
            Acceso al sistema
          </div>

          <div className="card-body">
            <p className={styles.subtitle}>
              Introduce tus credenciales para continuar.
            </p>

            {error && (
              <div className="alert alert-danger py-2 px-3 mb-3">
                <small>{error}</small>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="login-dni">
                  DNI
                </label>
                <input
                  id="login-dni"
                  className="form-control form-control-sm"
                  type="text"
                  placeholder="Ej: 12345678A"
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                  disabled={cargando}
                  autoComplete="username"
                  autoFocus
                />
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="login-password">
                  Contraseña
                </label>
                <input
                  id="login-password"
                  className="form-control form-control-sm"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={cargando}
                  autoComplete="current-password"
                />
              </div>

              <div className={styles.actions}>
                <button
                  type="submit"
                  className={`btn btn-primary btn-sm ${styles.btnLogin}`}
                  disabled={cargando}
                >
                  {cargando ? "Verificando..." : "Entrar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
