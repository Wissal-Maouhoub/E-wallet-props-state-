import { useState } from "react";

// Props: onNavigate (function)
export default function LandingPage({ onNavigate }) {
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onNavigate("login");
    }, 1500);
  };

  return (
    <div className="landing-page">
      <header>
        <nav className="navbar">
          <div className="logo">
            <img src="/src/e-wallet-logo.avif" alt="E-Wallet Logo" />
          </div>
          <ul className="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>E-Wallet</h1>
            <p>
              Gérez vos finances facilement et en toute sécurité.
              Simplifiez vos paiements et transactions grâce à notre solution moderne.
            </p>
            <div className="buttons">
              <button
                className="btn btn-primary"
                onClick={handleLogin}
                disabled={loading}
              >
                {loading ? "Chargement..." : "Login"}
              </button>
              <button className="btn btn-secondary">Sign in</button>
            </div>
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
        <p>&copy; 2026 E-Wallet. All rights reserved.</p>
      </footer>
    </div>
  );
}
