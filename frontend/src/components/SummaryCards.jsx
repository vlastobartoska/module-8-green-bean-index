import { useBeans } from "../context/BeanContext";

const SummaryCards = () => {
  const { summary } = useBeans();

  if (!summary) {
    return <p className="muted">Loading summary...</p>;
  }

  return (
    <section className="summary-grid">
      <article className="summary-card">
        <span>Total Lots</span>
        <strong>{summary.totalLots}</strong>
      </article>

      <article className="summary-card">
        <span>Total Quantity</span>
        <strong>{summary.totalQuantityKg}kg</strong>
      </article>

      <article className="summary-card">
        <span>Inventory Value</span>
        <strong>${summary.totalInventoryValue}</strong>
      </article>

      <article className="summary-card">
        <span>Average Score</span>
        <strong>{summary.averageScore}</strong>
      </article>
    </section>
  );
};

export default SummaryCards;