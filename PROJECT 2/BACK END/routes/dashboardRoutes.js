import { Router } from "express";
import { protect, authorize } from "../middleware/auth.js";
import { getDashboard } from "../controllers/dashboardController.js";

const router = Router();

router.get("/", protect, authorize("admin", "manager"), getDashboard);

export default router;
