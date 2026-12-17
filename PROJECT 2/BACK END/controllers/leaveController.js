import Leave from "../models/Leave.js";

export const applyLeave = async (req, res) => {
  const { leaveType, startDate, endDate, reason } = req.body;
  if (!startDate || !endDate || !reason) {
    return res.status(400).json({ message: "Start date, end date and reason are required" });
  }
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    return res.status(400).json({ message: "Please provide valid leave dates" });
  }

  const leave = await Leave.create({
    employee: req.user._id, leaveType, startDate: start, endDate: end, reason
  });
  res.status(201).json(leave);
};

export const getLeaves = async (req, res) => {
  const filter = {};
  if (req.user.role === "employee") filter.employee = req.user._id;
  if (req.query.status) filter.status = req.query.status;

  const leaves = await Leave.find(filter)
    .populate("employee", "name email")
    .populate("reviewedBy", "name")
    .sort({ createdAt: -1 });
  res.json(leaves);
};

export const reviewLeave = async (req, res) => {
  const { status, reviewNote } = req.body;
  if (!["approved", "rejected"].includes(status)) {
    return res.status(400).json({ message: "Status must be approved or rejected" });
  }

  const leave = await Leave.findById(req.params.id);
  if (!leave) return res.status(404).json({ message: "Leave request not found" });
  if (leave.status !== "pending") {
    return res.status(409).json({ message: "This leave request has already been reviewed" });
  }

  leave.status = status;
  leave.reviewNote = reviewNote || "";
  leave.reviewedBy = req.user._id;
  await leave.save();
  res.json(await leave.populate([
    { path: "employee", select: "name email" },
    { path: "reviewedBy", select: "name" }
  ]));
};

export const cancelLeave = async (req, res) => {
  const leave = await Leave.findOne({ _id: req.params.id, employee: req.user._id });
  if (!leave) return res.status(404).json({ message: "Leave request not found" });
  if (leave.status !== "pending") {
    return res.status(400).json({ message: "Only pending leave requests can be cancelled" });
  }
  await leave.deleteOne();
  res.json({ message: "Leave request cancelled" });
};
