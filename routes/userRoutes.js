import express from "express";
import {
  registerUser,
  loginUser,
  updateProfile,
  getMe,
  searchDonors,
} from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.put("/profile", protect, updateProfile);
router.get("/donors/search", searchDonors);

export default router;