import { body, param } from "express-validator";

// Common Validators
const teacherIdValidator = body("teacherId")
  .exists({ checkFalsy: true })
  .withMessage("teacherId is required")
  .isInt({ gt: 0 })
  .withMessage("teacherId must be a positive integer");

const gradeSubjectIdValidator = body("gradeSubjectId")
  .exists({ checkFalsy: true })
  .withMessage("gradeSubjectId is required")
  .isInt({ gt: 0 })
  .withMessage("gradeSubjectId must be a positive integer");

const priceValidator = body("price")
  .optional()
  .isFloat({ min: 0 })
  .withMessage("price must be a positive number");

// ID param validator (for get, update, delete)
const idParamValidator = param("id")
  .exists({ checkFalsy: true })
  .withMessage("id parameter is required")
  .isInt({ gt: 0 })
  .withMessage("id must be a positive integer");

// Create Validator
export const createTeacherSubjectValidator = [
  teacherIdValidator,
  gradeSubjectIdValidator,
  priceValidator,
];

// Update Validator (similar to create, but all fields optional except id param)
export const updateTeacherSubjectValidator = [
  idParamValidator,
  body("teacherId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("teacherId must be a positive integer"),
  body("gradeSubjectId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("gradeSubjectId must be a positive integer"),
  priceValidator,
];

// Get by ID Validator
export const getTeacherSubjectValidator = [idParamValidator];

// Delete Validator
export const deleteTeacherSubjectValidator = [idParamValidator];
export default {
  createTeacherSubjectValidator,
  updateTeacherSubjectValidator,
  getTeacherSubjectValidator,
  deleteTeacherSubjectValidator,
};
