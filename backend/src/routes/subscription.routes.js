const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");
const Subscription = require("../models/Subscription");
const Plan = require("../models/Plan");
const { planIdValidation } = require("../validation/subscription.validation");
const router = express.Router();

/**
 * SUBSCRIBE TO A PLAN
 */
router.post("/subscribe/:planId", authMiddleware, async (req, res) => {
  try {
    //  STEP 1: Validate planId (ADD THIS)
    const { error } = planIdValidation.validate(req.params);
    if (error) {
      return res.status(400).json({ message: "Invalid plan ID" });
    }

    //  STEP 2: Fetch plan from DB
    const plan = await Plan.findById(req.params.planId);
    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    // STEP 3: Create subscription
    const startDate = new Date();
    const endDate = new Date(
      startDate.getTime() + plan.duration * 24 * 60 * 60 * 1000
    );

    const subscription = await Subscription.create({
      user_id: req.user.id,
      plan_id: plan._id,
      start_date: startDate,
      end_date: endDate
    });

    res.status(201).json({
      message: "Subscription successful",
      subscription
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


/**
 * GET MY SUBSCRIPTION
 */
router.get("/my-subscription", authMiddleware, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      user_id: req.user.id,
      status: "active"
    }).populate("plan_id");

    if (!subscription) {
      return res.json({ message: "No active subscription" });
    }

    res.json(subscription);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/**
 * ADMIN: GET ALL SUBSCRIPTIONS
 */
router.get(
  "/admin/subscriptions",
  authMiddleware,
  roleMiddleware("admin"),
  async (req, res) => {
    try {
      const subscriptions = await Subscription.find()
        .populate("user_id", "name email")
        .populate("plan_id");

      res.json(subscriptions);

    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  }
);
module.exports = router;