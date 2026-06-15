const beanService = require("../services/beanService");

const getAllBeans = (req, res) => {
  const beans = beanService.getAllBeans();
  res.json(beans);
};

const getSummary = (req, res) => {
  const summary = beanService.getSummary();
  res.json(summary);
};

const getQuantityByOrigin = (req, res) => {
  const quantityByOrigin = beanService.getQuantityByOrigin();
  res.json(quantityByOrigin);
};

const getAveragePriceByProcess = (req, res) => {
  const averagePriceByProcess = beanService.getAveragePriceByProcess();
  res.json(averagePriceByProcess);
};

const getTopScoringBeans = (req, res) => {
  const topScoringBeans = beanService.getTopScoringBeans();
  res.json(topScoringBeans);
};

module.exports = {
  getAllBeans,
  getSummary,
  getQuantityByOrigin,
  getAveragePriceByProcess,
  getTopScoringBeans,
};