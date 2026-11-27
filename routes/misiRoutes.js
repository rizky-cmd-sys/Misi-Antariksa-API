// routes/misiRoutes.js
// Menghubungkan URL dan HTTP method dengan fungsi di controller.

import express from "express";
import {
  createMisi,
  getAllMisi,
  getMisiById,
  updateMisi,
  deleteMisi,
} from "../controllers/misiController.js";

const router = express.Router();

// Base path: /api/misi (diatur di server.js)
router.route("/").get(getAllMisi).post(createMisi);
router.route("/:id").get(getMisiById).put(updateMisi).delete(deleteMisi);

export default router;