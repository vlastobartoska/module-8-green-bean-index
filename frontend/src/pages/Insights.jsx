import { useBeans } from "../context/BeanContext";
import DataBar from "../components/DataBar";

const Insights = () => {
  const {
    summary,
    quantityByOrigin,
    averagePriceByProcess,
    topScoringBeans,
    loading,
    error,
  } = useBeans();

  if (loading) {
    return <main className="page"><p>Loading insights...</p></main>;
  }

  if (error) {
    return <main className="page"><p className="error">{error}</p></main>;
  }

  const maxQuantity = Math.max(...quantityByOrigin.map((item) => item.quantityKg));
  const maxPrice = Math.max(
    ...averagePriceByProcess.map((item) => item.averagePrice)
  );

  return (
    <main className="page">
      <section className="page-intro">
        <p className="eyebrow">Analysis</p>
        <h1>Business Insights</h1>
        <p>
          The backend service analyses the raw JSON dataset using JavaScript
          methods such as map, reduce, sort and Object.entries.
        </p>
      </section>

      <section className="insight-grid">
        <article className="insight-card large">
          <p className="eyebrow">Quantity by origin</p>
          <h2>Inventory distribution</h2>

          {quantityByOrigin.map((item) => (
            <DataBar
              key={item.origin}
              label={item.origin}
              value={item.quantityKg}
              max={maxQuantity}
              suffix="kg"
            />
          ))}
        </article>

        <article className="insight-card large">
          <p className="eyebrow">Average price</p>
          <h2>Price by process</h2>

          {averagePriceByProcess.map((item) => (
            <DataBar
              key={item.process}
              label={item.process}
              value={item.averagePrice}
              max={maxPrice}
              suffix="/kg"
            />
          ))}
        </article>

        <article className="insight-card">
          <p className="eyebrow">Best quality</p>
          <h2>{summary.highestScoringBean.name}</h2>
          <p>
            This is the highest scoring lot in the dataset with a score of{" "}
            <strong>{summary.highestScoringBean.score}</strong>.
          </p>
        </article>

        <article className="insight-card">
          <p className="eyebrow">Highest price</p>
          <h2>{summary.mostExpensiveBean.name}</h2>
          <p>
            This is the most expensive lot at{" "}
            <strong>${summary.mostExpensiveBean.pricePerKg}/kg</strong>.
          </p>
        </article>

        <article className="insight-card large">
          <p className="eyebrow">Ranking</p>
          <h2>Top scoring lots</h2>

          {topScoringBeans.slice(0, 5).map((bean, index) => (
            <div className="rank-row" key={bean.id}>
              <span>{index + 1}</span>
              <div>
                <strong>{bean.name}</strong>
                <p>
                  {bean.origin} · {bean.process}
                </p>
              </div>
              <strong>{bean.score}</strong>
            </div>
          ))}
        </article>

        <article className="insight-card large recommendation">
          <p className="eyebrow">Recommendation</p>
          <h2>Business decision</h2>
          <p>
            The business should use higher scoring lots for premium releases and
            reserve larger, lower-cost lots for everyday blends. This helps
            balance quality, cost and inventory planning.
          </p>
        </article>
      </section>
    </main>
  );
};

export default Insights;