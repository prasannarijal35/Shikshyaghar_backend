import { Router } from "express";
import {
  markAttendance,
  getAttendanceBySubscription,
  getStudentsAttendance,
  bulkMarkAttendance,
} from "@/controllers/v1/attendance";
import {
  markAttendanceValidator,
  bulkMarkAttendanceValidator,
  getAttendanceValidator,
} from "@/validators/v1/attendance";
import { authMiddleware } from "@/middlewares";

const router = Router();

/**
 * @route   POST /api/v1/attendance/mark
 * @desc    Mark or update attendance for a single student
 * @access  Private - Teachers only
 */
router.post("/mark", authMiddleware, markAttendanceValidator, markAttendance);

/**
 * @route   POST /api/v1/attendance/bulk
 * @desc    Bulk mark attendance for multiple students
 * @access  Private - Teachers only
 */
router.post(
  "/bulk",
  authMiddleware,
  bulkMarkAttendanceValidator,
  bulkMarkAttendance
);

/**
 * @route   GET /api/v1/attendance/subscription/:subscriptionId
 * @desc    Get attendance records for a specific subscription
 * @access  Private - Teacher of the class or the student
 */
router.get(
  "/subscription/:subscriptionId",
  authMiddleware,
  getAttendanceValidator,
  getAttendanceBySubscription
);

/**
 * @route   GET /api/v1/attendance/teacher-subject/:teacherSubjectId
 * @desc    Get all students' attendance for a teacher subject
 * @access  Private - Teachers only
 */
router.get(
  "/teacher-subject/:teacherSubjectId",
  authMiddleware,
  getStudentsAttendance
);

export default router;
