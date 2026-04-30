import express from "express";
import {
  createRequest,
  getAllRequests,
  getMyRequests,
  updateRequestStatus,
  deleteRequest,
} from "../controllers/requestController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", getAllRequests);
router.post("/", protect, createRequest);
router.get("/mine", protect, getMyRequests);
router.put("/:id/status", protect, updateRequestStatus);
router.delete("/:id", protect, deleteRequest);

export default router;