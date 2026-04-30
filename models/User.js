import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  location: { type: String, required: true },
  phone: { type: String, required: true },
  isDonor: { type: Boolean, default: true },
  isAvailable: { type: Boolean, default: true },
  isBlocked: { type: Boolean, default: false },
  lastDonationDate: { type: Date },
  role: { type: String, enum: ["user", "admin"], default: "user" },
}, { timestamps: true });

export const User = mongoose.model("User", userSchema);