import { body } from "express-validator";

const createSubscriptionValidator = [
  body("studentId")
    .exists()
    .withMessage("studentId is required")
    .isInt({ gt: 0 })
    .withMessage("studentId must be a positive integer"),

  body("teacherSubjectId")
    .exists()
    .withMessage("teacherSubjectId is required")
    .isInt({ gt: 0 })
    .withMessage("teacherSubjectId must be a positive integer"),

  body("startDate")
    .exists()
    .withMessage("startDate is required")
    .isISO8601()
    .withMessage("startDate must be a valid date"),

  body("duration")
    .exists()
    .withMessage("duration is required")
    .isInt({ min: 1, max: 365 })
    .withMessage("duration must be an integer between 1 and 365 (days)"),
];
export default createSubscriptionValidator;
