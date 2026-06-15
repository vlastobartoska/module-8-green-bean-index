import { useState } from "react";
import { useBeans } from "../context/BeanContext";

const Origins = () => {
  const { beans, loading, error } = useBeans();
  const [selectedOrigin, setSelectedOrigin] = useState(null);

  if (loading) {
    return (
      <main className="page">
        <p>Loading origin stories...</p>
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
      <section className="origin-hero">
        <p className="eyebrow">Origin stories</p>
        <h1>Stories behind the green coffee lots.</h1>
        <p>
          Explore each coffee origin through story, process, flavour and buying
          context.
        </p>
      </section>

      <section className="origin-story-grid">
        {beans.map((bean) => (
          <button
            className="origin-story-card"
            key={bean.id}
            onClick={() => setSelectedOrigin(bean)}
          >
            <img src={bean.image} alt={bean.name} />

            <div className="origin-story-overlay">
              <p className="eyebrow">{bean.origin}</p>
              <h2>{bean.name}</h2>

              <div className="origin-story-meta">
                <span>{bean.process}</span>
                <span>{bean.score} score</span>
                <span>{bean.altitude} masl</span>
              </div>
            </div>
          </button>
        ))}
      </section>

      {selectedOrigin && (
        <section className="origin-modal">
          <div
            className="origin-modal-backdrop"
            onClick={() => setSelectedOrigin(null)}
          ></div>

          <article className="origin-modal-card">
            <button
              className="modal-close"
              onClick={() => setSelectedOrigin(null)}
            >
              Close
            </button>

            <div className="origin-modal-image">
              <img src={selectedOrigin.image} alt={selectedOrigin.name} />
            </div>

            <div className="origin-modal-content">
              <p className="eyebrow">{selectedOrigin.origin}</p>
              <h2>{selectedOrigin.name}</h2>

              <p>{selectedOrigin.story}</p>

              <div className="flavour-list">
                {selectedOrigin.flavourNotes.map((note) => (
                  <span key={note}>{note}</span>
                ))}
              </div>
            </div>
          </article>
        </section>
      )}
    </main>
  );
};

export default Origins;