import { useBeans } from "../context/BeanContext";

const BeansTable = ({ beansOverride }) => {
  const { beans } = useBeans();

  const tableBeans = beansOverride || beans;

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Origin</th>
            <th>Variety</th>
            <th>Process</th>
            <th>Score</th>
            <th>Price/kg</th>
            <th>Qty</th>
            <th>Value</th>
          </tr>
        </thead>

        <tbody>
          {tableBeans.map((bean) => (
            <tr key={bean.id}>
              <td>{bean.name}</td>
              <td>{bean.origin}</td>
              <td>{bean.variety}</td>
              <td>{bean.process}</td>
              <td>{bean.score}</td>
              <td>${bean.pricePerKg}</td>
              <td>{bean.quantityKg}kg</td>
              <td>${bean.inventoryValue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BeansTable;