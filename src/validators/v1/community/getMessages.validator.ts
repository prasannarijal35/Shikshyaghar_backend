import { param } from "express-validator";

export const getMessagesValidator = [
  param("teacherSubjectId")
    .notEmpty()
    .withMessage("Teacher subject ID is required")
    .isInt({ min: 1 })
    .withMessage("Teacher subject ID must be a valid positive integer"),
];
