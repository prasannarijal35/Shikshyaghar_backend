import { param } from "express-validator";

export const deleteLiveClassValidator = [
  param("id")
    .exists()
    .withMessage("Class ID is required")
    .isInt({ gt: 0 })
    .withMessage("Class ID must be a positive integer"),
];
