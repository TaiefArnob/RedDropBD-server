import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./config/dbConfig.js";
import AuthRoutes from "./routes/userRoutes.js";
import RequestRoutes from "./routes/requestRoutes.js";
import AdminRoutes from "./routes/adminRoutes.js";
import dns from 'dns'

dns.setServers(["0.0.0.0","8.8.8.8"])

dotenv.config();

const PORT = process.env.PORT || 8000;

const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
};

const app = express();
connectDb();

app.use(cors(corsOptions));
app.use(express.json());

// Routes
app.use("/api/auth", AuthRoutes);
app.use("/api/requests", RequestRoutes);
app.use("/api/admin", AdminRoutes);

// Health check
app.get("/health", (req, res) => res.json({ status: "OK", message: "Server is running." }));

// 404 handler
app.use((req, res) => res.status(404).json({ message: "Route not found.", success: false }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal server error.", success: false });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));