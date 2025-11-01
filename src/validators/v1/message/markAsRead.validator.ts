import { body } from "express-validator";

export const markAsReadValidator = [
  body("messageIds")
    .notEmpty()
    .withMessage("Message IDs are required")
    .isArray({ min: 1 })
    .withMessage("Message IDs must be a non-empty array"),

  body("messageIds.*")
    .isInt({ min: 1 })
    .withMessage("Each message ID must be a valid positive integer"),
];
