import { body, param } from "express-validator";
import SubscriptionStatus from "@/enums/subscriptionStatus";

// Validator for updating a subscription
const updateSubscriptionValidator = [
  // Validate subscription ID in route params
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Subscription id is required")
    .isInt({ gt: 0 })
    .withMessage("Subscription id must be a positive integer"),

  // teacherSubjectId is optional but must be a positive integer if provided
  body("teacherSubjectId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("teacherSubjectId must be a positive integer"),

  // duration is optional, but if provided must be 1, 3, or 6 months
  body("duration")
    .optional()
    .isInt()
    .custom((value) => [1, 3, 6].includes(value))
    .withMessage("Duration must be 1, 3, or 6 months"),

  // startDate is optional, must be valid ISO8601 date
  body("startDate")
    .optional()
    .isISO8601()
    .withMessage("startDate must be a valid date"),

  // status is optional, must be one of the allowed SubscriptionStatus values
  body("status")
    .optional()
    .isIn(Object.values(SubscriptionStatus))
    .withMessage(
      `status must be one of: ${Object.values(SubscriptionStatus).join(", ")}`
    ),
];

export default updateSubscriptionValidator;
