import express from "express";
import {
  getAllUsers,
  toggleBlockUser,
  deleteUser,
  getAllRequestsAdmin,
  getStats,
} from "../controllers/adminController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/stats", getStats);
router.get("/users", getAllUsers);
router.put("/users/:id/block", toggleBlockUser);
router.delete("/users/:id", deleteUser);
router.get("/requests", getAllRequestsAdmin);

export default router;