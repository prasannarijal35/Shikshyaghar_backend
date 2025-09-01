import { body, param } from "express-validator";
import SubscriptionStatus from "@/enums/subscriptionStatus";

const updateSubscriptionValidator = [
  param("id")
    .exists()
    .withMessage("Subscription id is required")
    .isInt({ gt: 0 })
    .withMessage("Subscription id must be a positive integer"),

  body("teacherSubjectId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("teacherSubjectId must be a positive integer"),

  body("duration")
    .optional()
    .isInt({ min: 1, max: 6 })
    .withMessage("Duration must be 1, 3, or 6 months"),

  body("startDate")
    .optional()
    .isISO8601()
    .withMessage("startDate must be a valid date"),

  body("status")
    .optional()
    .isIn(Object.values(SubscriptionStatus))
    .withMessage(
      `status must be one of: ${Object.values(SubscriptionStatus).join(", ")}`
    ),
];

export default updateSubscriptionValidator;
