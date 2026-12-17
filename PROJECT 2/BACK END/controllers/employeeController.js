import User from "../models/User.js";

export const getEmployees = async (req, res) => {
  const employees = await User.find({ role: "employee" }).select("-password").sort({ createdAt: -1 });
  res.json(employees);
};

export const getEmployee = async (req, res) => {
  const employee = await User.findOne({ _id: req.params.id, role: "employee" }).select("-password");
  if (!employee) return res.status(404).json({ message: "Employee not found" });
  res.json(employee);
};

export const createEmployee = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }
  if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });

  const normalizedEmail = email.toLowerCase().trim();
  if (await User.findOne({ email: normalizedEmail })) {
    return res.status(409).json({ message: "Email already registered" });
  }

  const employee = await User.create({
    name, email: normalizedEmail, password, role: "employee"
  });
  res.status(201).json(employee);
};

export const updateEmployee = async (req, res) => {
  const employee = await User.findOne({ _id: req.params.id, role: "employee" });
  if (!employee) return res.status(404).json({ message: "Employee not found" });

  const { name, email, isActive, password } = req.body;
  if (name !== undefined) employee.name = name;
  if (email !== undefined) employee.email = email.toLowerCase().trim();
  if (isActive !== undefined) employee.isActive = isActive;
  if (password) {
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });
    employee.password = password;
  }
  await employee.save();
  res.json(employee);
};

export const deleteEmployee = async (req, res) => {
  const employee = await User.findOneAndDelete({ _id: req.params.id, role: "employee" });
  if (!employee) return res.status(404).json({ message: "Employee not found" });
  res.json({ message: "Employee deleted" });
};
