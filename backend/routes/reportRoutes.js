import express from "express";

import {
  getStudentReport,
  getTeacherReport,
  getDashboardSummary
} from "../controllers/reportController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/students",
  authMiddleware,
  roleMiddleware("hm"),
  getStudentReport
);

router.get(
  "/teachers",
  authMiddleware,
  roleMiddleware("hm"),
  getTeacherReport
);

router.get(
  "/summary",
  authMiddleware,
  roleMiddleware("hm"),
  getDashboardSummary
);

export default router;