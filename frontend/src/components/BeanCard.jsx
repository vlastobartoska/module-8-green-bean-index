const BeanCard = ({ bean }) => {
  return (
    <article className="bean-card">
      <div className="bean-card-top">
        <p className="eyebrow">{bean.origin}</p>
        <p className="score">{bean.score}</p>
      </div>

      <h3>{bean.name}</h3>

      <div className="bean-meta">
        <span>{bean.region}</span>
        <span>{bean.process}</span>
        <span>{bean.altitude} masl</span>
      </div>

      <p className="bean-description">
        {bean.variety} lot with notes of {bean.flavourNotes.join(", ")}.
      </p>

      <div className="bean-footer">
        <span>${bean.pricePerKg}/kg</span>
        <span>{bean.quantityKg}kg available</span>
      </div>
    </article>
  );
};

export default BeanCard;