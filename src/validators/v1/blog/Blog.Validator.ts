import { body, param, ValidationChain } from "express-validator";

// Create Blog Validator
export const createBlogValidator = (): ValidationChain[] => [
  body("title")
    .exists({ checkFalsy: true })
    .withMessage("Title is required.")
    .isString()
    .withMessage("Title must be a string."),
  body("image")
    .optional()
    .isString()
    .withMessage("Image must be a valid string URL."),
  body("category")
    .exists({ checkFalsy: true })
    .withMessage("Category is required.")
    .isString()
    .withMessage("Category must be a string."),
  body("description")
    .exists({ checkFalsy: true })
    .withMessage("Description is required.")
    .isString()
    .withMessage("Description must be a string."),
];

// Update Blog Validator
export const updateBlogValidator = (): ValidationChain[] => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Blog ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Blog ID must be a positive integer."),
  body("title").optional().isString().withMessage("Title must be a string."),
  body("image").optional().isString().withMessage("Image must be a valid string URL."),
  body("category").optional().isString().withMessage("Category must be a string."),
  body("description").optional().isString().withMessage("Description must be a string."),
];

// Get Blog by ID Validator
export const getBlogValidator = (): ValidationChain[] => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Blog ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Blog ID must be a positive integer."),
];

// Delete Blog Validator
export const deleteBlogValidator = (): ValidationChain[] => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Blog ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Blog ID must be a positive integer."),
];

// Get Blog by Slug Validator
export const getBlogBySlugValidator = (): ValidationChain[] => [
  param("slug")
    .exists({ checkFalsy: true })
    .withMessage("Blog slug is required.")
    .isString()
    .withMessage("Blog slug must be a string."),
];

// Default Export
export default {
  createBlogValidator,
  updateBlogValidator,
  getBlogValidator,
  deleteBlogValidator,
  getBlogBySlugValidator,
};
