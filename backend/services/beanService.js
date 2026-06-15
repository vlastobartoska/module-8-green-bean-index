const beans = require("../data/greenBeans.json");

const getAllBeans = () => {
  return beans.map((bean) => ({
    ...bean,
    inventoryValue: Number((bean.pricePerKg * bean.quantityKg).toFixed(2)),
  }));
};

const getSummary = () => {
  const beansWithValue = getAllBeans();

  const totalLots = beansWithValue.length;

  const totalQuantityKg = beansWithValue.reduce((sum, bean) => {
    return sum + bean.quantityKg;
  }, 0);

  const totalInventoryValue = beansWithValue.reduce((sum, bean) => {
    return sum + bean.inventoryValue;
  }, 0);

  const averageScore =
    beansWithValue.reduce((sum, bean) => {
      return sum + bean.score;
    }, 0) / totalLots;

  const highestScoringBean = beansWithValue.reduce((highest, bean) => {
    return bean.score > highest.score ? bean : highest;
  }, beansWithValue[0]);

  const mostExpensiveBean = beansWithValue.reduce((expensive, bean) => {
    return bean.pricePerKg > expensive.pricePerKg ? bean : expensive;
  }, beansWithValue[0]);

  return {
    totalLots,
    totalQuantityKg,
    totalInventoryValue: Number(totalInventoryValue.toFixed(2)),
    averageScore: Number(averageScore.toFixed(1)),
    highestScoringBean,
    mostExpensiveBean,
  };
};

const getQuantityByOrigin = () => {
  const result = {};

  beans.forEach((bean) => {
    if (!result[bean.origin]) {
      result[bean.origin] = 0;
    }

    result[bean.origin] += bean.quantityKg;
  });

  return Object.entries(result).map(([origin, quantityKg]) => ({
    origin,
    quantityKg,
  }));
};

const getAveragePriceByProcess = () => {
  const result = {};

  beans.forEach((bean) => {
    if (!result[bean.process]) {
      result[bean.process] = {
        totalPrice: 0,
        count: 0,
      };
    }

    result[bean.process].totalPrice += bean.pricePerKg;
    result[bean.process].count += 1;
  });

  return Object.entries(result).map(([process, value]) => ({
    process,
    averagePrice: Number((value.totalPrice / value.count).toFixed(2)),
  }));
};

const getTopScoringBeans = () => {
  return [...beans]
    .sort((a, b) => b.score - a.score)
    .map((bean) => ({
      id: bean.id,
      name: bean.name,
      origin: bean.origin,
      process: bean.process,
      score: bean.score,
    }));
};

module.exports = {
  getAllBeans,
  getSummary,
  getQuantityByOrigin,
  getAveragePriceByProcess,
  getTopScoringBeans,
};