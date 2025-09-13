// src/validators/v1/review.validator.ts
import { body, param } from "express-validator";

// Create Review Validator
const createReviewValidator = () => [
  body("teacherId")
    .exists({ checkFalsy: true })
    .withMessage("teacherId is required")
    .isInt({ gt: 0 })
    .withMessage("teacherId must be a positive integer"),
  body("description")
    .exists({ checkFalsy: true })
    .withMessage("Review description is required")
    .isString()
    .withMessage("Description must be a string")
    .isLength({ min: 5, max: 1000 })
    .withMessage("Description must be between 5 and 1000 characters"),
];
export default createReviewValidator;

// Update Review Validator
const updateReviewValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Review ID is required")
    .isInt({ gt: 0 })
    .withMessage("Review ID must be a positive integer"),
  body("description")
    .exists({ checkFalsy: true })
    .withMessage("Review description is required")
    .isString()
    .withMessage("Description must be a string")
    .isLength({ min: 5, max: 1000 })
    .withMessage("Description must be between 5 and 1000 characters"),
];
export { updateReviewValidator };

// Delete Review Validator
const deleteReviewValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Review ID is required")
    .isInt({ gt: 0 })
    .withMessage("Review ID must be a positive integer"),
];
export { deleteReviewValidator };

// Get Review By ID Validator
const getReviewByIdValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Review ID is required")
    .isInt({ gt: 0 })
    .withMessage("Review ID must be a positive integer"),
];
export { getReviewByIdValidator };

// Get Reviews By Teacher Validator
const getReviewsByTeacherValidator = () => [
  param("teacherId")
    .exists({ checkFalsy: true })
    .withMessage("Teacher ID is required")
    .isInt({ gt: 0 })
    .withMessage("Teacher ID must be a positive integer"),
  param("page")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("Page must be a positive integer"),
  param("limit")
    .optional()
    .isInt({ gt: 0, lt: 101 })
    .withMessage("Limit must be between 1 and 100"),
];
export { getReviewsByTeacherValidator };
