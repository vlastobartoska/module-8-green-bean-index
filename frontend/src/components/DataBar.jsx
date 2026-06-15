const DataBar = ({ label, value, max, suffix = "" }) => {
  const width = max > 0 ? (value / max) * 100 : 0;

  return (
    <div className="data-bar">
      <div className="data-bar-label">
        <span>{label}</span>
        <strong>
          {value}
          {suffix}
        </strong>
      </div>

      <div className="bar-track">
        <div className="bar-fill" style={{ width: `${width}%` }}></div>
      </div>
    </div>
  );
};

export default DataBar;