import express from "express";

import {
  markTeacherAttendance,
  getMyTeacherAttendance,
  getTeacherAttendanceById,
  getAllTeacherAttendance
} from "../controllers/teacherAttendanceController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
  "/mark",
  authMiddleware,
  roleMiddleware("teacher"),
  markTeacherAttendance
);

router.get(
  "/my-history",
  authMiddleware,
  roleMiddleware("teacher"),
  getMyTeacherAttendance
);

router.get(
  "/teacher/:teacherId",
  authMiddleware,
  roleMiddleware("hm"),
  getTeacherAttendanceById
);

router.get(
  "/all",
  authMiddleware,
  roleMiddleware("hm"),
  getAllTeacherAttendance
);

export default router;