const express = require("express");
const router = express.Router();

const beanController = require("../controllers/beanController");

router.get("/", beanController.getAllBeans);
router.get("/summary", beanController.getSummary);
router.get("/quantity-by-origin", beanController.getQuantityByOrigin);
router.get("/average-price-by-process", beanController.getAveragePriceByProcess);
router.get("/top-scoring", beanController.getTopScoringBeans);

module.exports = router;