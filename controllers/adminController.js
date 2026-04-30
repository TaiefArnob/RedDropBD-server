import { User } from "../models/User.js";
import { Request } from "../models/Request.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    return res.status(200).json({ users, count: users.length, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const toggleBlockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found.", success: false });
    if (user.role === "admin") return res.status(403).json({ message: "Cannot block an admin.", success: false });

    user.isBlocked = !user.isBlocked;
    await user.save();

    return res.status(200).json({
      message: `User ${user.isBlocked ? "blocked" : "unblocked"} successfully.`,
      success: true,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found.", success: false });
    if (user.role === "admin") return res.status(403).json({ message: "Cannot delete an admin.", success: false });

    await user.deleteOne();
    return res.status(200).json({ message: "User deleted.", success: true });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const getAllRequestsAdmin = async (req, res) => {
  try {
    const requests = await Request.find({})
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });
    return res.status(200).json({ requests, count: requests.length, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalDonors = await User.countDocuments({ isDonor: true, isAvailable: true });
    const totalRequests = await Request.countDocuments({});
    const activeRequests = await Request.countDocuments({ status: "active" });
    const blockedUsers = await User.countDocuments({ isBlocked: true });

    return res.status(200).json({
      stats: { totalUsers, totalDonors, totalRequests, activeRequests, blockedUsers },
      success: true,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};