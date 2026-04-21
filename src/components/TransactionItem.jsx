// Props: transaction { id, type, amount, date, from, to, status }
export default function TransactionItem({ transaction }) {
  const isCredit = transaction.type === "credit";
  const isDebit = transaction.type === "debit";
  const isRecharge = transaction.type === "RECHARGE";

  const getIcon = () => {
    if (isCredit) return "⬆️";
    if (isDebit) return "⬇️";
    if (isRecharge) return "🔋";
    return "💳";
  };

  const getLabel = () => {
    if (isCredit) return `De: ${transaction.from}`;
    if (isDebit) return `À: ${transaction.to}`;
    if (isRecharge) return `Carte: ${transaction.card}`;
    return "";
  };

  return (
    <div className={`transaction-item ${transaction.type}`}>
      <div className="transaction-icon">{getIcon()}</div>
      <div className="transaction-info">
        <span className="transaction-type">{transaction.type.toUpperCase()}</span>
        <span className="transaction-detail">{getLabel()}</span>
        <span className="transaction-date">{transaction.date}</span>
      </div>
      <div className={`transaction-amount ${isCredit || isRecharge ? "positive" : "negative"}`}>
        {isCredit || isRecharge ? "+" : "-"}{transaction.amount} MAD
      </div>
    </div>
  );
}
