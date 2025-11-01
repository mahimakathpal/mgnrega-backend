import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./utils/db.js";
import mgnregaRoutes from "./routes/mgnregaRoutes.js";
import cron from "node-cron";
import fetchAndCacheMGNREGAData from "./utils/fetchMGNREGA.js";

dotenv.config();
connectDB();

// Fetch Maharashtra data at startup
fetchAndCacheMGNREGAData("MAHARASHTRA");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/mgnrega", mgnregaRoutes);

// Refresh every 12 hours
cron.schedule("0 */12 * * *", async () => {
  console.log("🔄 Refreshing MGNREGA data for Maharashtra...");
  await fetchAndCacheMGNREGAData("MAHARASHTRA");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
