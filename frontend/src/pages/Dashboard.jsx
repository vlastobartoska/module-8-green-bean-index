import { Link } from "react-router-dom";
import { useBeans } from "../context/BeanContext";
import BeanCard from "../components/BeanCard";
import SummaryCards from "../components/SummaryCards";
import DataBar from "../components/DataBar";

const Dashboard = () => {
  const { beans, summary, quantityByOrigin, loading, error } = useBeans();

  if (loading) {
    return (
      <main className="page">
        <p>Loading dashboard...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <p className="error">{error}</p>
      </main>
    );
  }

  const featuredBean = summary?.highestScoringBean;
  const previewBeans = beans.slice(0, 3);
  const maxQuantity = Math.max(...quantityByOrigin.map((item) => item.quantityKg));

  return (
    <main>
      <section className="cinematic-hero">
        <div className="hero-orb orb-one"></div>
        <div className="hero-orb orb-two"></div>

        <div className="cinematic-copy">
          <p className="eyebrow">Green coffee intelligence</p>

          <h1>
            Coffee lots, origin stories, and purchasing data in one visual
            system.
          </h1>

          <p className="hero-text">
            A full-stack dashboard for comparing green coffee by score, origin,
            process, price and inventory value.
          </p>

          <div className="hero-actions">
            <Link to="/beans" className="button primary">
              Explore Dataset
            </Link>
            <Link to="/insights" className="button secondary">
              View Analysis
            </Link>
          </div>
        </div>

        {featuredBean && (
          <aside className="feature-ticket">
            <p className="eyebrow">Featured lot</p>
            <h2>{featuredBean.name}</h2>

            <div className="ticket-line">
              <span>Origin</span>
              <strong>{featuredBean.origin}</strong>
            </div>

            <div className="ticket-line">
              <span>Process</span>
              <strong>{featuredBean.process}</strong>
            </div>

            <div className="ticket-score">
              <strong>{featuredBean.score}</strong>
              <span>cup score</span>
            </div>
          </aside>
        )}
      </section>

      <section className="marquee">
        <div className="marquee-track">
  <span>Origin</span>
  <span>Process</span>
  <span>Score</span>
  <span>Inventory</span>
  <span>Quality</span>
  <span>Purchasing</span>
  <span>Green Coffee</span>
  <span>Origin</span>
  <span>Process</span>
  <span>Score</span>
  <span>Inventory</span>
  <span>Quality</span>
  <span>Purchasing</span>
  <span>Green Coffee</span>
</div>
      </section>

      <section className="page-section">
        <SummaryCards />
      </section>

      <section className="split-story">
        <div>
          <p className="eyebrow">Business context</p>
          <h2>From static website to full-stack decision tool.</h2>
        </div>

        <p>
          This project continues the green coffee website idea and rebuilds it
          as a React and Express application. The dashboard helps compare coffee
          lots based on quality, cost and purchasing potential.
        </p>
      </section>

      <section className="page-section">
        <div className="section-heading">
          <p className="eyebrow">Portfolio</p>
          <h2>Selected green lots</h2>
        </div>

        <div className="bean-grid">
          {previewBeans.map((bean) => (
            <BeanCard key={bean.id} bean={bean} />
          ))}
        </div>
      </section>

      <section className="page-section visual-analysis">
        <div>
          <p className="eyebrow">Inventory map</p>
          <h2>Quantity by origin</h2>
        </div>

        <div className="analysis-panel">
          {quantityByOrigin.map((item) => (
            <DataBar
              key={item.origin}
              label={item.origin}
              value={item.quantityKg}
              max={maxQuantity}
              suffix="kg"
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Dashboard;