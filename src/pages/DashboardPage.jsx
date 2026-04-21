import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import SummaryCard from "../components/SummaryCard.jsx";
import TransactionItem from "../components/TransactionItem.jsx";
import TransferPopup from "../components/TransferPopup.jsx";
import RechargePopup from "../components/RechargePopup.jsx";

export default function DashboardPage({ onNavigate }) {
  const { currentUser, updateUser } = useAuth();

  const [showTransfer, setShowTransfer] = useState(false);
  const [showRecharge, setShowRecharge] = useState(false);

  if (!currentUser) {
    onNavigate("login");
    return null;
  }

  const monthlyIncome = currentUser.wallet.transactions
    .filter(t => t.type === "credit")
    .reduce((total, t) => total + t.amount, 0);

  const monthlyExpenses = currentUser.wallet.transactions
    .filter(t => t.type === "debit")
    .reduce((total, t) => total + t.amount, 0);

  const currentDate = new Date().toLocaleDateString("fr-FR");

  const handleUserUpdate = (updatedUser) => {
    updateUser(updatedUser);
  };

  return (
    <div className="dashboard-page">
      <header>
        <nav className="navbar">
          <div className="logo">
            <img src="/src/e-wallet-logo.avif" alt="E-Wallet Logo" />
          </div>
          <ul className="nav-links"></ul>
        </nav>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-container">

          {/* Sidebar - décoratif uniquement, les liens ne font rien */}
          <aside className="dashboard-sidebar">
            <nav className="sidebar-nav">
              <ul>
                <li className="active">
                  <a href="#">
                    <i className="fas fa-home"></i>
                    <span>Vue d'ensemble</span>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fas fa-exchange-alt"></i>
                    <span>Transactions</span>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fas fa-credit-card"></i>
                    <span>Mes cartes</span>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fas fa-paper-plane"></i>
                    <span>Transferts</span>
                  </a>
                </li>
                <li className="separator"></li>
                <li>
                  <a href="#">
                    <i className="fas fa-headset"></i>
                    <span>Aide & Support</span>
                  </a>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Contenu principal */}
          <div className="dashboard-content">
            <section className="dashboard-section active">

              <div className="section-header">
                <h2>Bonjour, <span id="greetingName">{currentUser.name}</span> !</h2>
                <p className="date-display" id="currentDate">{currentDate}</p>
              </div>

              <div className="summary-cards">
                <SummaryCard
                  icon={<i className="fas fa-wallet"></i>}
                  label="Solde disponible"
                  value={`${currentUser.wallet.balance} ${currentUser.wallet.currency}`}
                  colorClass="blue"
                />
                <SummaryCard
                  icon={<i className="fas fa-arrow-up"></i>}
                  label="Revenus"
                  value={`${monthlyIncome} MAD`}
                  colorClass="green"
                />
                <SummaryCard
                  icon={<i className="fas fa-arrow-down"></i>}
                  label="Dépenses"
                  value={`${monthlyExpenses} MAD`}
                  colorClass="red"
                />
                <SummaryCard
                  icon={<i className="fas fa-credit-card"></i>}
                  label="Cartes actives"
                  value={currentUser.wallet.cards.length}
                  colorClass="purple"
                />
              </div>

              <div className="quick-actions">
                <h3>Actions rapides</h3>
                <div className="action-buttons">
                  <button className="action-btn" id="quickTransfer" onClick={() => setShowTransfer(true)}>
                    <i className="fas fa-paper-plane"></i>
                    <span>Transférer</span>
                  </button>
                  <button className="action-btn" id="quickTopup" onClick={() => setShowRecharge(true)}>
                    <i className="fas fa-plus-circle"></i>
                    <span>Recharger</span>
                  </button>
                  <button className="action-btn" id="quickRequest">
                    <i className="fas fa-hand-holding-usd"></i>
                    <span>Demander</span>
                  </button>
                </div>
              </div>

              <div className="recent-transactions">
                <div className="section-header">
                  <h3>Transactions récentes</h3>
                </div>
                <div className="transactions-list" id="recentTransactionsList">
                  {currentUser.wallet.transactions.length === 0 ? (
                    <p>Aucune transaction pour le moment.</p>
                  ) : (
                    [...currentUser.wallet.transactions].reverse().map(t => (
                      <TransactionItem key={t.id} transaction={t} />
                    ))
                  )}
                </div>
              </div>

            </section>
          </div>
        </div>
      </main>

      {/* Popup Transfert */}
      {showTransfer && (
        <TransferPopup
          user={currentUser}
          onClose={() => setShowTransfer(false)}
          onTransferComplete={handleUserUpdate}
        />
      )}

      {/* Popup Recharge */}
      {showRecharge && (
        <RechargePopup
          user={currentUser}
          onClose={() => setShowRecharge(false)}
          onRechargeComplete={handleUserUpdate}
        />
      )}

      <footer>
        <p>&copy; 2026 E-Wallet. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
