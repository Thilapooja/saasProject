const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Plan = require("../models/Plan");

dotenv.config();

const plans = [
  {
    name: "Free",
    price: 0,
    features: ["Basic access", "Limited usage"],
    duration: 30
  },
  {
    name: "Pro",
    price: 499,
    features: ["Unlimited usage", "Analytics", "Email support"],
    duration: 30
  },
  {
    name: "Enterprise",
    price: 1999,
    features: ["All Pro features", "Priority support", "Custom reports"],
    duration: 365
  }
];

const seedPlans = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding");

    // Prevent duplicate seeding
    const existingPlans = await Plan.countDocuments();
    if (existingPlans > 0) {
      console.log("Plans already exist. Skipping seeding.");
      process.exit();
    }

    await Plan.insertMany(plans);
    console.log("Plans seeded successfully");

    process.exit();
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedPlans();
