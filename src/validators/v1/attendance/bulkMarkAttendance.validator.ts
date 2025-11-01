import { body } from "express-validator";
import Validate from "../../Validate";
import AttendanceStatus from "@/enums/attendanceStatus";

const bulkMarkAttendanceValidator = [
  body("teacherSubjectId")
    .notEmpty()
    .withMessage("Teacher Subject ID is required")
    .isInt({ min: 1 })
    .withMessage("Teacher Subject ID must be a positive integer"),

  body("attendanceDate")
    .notEmpty()
    .withMessage("Attendance date is required")
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .withMessage("Date must be in YYYY-MM-DD format")
    .custom((value) => {
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        throw new Error("Invalid date");
      }
      return true;
    }),

  body("attendances")
    .notEmpty()
    .withMessage("Attendances array is required")
    .isArray({ min: 1 })
    .withMessage("Attendances must be a non-empty array"),

  body("attendances.*.subscriptionId")
    .notEmpty()
    .withMessage("Subscription ID is required for each attendance record")
    .isInt({ min: 1 })
    .withMessage("Subscription ID must be a positive integer"),

  body("attendances.*.status")
    .notEmpty()
    .withMessage("Status is required for each attendance record")
    .isIn(Object.values(AttendanceStatus))
    .withMessage(
      `Status must be one of: ${Object.values(AttendanceStatus).join(", ")}`
    ),

  body("attendances.*.remarks")
    .optional()
    .isString()
    .withMessage("Remarks must be a string")
    .isLength({ max: 500 })
    .withMessage("Remarks must not exceed 500 characters"),

  Validate,
];

export default bulkMarkAttendanceValidator;
