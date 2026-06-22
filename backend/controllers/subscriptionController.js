const Subscription = require("../models/Subscription");

exports.createSubscription = async (req, res) => {
  try {
    const subscription =
      await Subscription.create(req.body);

    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getSubscriptions = async (req, res) => {
  try {
    const subscriptions =
      await Subscription.find();

    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const subscription =
      await Subscription.findById(req.params.id);

    subscription.status =
      subscription.status === "Active"
        ? "Paused"
        : "Active";

    await subscription.save();

    res.json(subscription);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getDashboardMetrics = async (req, res) => {
  try {
    const subscriptions =
      await Subscription.find();

    let burnRate = 0;
    let upcomingRenewals = 0;

    const today = new Date();

    subscriptions.forEach((sub) => {
      if (sub.status === "Active") {
        burnRate +=
          sub.billingCycle === "Monthly"
            ? sub.cost
            : sub.cost / 12;
      }

      const daysLeft = Math.ceil(
        (new Date(sub.nextRenewalDate) -
          today) /
          (1000 * 60 * 60 * 24)
      );

      if (daysLeft >= 0 && daysLeft <= 7) {
        upcomingRenewals++;
      }
    });

    res.json({
      burnRate: burnRate.toFixed(2),
      upcomingRenewals,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};