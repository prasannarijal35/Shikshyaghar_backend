import { param } from "express-validator";

export const getMessagesValidator = [
  param("userId")
    .notEmpty()
    .withMessage("User ID is required")
    .isInt({ min: 1 })
    .withMessage("User ID must be a valid positive integer"),
];
