import { query } from "express-validator";
import Validate from "../../Validate";
import AttendanceStatus from "@/enums/attendanceStatus";

const getAttendanceValidator = [
  query("startDate")
    .optional()
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .withMessage("Start date must be in YYYY-MM-DD format")
    .custom((value) => {
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        throw new Error("Invalid start date");
      }
      return true;
    }),

  query("endDate")
    .optional()
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .withMessage("End date must be in YYYY-MM-DD format")
    .custom((value) => {
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        throw new Error("Invalid end date");
      }
      return true;
    })
    .custom((endDate, { req }) => {
      if (req.query && req.query.startDate) {
        const start = new Date(req.query.startDate as string);
        const end = new Date(endDate);
        if (end < start) {
          throw new Error("End date must be after start date");
        }
      }
      return true;
    }),

  query("status")
    .optional()
    .isIn(Object.values(AttendanceStatus))
    .withMessage(
      `Status must be one of: ${Object.values(AttendanceStatus).join(", ")}`
    ),

  Validate,
];

export default getAttendanceValidator;
