import { useMemo, useState } from "react";
import { useBeans } from "../context/BeanContext";
import BeanCard from "../components/BeanCard";
import BeansTable from "../components/BeansTable";

const Beans = () => {
  const { beans, loading, error } = useBeans();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrigin, setSelectedOrigin] = useState("All");
  const [selectedProcess, setSelectedProcess] = useState("All");
  const [sortBy, setSortBy] = useState("score");
  const [selectedBean, setSelectedBean] = useState(null);

  const origins = ["All", ...new Set(beans.map((bean) => bean.origin))];
  const processes = ["All", ...new Set(beans.map((bean) => bean.process))];

  const filteredBeans = useMemo(() => {
    return beans
      .filter((bean) => {
        const searchText = searchTerm.toLowerCase();

        const matchesSearch =
          bean.name.toLowerCase().includes(searchText) ||
          bean.origin.toLowerCase().includes(searchText) ||
          bean.process.toLowerCase().includes(searchText) ||
          bean.variety.toLowerCase().includes(searchText) ||
          bean.flavourNotes.join(" ").toLowerCase().includes(searchText);

        const matchesOrigin =
          selectedOrigin === "All" || bean.origin === selectedOrigin;

        const matchesProcess =
          selectedProcess === "All" || bean.process === selectedProcess;

        return matchesSearch && matchesOrigin && matchesProcess;
      })
      .sort((a, b) => {
        if (sortBy === "score") return b.score - a.score;
        if (sortBy === "price") return b.pricePerKg - a.pricePerKg;
        if (sortBy === "quantity") return b.quantityKg - a.quantityKg;
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return 0;
      });
  }, [beans, searchTerm, selectedOrigin, selectedProcess, sortBy]);

  if (loading) {
    return (
      <main className="page">
        <p>Loading beans...</p>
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

  return (
    <main className="page">
      <section className="page-intro interactive-intro">
        <div>
          <p className="eyebrow">Interactive dataset</p>
          <h1>Explore Green Coffee</h1>
          <p>
            Search, filter and compare green coffee lots by origin, process,
            score, price and flavour profile.
          </p>
        </div>

        <div className="intro-stat">
          <strong>{filteredBeans.length}</strong>
          <span>matching lots</span>
        </div>
      </section>

      <section className="filter-panel">
        <input
          type="text"
          placeholder="Search coffee, origin, process, flavour..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={selectedOrigin}
          onChange={(event) => setSelectedOrigin(event.target.value)}
        >
          {origins.map((origin) => (
            <option key={origin} value={origin}>
              {origin}
            </option>
          ))}
        </select>

        <select
          value={selectedProcess}
          onChange={(event) => setSelectedProcess(event.target.value)}
        >
          {processes.map((process) => (
            <option key={process} value={process}>
              {process}
            </option>
          ))}
        </select>

        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
          <option value="score">Sort by score</option>
          <option value="price">Sort by price</option>
          <option value="quantity">Sort by quantity</option>
          <option value="name">Sort by name</option>
        </select>

        <button
          className="button secondary"
          onClick={() => {
            setSearchTerm("");
            setSelectedOrigin("All");
            setSelectedProcess("All");
            setSortBy("score");
          }}
        >
          Reset
        </button>
      </section>

      <section className="bean-grid">
        {filteredBeans.map((bean) => (
          <button
            className="bean-card-button"
            key={bean.id}
            onClick={() => setSelectedBean(bean)}
          >
            <BeanCard bean={bean} />
          </button>
        ))}
      </section>

      {filteredBeans.length === 0 && (
        <section className="empty-state">
          <h2>No beans found</h2>
          <p>Try changing the search or filters.</p>
        </section>
      )}

      <section className="page-section">
        <div className="section-heading">
          <p className="eyebrow">Raw data</p>
          <h2>Dataset table</h2>
        </div>

        <BeansTable beansOverride={filteredBeans} />
      </section>

      {selectedBean && (
        <section className="bean-modal">
          <div className="bean-modal-backdrop" onClick={() => setSelectedBean(null)} />

          <article className="bean-modal-card">
            <button className="modal-close" onClick={() => setSelectedBean(null)}>
              Close
            </button>

            <p className="eyebrow">{selectedBean.origin}</p>
            <h2>{selectedBean.name}</h2>

            <div className="modal-score">
              <strong>{selectedBean.score}</strong>
              <span>cup score</span>
            </div>

            <div className="modal-grid">
              <div>
                <span>Region</span>
                <strong>{selectedBean.region}</strong>
              </div>

              <div>
                <span>Farm</span>
                <strong>{selectedBean.farm}</strong>
              </div>

              <div>
                <span>Variety</span>
                <strong>{selectedBean.variety}</strong>
              </div>

              <div>
                <span>Process</span>
                <strong>{selectedBean.process}</strong>
              </div>

              <div>
                <span>Altitude</span>
                <strong>{selectedBean.altitude} masl</strong>
              </div>

              <div>
                <span>Supplier</span>
                <strong>{selectedBean.supplier}</strong>
              </div>

              <div>
                <span>Price</span>
                <strong>${selectedBean.pricePerKg}/kg</strong>
              </div>

              <div>
                <span>Quantity</span>
                <strong>{selectedBean.quantityKg}kg</strong>
              </div>
            </div>

            <div className="flavour-list">
              {selectedBean.flavourNotes.map((note) => (
                <span key={note}>{note}</span>
              ))}
            </div>
          </article>
        </section>
      )}
    </main>
  );
};

export default Beans;