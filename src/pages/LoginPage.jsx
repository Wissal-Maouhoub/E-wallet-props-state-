import { useState } from "react";
import { finduserbymail } from "../data/database.js";
import { useAuth } from "../context/AuthContext.jsx";

// Props: onNavigate (function)
export default function LoginPage({ onNavigate }) {
  const { login } = useAuth();

  const [form, setForm] = useState({ mail: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = () => {
    const { mail, password } = form;
    if (!mail || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const user = finduserbymail(mail, password);
      if (user) {
        login(user);
        onNavigate("dashboard");
      } else {
        setError("Email ou mot de passe incorrect.");
        setLoading(false);
      }
    }, 2000);
  };

  return (
    <div className="login-page">
      <header>
        <nav className="navbar">
          <div className="logo" style={{ cursor: "pointer" }} onClick={() => onNavigate("home")}>
            <img src="/src/e-wallet-logo.avif" alt="E-Wallet Logo" />
          </div>
          <ul className="nav-links">
            <li><span onClick={() => onNavigate("home")} style={{ cursor: "pointer" }}>Accueil</span></li>
            <li><a href="#">À propos</a></li>
            <li><a href="#">Fonctionnalités</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Connexion</h1>
            <p>Accédez à votre E-Wallet en toute sécurité.</p>

            {error && <div className="error-message">{error}</div>}

            <div className="login-form">
              <div className="input-group">
                <input
                  id="mail"
                  name="mail"
                  type="email"
                  placeholder="Adresse e-mail"
                  value={form.mail}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="input-group password-group">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Mot de passe"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <span
                  className="toggle-password"
                  onClick={() => setShowPassword(v => !v)}
                >
                  {showPassword ? "🙈" : "👁"}
                </span>
              </div>

              <button
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Vérification..." : "Se connecter"}
              </button>
            </div>

            <p style={{ marginTop: "15px", fontSize: "0.9rem" }}>
              Vous n'avez pas encore de compte ?{" "}
              <a href="#" style={{ color: "#3b66f6", fontWeight: 600 }}>S'inscrire</a>
            </p>
          </div>

          <div className="hero-image">
            <div className="wallet-illustration">
              <div className="phone-mockup">
                <div className="phone-screen">
                  <img src="/src/e-Wallet6.gif" alt="E-Wallet Logo" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 E-Wallet. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
