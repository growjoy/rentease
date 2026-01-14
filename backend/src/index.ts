import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes";
import kosanRoutes from "./routes/kosan.routes";
import adminRoutes from "./routes/admin.routes";
import penyewaRoutes from "./routes/penyewa.routes";
import pemilikRoutes from "./routes/pemilik.routes";
import { requireAdmin, requirePenyewa, requirePemilik } from "./middlewares/auth.middleware";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Public routes
app.use("/api/auth", authRoutes);
app.use("/api/kosan", kosanRoutes); // Public read, protected write

// Role-based protected routes
app.use("/api/admin", requireAdmin, adminRoutes);
app.use("/api/penyewa", requirePenyewa, penyewaRoutes);
app.use("/api/pemilik", requirePemilik, pemilikRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("RentEase Backend API is running 🚀");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "RentEase API v2.0 - Multi-role system",
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API Health: http://localhost:${PORT}/api/health`);
});