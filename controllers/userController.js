import { User } from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, bloodGroup, location, phone } = req.body;

    if (!name || !email || !password || !bloodGroup || !location || !phone) {
      return res.status(400).json({ message: "All fields are required.", success: false });
    }

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exists.", success: false });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name, email, password: hashedPassword, bloodGroup, location, phone,
    });

    return res.status(201).json({
      message: "User created successfully.",
      _id: user._id,
      name: user.name,
      email: user.email,
      bloodGroup: user.bloodGroup,
      location: user.location,
      phone: user.phone,
      isDonor: user.isDonor,
      isAvailable: user.isAvailable,
      role: user.role,
      token: generateToken(user._id),
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required.", success: false });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials.", success: false });
    }

    if (user.isBlocked) {
      return res.status(403).json({ message: "Your account has been blocked.", success: false });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials.", success: false });
    }

    return res.status(200).json({
      message: "Login successful.",
      _id: user._id,
      name: user.name,
      email: user.email,
      bloodGroup: user.bloodGroup,
      location: user.location,
      phone: user.phone,
      isDonor: user.isDonor,
      isAvailable: user.isAvailable,
      lastDonationDate: user.lastDonationDate,
      role: user.role,
      token: generateToken(user._id),
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, phone, location, bloodGroup, isDonor, isAvailable, lastDonationDate } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found.", success: false });

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (location) user.location = location;
    if (bloodGroup) user.bloodGroup = bloodGroup;
    if (isDonor !== undefined) user.isDonor = isDonor;
    if (isAvailable !== undefined) user.isAvailable = isAvailable;
    if (lastDonationDate) user.lastDonationDate = lastDonationDate;

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully.",
      _id: user._id,
      name: user.name,
      email: user.email,
      bloodGroup: user.bloodGroup,
      location: user.location,
      phone: user.phone,
      isDonor: user.isDonor,
      isAvailable: user.isAvailable,
      lastDonationDate: user.lastDonationDate,
      role: user.role,
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    return res.status(200).json({ user, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const searchDonors = async (req, res) => {
  try {
    const { bloodGroup, location } = req.query;
    const filter = { isDonor: true, isAvailable: true };

    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (location) filter.location = { $regex: location, $options: "i" };

    const donors = await User.find(filter).select("-password -role -isBlocked");
    return res.status(200).json({ donors, count: donors.length, success: true });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};