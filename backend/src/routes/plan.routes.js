const express = require("express");
const Plan = require("../models/Plan");

const router = express.Router();

/**
 * GET ALL PLANS
 */
router.get("/", async (req, res) => {
  try {
    const plans = await Plan.find();
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;