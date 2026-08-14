import express from "express";

import {
  markStudentAttendance,
  getMyStudentAttendance,
  getStudentAttendanceById,
  getAllStudentAttendance
} from "../controllers/studentAttendanceController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
  "/mark",
  authMiddleware,
  roleMiddleware("student"),
  markStudentAttendance
);

router.get(
  "/my-history",
  authMiddleware,
  roleMiddleware("student"),
  getMyStudentAttendance
);

router.get(
  "/student/:studentId",
  authMiddleware,
  roleMiddleware("teacher", "hm"),
  getStudentAttendanceById
);

router.get(
  "/all",
  authMiddleware,
  roleMiddleware("teacher", "hm"),
  getAllStudentAttendance
);

export default router;