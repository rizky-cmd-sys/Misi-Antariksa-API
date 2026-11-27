// server.js
// Entry point: menyalakan server, koneksi database, dan routes

import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db.js";
import misiRoutes from "./routes/misiRoutes.js";

const app = express();

// Membaca body request dalam format JSON
app.use(express.json());

app.use("/api/misi", misiRoutes);

// Jika URL tidak ada di routes, kirim 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Endpoint tidak ditemukan" });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
  });
};

startServer();