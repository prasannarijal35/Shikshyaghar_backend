import { param, query } from "express-validator";

const getTeacherSubjectsByTeacherValidator = [
  param("teacherId")
    .exists()
    .withMessage("teacherId is required")
    .isInt({ gt: 0 })
    .withMessage("teacherId must be a positive integer"),

  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("page must be a positive integer"),

  query("limit")
    .optional()
    .isInt({ min: 1 })
    .withMessage("limit must be a positive integer"),
];
export default getTeacherSubjectsByTeacherValidator;
