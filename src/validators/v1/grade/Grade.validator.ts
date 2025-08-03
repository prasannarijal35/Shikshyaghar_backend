import { body, param } from "express-validator";

// Create Grade Validator
export const createGradeValidator = () => [
  body("name")
    .exists({ checkNull: true, checkFalsy: true })
    .withMessage("Name is required")
    .isString()
    .withMessage("Name must be a string")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters long")
    .isLength({ max: 255 })
    .withMessage("Name must be at most 255 characters long")
    .bail(),

  body("slug")
    .exists({ checkNull: true, checkFalsy: true })
    .withMessage("Slug is required")
    .isString()
    .withMessage("Slug must be a string")
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage(
      "Slug must be lowercase and can contain only letters, numbers, and hyphens"
    )
    .isLength({ max: 255 })
    .withMessage("Slug must be at most 255 characters long")
    .bail(),
];

// Delete Grade Validator
export const deleteGradeValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Grade ID is required")
    .isInt({ gt: 0 })
    .withMessage("Grade ID must be a positive integer")
    .toInt()
    .bail(),
];

//  Get Grade Validator
export const getGradeValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Grade ID is required")
    .isInt({ gt: 0 })
    .withMessage("Grade ID must be a positive integer")
    .toInt()
    .bail(),
];
export const getGradeValidatorById = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Grade ID is required")
    .isInt({ gt: 0 })
    .withMessage("Grade ID must be a positive integer")
    .toInt(),
];

//  Optional: Default export for grouped access
export default {
  createGradeValidator,
  deleteGradeValidator,
  getGradeValidator,
  getGradeValidatorById,
};
