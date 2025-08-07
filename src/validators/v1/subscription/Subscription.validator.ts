import { body, param } from "express-validator";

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
    .isInt({ min: 1, max: 12 })
    .withMessage("duration must be an integer between 1 and 12 (months)"),
];

const updateSubscriptionValidator = [
  param("id")
    .exists()
    .withMessage("Subscription id parameter is required")
    .isInt({ gt: 0 })
    .withMessage("Subscription id must be a positive integer"),

  body("startDate")
    .optional()
    .isISO8601()
    .withMessage("startDate must be a valid date"),

  body("duration")
    .optional()
    .isInt({ min: 1, max: 12 })
    .withMessage("duration must be an integer between 1 and 12 (months)"),

  body("status")
    .optional()
    .isIn(["active", "expired"])
    .withMessage("status must be 'active' or 'expired'"),
];

export default { createSubscriptionValidator, updateSubscriptionValidator };
