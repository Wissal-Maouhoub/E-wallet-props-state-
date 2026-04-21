import { useState } from "react";
import { finduserbyaccount, findbeneficiarieByid } from "../data/database.js";

// Props: user, onClose, onTransferComplete
export default function TransferPopup({ user, onClose, onTransferComplete }) {
  const [beneficiaryId, setBeneficiaryId] = useState("");
  const [sourceCard, setSourceCard] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [step, setStep] = useState("");

  const delay = (ms) => new Promise(res => setTimeout(res, ms));

  const handleTransfer = async () => {
    if (!beneficiaryId || !amount) {
      setErrorMsg("Veuillez remplir tous les champs.");
      return;
    }

    const numcompte = findbeneficiarieByid(user.id, beneficiaryId)?.account;
    const amt = Number(amount);

    setStatus("loading");
    setErrorMsg("");

    try {
      // Étape 1 : trouver le destinataire
      setStep("🔍 Recherche du destinataire...");
      await delay(2000);
      const destinataire = finduserbyaccount(numcompte);
      if (!destinataire) throw new Error("Destinataire non trouvé.");

      // Étape 2 : vérifier le solde
      setStep("💰 Vérification du solde...");
      await delay(3000);
      if (user.wallet.balance < amt) throw new Error("Solde insuffisant.");

      // Étape 3 : mise à jour des soldes
      setStep("🔄 Mise à jour des soldes...");
      await delay(200);
      user.wallet.balance -= amt;
      destinataire.wallet.balance += amt;

      // Étape 4 : enregistrer les transactions
      setStep("📝 Enregistrement de la transaction...");
      await delay(3000);
      const now = new Date().toLocaleDateString("fr-FR");
      user.wallet.transactions.push({
        id: Date.now(),
        type: "debit",
        amount: amt,
        date: now,
        to: destinataire.name,
      });
      destinataire.wallet.transactions.push({
        id: Date.now() + 1,
        type: "credit",
        amount: amt,
        date: now,
        from: user.name,
      });

      setStatus("success");
      setStep("✅ Transfert réussi !");
      await delay(1000);
      onTransferComplete({ ...user });
      onClose();

    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="popup-overlay active">
      <div className="popup-content">
        <div className="popup-header">
          <h2>Effectuer un transfert</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="popup-body">
          {errorMsg && <div className="error-message">{errorMsg}</div>}
          {step && <div className="step-indicator">{step}</div>}

          <div className="form-group">
            <label>👤 Bénéficiaire</label>
            <select
              value={beneficiaryId}
              onChange={e => setBeneficiaryId(e.target.value)}
              disabled={status === "loading"}
            >
              <option value="" disabled>Choisir un bénéficiaire</option>
              {user.wallet.beneficiaries.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>💳 Depuis ma carte</label>
            <select
              value={sourceCard}
              onChange={e => setSourceCard(e.target.value)}
              disabled={status === "loading"}
            >
              <option value="" disabled>Sélectionner une carte</option>
              {user.wallet.cards.map(c => (
                <option key={c.numcards} value={c.numcards}>
                  {c.type} ****{c.numcards}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Montant</label>
            <div className="amount-input">
              <input
                type="number"
                min="1"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                disabled={status === "loading"}
              />
              <span className="currency">MAD</span>
            </div>
          </div>

          <div className="form-actions">
            <button className="btn btn-secondary" onClick={onClose} disabled={status === "loading"}>
              Annuler
            </button>
            <button
              className="btn btn-primary"
              onClick={handleTransfer}
              disabled={status === "loading"}
            >
              {status === "loading" ? "En cours..." : "✈ Transférer"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
