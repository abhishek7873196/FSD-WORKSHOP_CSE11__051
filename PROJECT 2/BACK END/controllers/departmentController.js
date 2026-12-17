import Department from "../models/Department.js";
import User from "../models/User.js";

export const getDepartments = async (req, res) => {
  const departments = await Department.find().populate("manager", "name email").sort({ name: 1 });
  res.json(departments);
};

export const createDepartment = async (req, res) => {
  const { name, description, manager } = req.body;
  if (!name) return res.status(400).json({ message: "Department name is required" });

  if (manager) {
    const managerUser = await User.findOne({ _id: manager, role: { $in: ["manager", "admin"] } });
    if (!managerUser) return res.status(400).json({ message: "Selected manager was not found" });
  }

  const department = await Department.create({ name, description, manager: manager || null });
  res.status(201).json(await department.populate("manager", "name email"));
};

export const updateDepartment = async (req, res) => {
  const department = await Department.findById(req.params.id);
  if (!department) return res.status(404).json({ message: "Department not found" });

  const { name, description, manager } = req.body;
  if (name !== undefined) department.name = name;
  if (description !== undefined) department.description = description;
  if (manager !== undefined) {
    if (manager) {
      const managerUser = await User.findOne({ _id: manager, role: { $in: ["manager", "admin"] } });
      if (!managerUser) return res.status(400).json({ message: "Selected manager was not found" });
    }
    department.manager = manager || null;
  }
  await department.save();
  res.json(await department.populate("manager", "name email"));
};

export const deleteDepartment = async (req, res) => {
  const department = await Department.findByIdAndDelete(req.params.id);
  if (!department) return res.status(404).json({ message: "Department not found" });
  res.json({ message: "Department deleted" });
};
