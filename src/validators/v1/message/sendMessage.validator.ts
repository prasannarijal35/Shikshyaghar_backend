import { body } from "express-validator";

export const sendMessageValidator = [
  body("receiverId")
    .notEmpty()
    .withMessage("Receiver ID is required")
    .isInt({ min: 1 })
    .withMessage("Receiver ID must be a valid positive integer"),

  body("message")
    .notEmpty()
    .withMessage("Message is required")
    .isString()
    .withMessage("Message must be a string")
    .trim()
    .isLength({ min: 1, max: 5000 })
    .withMessage("Message must be between 1 and 5000 characters"),
];
