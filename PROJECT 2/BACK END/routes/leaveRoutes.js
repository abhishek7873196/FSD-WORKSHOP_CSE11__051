import { Router } from "express";
import { protect, authorize } from "../middleware/auth.js";
import { applyLeave, getLeaves, reviewLeave, cancelLeave } from "../controllers/leaveController.js";

const router = Router();

router.use(protect);
router.get("/", getLeaves);
router.post("/", applyLeave);
router.patch("/:id/review", authorize("admin", "manager"), reviewLeave);
router.delete("/:id", cancelLeave);

export default router;
