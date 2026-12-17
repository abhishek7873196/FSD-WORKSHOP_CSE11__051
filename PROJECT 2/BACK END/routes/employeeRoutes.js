import { Router } from "express";
import { protect, authorize } from "../middleware/auth.js";
import {
  getEmployees, getEmployee, createEmployee, updateEmployee, deleteEmployee
} from "../controllers/employeeController.js";

const router = Router();

router.use(protect);
router.get("/", getEmployees);
router.get("/:id", getEmployee);
router.post("/", authorize("admin", "manager"), createEmployee);
router.put("/:id", authorize("admin", "manager"), updateEmployee);
router.delete("/:id", authorize("admin"), deleteEmployee);

export default router;
