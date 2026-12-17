import User from "../models/User.js";
import Department from "../models/Department.js";
import Attendance from "../models/Attendance.js";
import Leave from "../models/Leave.js";

export const getDashboard = async (req, res) => {
  const [employees, departments, pendingLeaves, attendanceToday] = await Promise.all([
    User.countDocuments({ role: "employee", isActive: true }),
    Department.countDocuments(),
    Leave.countDocuments({ status: "pending" }),
    Attendance.countDocuments({ date: new Date().toISOString().slice(0, 10) })
  ]);

  res.json({
    employees,
    departments,
    pendingLeaves,
    attendanceToday
  });
};
