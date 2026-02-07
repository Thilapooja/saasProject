const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database
connectDB();
//routes
const authRoutes = require("./routes/auth.routes");
app.use("/api/auth", authRoutes);
// Test route
app.get("/", (req, res) => {
  res.send("SaaS Backend API is running");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const protectedRoutes = require("./routes/protected.routes");
app.use("/api", protectedRoutes);

const planRoutes = require("./routes/plan.routes");
app.use("/api/plans", planRoutes);

const subscriptionRoutes = require("./routes/subscription.routes");
app.use("/api", subscriptionRoutes);