import { Router } from "express";
import { protect, authorize } from "../middleware/auth.js";
import {
  checkIn, checkOut, getAttendance, getTodayAttendance, createAttendance
} from "../controllers/attendanceController.js";

const router = Router();

router.use(protect);
router.get("/", getAttendance);
router.get("/today", getTodayAttendance);
router.post("/check-in", checkIn);
router.post("/check-out", checkOut);
router.post("/", authorize("admin", "manager"), createAttendance);

export default router;
