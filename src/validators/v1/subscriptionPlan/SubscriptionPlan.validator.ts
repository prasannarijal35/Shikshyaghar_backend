import { body, param } from "express-validator";

// Create SubscriptionPlan Validator
export const createSubscriptionPlanValidator = () => [
  body("name")
    .exists({ checkFalsy: true })
    .withMessage("Name is required")
    .isString()
    .withMessage("Name must be a string")
    .trim()
    .bail(),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string")
    .trim(),

  body("durationInDays")
    .exists({ checkFalsy: true })
    .withMessage("Duration (in days) is required")
    .isInt({ gt: 0 })
    .withMessage("Duration must be a positive integer")
    .toInt()
    .bail(),

  body("price")
    .exists({ checkFalsy: true })
    .withMessage("Price is required")
    .isFloat({ gt: 0 })
    .withMessage("Price must be a positive number")
    .toFloat()
    .bail(),

  body("status")
    .optional()
    .isIn(["active", "inactive"])
    .withMessage("Status must be either 'active' or 'inactive'"),
];

// Update SubscriptionPlan Validator
export const updateSubscriptionPlanValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Subscription Plan ID is required")
    .isInt({ gt: 0 })
    .withMessage("Subscription Plan ID must be a positive integer")
    .toInt()
    .bail(),

  ...createSubscriptionPlanValidator(), // reuse same field validators
];

// Delete SubscriptionPlan Validator
export const deleteSubscriptionPlanValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Subscription Plan ID is required")
    .isInt({ gt: 0 })
    .withMessage("Subscription Plan ID must be a positive integer")
    .toInt()
    .bail(),
];

export default {
  createSubscriptionPlanValidator,
  updateSubscriptionPlanValidator,
  deleteSubscriptionPlanValidator,
};
