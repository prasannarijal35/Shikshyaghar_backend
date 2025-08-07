import { body, param } from "express-validator";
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
    .isInt({ min: 1, max: 365 })
    .withMessage("duration must be an integer between 1 and 365 (days)"),

  body("status")
    .optional()
    .isIn(["active", "expired"])
    .withMessage("status must be 'active' or 'expired'"),
];
export default updateSubscriptionValidator;
