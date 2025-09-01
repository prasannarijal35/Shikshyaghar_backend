import { body, param, query } from "express-validator";
import { Subject } from "@/models";

// Validator for creating a new subject
export const createSubjectValidator = [
  // 1. Basic validation for the 'name' field
  body("name")
    .notEmpty()
    .withMessage("Subject name is required.")
    .isString()
    .withMessage("Subject name must be a string.")
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Subject name must be between 2 and 100 characters long."),

  // 2. Custom validator to check for a unique name
  body("name").custom(async (name) => {
    const existingSubject = await Subject.findOne({ where: { name } });
    if (existingSubject) {
      throw new Error("A subject with this name already exists.");
    }
    return true;
  }),
];

// Validator for getting a single subject by its ID
export const getSubjectByIdValidator = [
  param("id")
    .notEmpty()
    .withMessage("Subject ID is required.")
    .isInt({ min: 1 })
    .withMessage("Subject ID must be a positive integer."),
];

// Validator for deleting a subject by its ID
export const deleteSubjectValidator = [
  param("id")
    .notEmpty()
    .withMessage("Subject ID is required.")
    .isInt({ min: 1 })
    .withMessage("Subject ID must be a positive integer."),
];

// Validator for getting all subjects with optional pagination and search
export const getAllSubjectsValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer."),

  query("limit")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Limit must be a positive integer."),

  query("search").optional().isString().withMessage("Search must be a string."),
];
