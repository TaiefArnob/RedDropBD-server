import { Request } from "../models/Request.js";

export const createRequest = async (req, res) => {
  try {
    const { bloodGroup, hospital, location, contactName, contactPhone, urgency, notes } = req.body;

    if (!bloodGroup || !hospital || !location || !contactName || !contactPhone) {
      return res.status(400).json({ message: "All required fields must be filled.", success: false });
    }

    const request = await Request.create({
      user: req.user._id,
      bloodGroup, hospital, location, contactName, contactPhone,
      urgency: urgency || "medium",
      notes: notes || "",
    });

    await request.populate("user", "name email phone");

    return res.status(201).json({ message: "Request created successfully.", request, success: true });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const getAllRequests = async (req, res) => {
  try {
    const { bloodGroup, location, urgency } = req.query;
    const filter = { status: "active" };
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (location) filter.location = { $regex: location, $options: "i" };
    if (urgency) filter.urgency = urgency;

    const requests = await Request.find(filter)
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({ requests, count: requests.length, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({ requests, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found.", success: false });

    if (request.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized.", success: false });
    }

    request.status = status;
    await request.save();

    return res.status(200).json({ message: "Request updated.", request, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};

export const deleteRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found.", success: false });

    const isOwner = request.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Not authorized.", success: false });
    }

    await request.deleteOne();
    return res.status(200).json({ message: "Request deleted.", success: true });
  } catch (error) {
    return res.status(500).json({ message: "Server Error", success: false });
  }
};