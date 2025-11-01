import { body } from "express-validator";
import Validate from "../../Validate";
import AttendanceStatus from "@/enums/attendanceStatus";

const markAttendanceValidator = [
  body("subscriptionId")
    .notEmpty()
    .withMessage("Subscription ID is required")
    .isInt({ min: 1 })
    .withMessage("Subscription ID must be a positive integer"),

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

  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(Object.values(AttendanceStatus))
    .withMessage(
      `Status must be one of: ${Object.values(AttendanceStatus).join(", ")}`
    ),

  body("remarks")
    .optional()
    .isString()
    .withMessage("Remarks must be a string")
    .isLength({ max: 500 })
    .withMessage("Remarks must not exceed 500 characters"),

  Validate,
];

export default markAttendanceValidator;
