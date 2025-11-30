const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const auth = require("../middleware/auth");

// ✅ Employee: Check-in
router.post("/checkin", auth, async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({ message: "Only employees can check in" });
    }

    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const existing = await Attendance.findOne({
      userId: req.user._id,
      date: today,
    });

    if (existing) {
      return res.status(400).json({ message: "Already checked in today" });
    }

    const now = new Date();
    const att = new Attendance({
      userId: req.user._id,
      date: today,
      checkInTime: now,
      status: "present",
    });

    await att.save();
    res.json(att);
  } catch (err) {
    console.error("CHECKIN ERROR", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Employee: Check-out
router.post("/checkout", auth, async (req, res) => {
  try {
    if (req.user.role !== "employee") {
      return res.status(403).json({ message: "Only employees can check out" });
    }

    const today = new Date().toISOString().slice(0, 10);
    const now = new Date();

    const att = await Attendance.findOne({
      userId: req.user._id,
      date: today,
    });

    if (!att) {
      return res.status(400).json({ message: "No check-in found" });
    }

    if (att.checkOutTime) {
      return res.status(400).json({ message: "Already checked out" });
    }

    att.checkOutTime = now;

    const diffMs = att.checkOutTime - att.checkInTime;
    att.totalHours = Math.round((diffMs / (1000 * 60 * 60)) * 100) / 100;

    await att.save();
    res.json(att);
  } catch (err) {
    console.error("CHECKOUT ERROR", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Employee: My history
router.get("/my-history", auth, async (req, res) => {
  try {
    const data = await Attendance.find({ userId: req.user._id })
      .sort({ date: -1 })
      .limit(100);

    res.json(data);
  } catch (err) {
    console.error("MY HISTORY ERROR", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Manager: All attendance (no auth restriction for demo)
router.get("/all", async (req, res) => {
  try {
    const data = await Attendance.find({})
      .populate("userId", "name email employeeId department")
      .sort({ date: -1 });

    console.log("ALL ATTENDANCE COUNT:", data.length);
    res.json(data);
  } catch (err) {
    console.error("ALL ATTENDANCE ERROR", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
