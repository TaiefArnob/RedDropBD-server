import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  bloodGroup: { type: String, required: true },
  hospital: { type: String, required: true },
  location: { type: String, required: true },
  contactName: { type: String, required: true },
  contactPhone: { type: String, required: true },
  urgency: { type: String, enum: ["low", "medium", "critical"], default: "medium" },
  status: { type: String, enum: ["active", "fulfilled", "cancelled"], default: "active" },
  notes: { type: String, default: "" },
}, { timestamps: true });

export const Request = mongoose.model("Request", requestSchema);