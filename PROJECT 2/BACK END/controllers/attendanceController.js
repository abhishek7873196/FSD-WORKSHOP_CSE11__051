import Attendance from "../models/Attendance.js";
import User from "../models/User.js";

const today = () => new Date().toISOString().slice(0, 10);

export const checkIn = async (req, res) => {
  const date = today();
  let record = await Attendance.findOne({ employee: req.user._id, date });
  if (record?.checkIn) return res.status(409).json({ message: "You have already checked in today" });

  if (!record) {
    record = await Attendance.create({
      employee: req.user._id, date, checkIn: new Date(), status: "present"
    });
  } else {
    record.checkIn = new Date();
    await record.save();
  }
  res.status(201).json(record);
};

export const checkOut = async (req, res) => {
  const record = await Attendance.findOne({ employee: req.user._id, date: today() });
  if (!record?.checkIn) return res.status(400).json({ message: "Check in before checking out" });
  if (record.checkOut) return res.status(409).json({ message: "You have already checked out today" });

  record.checkOut = new Date();
  await record.save();
  res.json(record);
};

export const getAttendance = async (req, res) => {
  const filter = {};
  if (req.user.role === "employee") filter.employee = req.user._id;
  if (req.query.employee && req.user.role !== "employee") filter.employee = req.query.employee;
  if (req.query.date) filter.date = req.query.date;

  const records = await Attendance.find(filter)
    .populate("employee", "name email")
    .sort({ date: -1, createdAt: -1 });
  res.json(records);
};

export const getTodayAttendance = async (req, res) => {
  const record = await Attendance.findOne({ employee: req.user._id, date: today() });
  res.json(record);
};

export const createAttendance = async (req, res) => {
  const { employee, date, checkIn: start, checkOut: end, status } = req.body;
  if (!employee || !date) return res.status(400).json({ message: "Employee and date are required" });
  const user = await User.findOne({ _id: employee, role: "employee" });
  if (!user) return res.status(404).json({ message: "Employee not found" });

  const record = await Attendance.create({
    employee, date, checkIn: start || null, checkOut: end || null, status: status || "present"
  });
  res.status(201).json(record);
};
