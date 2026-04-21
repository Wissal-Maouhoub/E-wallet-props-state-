import { useState } from "react";

// Props: user, onClose, onRechargeComplete
export default function RechargePopup({ user, onClose, onRechargeComplete }) {
  const [destCard, setDestCard] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [step, setStep] = useState("");

  const delay = (ms) => new Promise(res => setTimeout(res, ms));
  const MIN = 5, MAX = 5000;

  const handleRecharge = async () => {
    const amt = Number(amount);
    setStatus("loading");
    setErrorMsg("");

    try {
      // Étape 1 : vérifier la carte
      setStep("🔍 Vérification de la carte...");
      await delay(1000);
      const card = user.wallet.cards.find(c => c.numcards === destCard);
      if (!card) throw new Error("Moyen de paiement inexistant ou invalide.");

      // Étape 2 : vérifier l'expiration
      setStep("📅 Vérification de la date d'expiration...");
      await delay(1000);
      const expiryDate = new Date(card.expiry);
      if (expiryDate <= new Date()) throw new Error("Cette carte est expirée.");

      // Étape 3 : vérifier le montant
      setStep("💰 Vérification du montant...");
      await delay(1000);
      if (!amt || amt <= 0) throw new Error("Le montant doit être supérieur à zéro.");
      if (amt < MIN) throw new Error(`Le montant minimum est ${MIN} MAD.`);
      if (amt > MAX) throw new Error(`Le montant maximum est ${MAX} MAD.`);

      // Étape 4 : mise à jour du solde
      setStep("🔄 Mise à jour du solde...");
      await delay(1000);
      user.wallet.balance += amt;

      // Étape 5 : enregistrer la transaction
      setStep("📝 Enregistrement...");
      await delay(500);
      user.wallet.transactions.push({
        id: Date.now(),
        type: "RECHARGE",
        amount: amt,
        date: new Date().toLocaleDateString("fr-FR"),
        card: "****" + card.numcards,
        status: "success",
      });

      setStatus("success");
      setStep("✅ Recharge réussie !");
      await delay(1000);
      onRechargeComplete({ ...user });
      onClose();

    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
      // save failed transaction
      user.wallet.transactions.push({
        id: Date.now(),
        type: "RECHARGE",
        amount: amt,
        date: new Date().toLocaleDateString("fr-FR"),
        card: "****" + destCard,
        status: "failed",
      });
    }
  };

  return (
    <div className="popup-overlay active">
      <div className="popup-content">
        <div className="popup-header">
          <h2>Effectuer une recharge</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="popup-body">
          {errorMsg && <div className="error-message">{errorMsg}</div>}
          {step && <div className="step-indicator">{step}</div>}

          <div className="form-group">
            <label>💳 Choisissez une carte</label>
            <select
              value={destCard}
              onChange={e => setDestCard(e.target.value)}
              disabled={status === "loading"}
            >
              <option value="" disabled>Sélectionner la carte destinataire</option>
              {user.wallet.cards.map(c => (
                <option key={c.numcards} value={c.numcards}>
                  {c.type} ****{c.numcards}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>🪙 Montant</label>
            <div className="amount-input">
              <input
                type="number"
                min="1"
                step="1"
                placeholder="0"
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
              onClick={handleRecharge}
              disabled={status === "loading"}
            >
              {status === "loading" ? "En cours..." : "🔋 Recharger"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
