import { query } from "express-validator";

const getAllTeacherSubjectsValidator = [
  // Pagination
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),

  // Filters
  query("teacherId")
    .optional()
    .isInt({ min: 1 })
    .withMessage("TeacherId must be a positive integer"),

  query("gradeSubjectId")
    .optional()
    .isInt({ min: 1 })
    .withMessage("GradeSubjectId must be a positive integer"),

  // Price filters
  query("minPrice")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("minPrice must be a positive number"),

  query("maxPrice")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("maxPrice must be a positive number"),

  // Sorting
  query("sortBy")
    .optional()
    .isIn(["createdAt", "price", "startTime"])
    .withMessage("sortBy must be one of: createdAt, price, startTime"),

  query("sortOrder")
    .optional()
    .isIn(["ASC", "DESC"])
    .withMessage("sortOrder must be either ASC or DESC"),

  // Search
  query("search")
    .optional()
    .isString()
    .trim()
    .escape()
    .withMessage("Search must be a string"),
];
export default getAllTeacherSubjectsValidator;
