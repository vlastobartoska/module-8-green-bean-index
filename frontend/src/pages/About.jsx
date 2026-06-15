const About = () => {
  return (
    <main className="page">
      <section className="page-intro">
        <p className="eyebrow">Project context</p>
        <h1>About the Green Bean Dashboard</h1>
        <p>
          This project rebuilds a previous green coffee website idea into a
          full-stack application using React, Express and a custom API.
        </p>
      </section>

      <section className="about-grid">
        <article className="about-card">
          <h2>Business Context</h2>
          <p>
            A coffee company needs to compare green coffee lots before making
            purchasing decisions. Important factors include origin, variety,
            process, altitude, quantity, price and cup score.
          </p>
        </article>

        <article className="about-card">
          <h2>Dataset</h2>
          <p>
            The dataset contains green coffee lots from different origins. Each
            item includes quality and purchasing information, which is analysed
            in the backend service layer.
          </p>
        </article>

        <article className="about-card">
          <h2>Frontend</h2>
          <p>
            The frontend is built with React. It uses React Router for pages,
            Context API for global state and useReducer for structured state
            updates.
          </p>
        </article>

        <article className="about-card">
          <h2>Backend</h2>
          <p>
            The backend is built with Node.js and Express. It follows a route,
            controller and service structure. The service layer performs the
            JavaScript data analysis.
          </p>
        </article>
      </section>
    </main>
  );
};

export default About;