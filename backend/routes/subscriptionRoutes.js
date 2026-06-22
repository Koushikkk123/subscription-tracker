const express = require("express");

const router = express.Router();

const {
  createSubscription,
  getSubscriptions,
  toggleStatus,
  getDashboardMetrics,
} = require("../controllers/subscriptionController");

router.post("/", createSubscription);

router.get("/", getSubscriptions);

router.patch(
  "/toggle/:id",
  toggleStatus
);

router.get(
  "/dashboard/metrics",
  getDashboardMetrics
);

module.exports = router;