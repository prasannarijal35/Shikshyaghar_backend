import { body, param } from "express-validator";

// Create Subject Validator
export const createSubjectValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Subject name is required.")
    .isLength({ max: 100 })
    .withMessage("Subject name should not exceed 100 characters."),

  body("slug")
    .trim()
    .notEmpty()
    .withMessage("Slug is required.")
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage(
      "Slug must be lowercase and can contain only letters, numbers, and hyphens."
    ),
];

// Delete Subject Validator
export const deleteSubjectValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Subject ID is required")
    .isInt({ gt: 0 })
    .withMessage("Subject ID must be a positive integer")
    .toInt()
    .bail(),
];

// Get Single Subject Validator
export const getSubjectValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Subject ID is required")
    .isInt({ gt: 0 })
    .withMessage("Subject ID must be a positive integer")
    .toInt()
    .bail(),
];

export const getSubjectByIdValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("ID is required")
    .isInt({ gt: 0 })
    .withMessage("ID must be a valid positive integer")
    .toInt(),
];
//  Optional: default export
export default {
  createSubjectValidator,
  deleteSubjectValidator,
  getSubjectValidator,
  getSubjectByIdValidator,
};
