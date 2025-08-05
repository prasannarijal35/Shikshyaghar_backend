import { body, param } from "express-validator";

export const assignValidator = () => [
  body("gradeId")
    .exists({ checkFalsy: true })
    .withMessage("Grade ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Grade ID must be a positive integer"),

  body("subjectId")
    .exists({ checkFalsy: true })
    .withMessage("Subject ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Subject ID must be a positive integer"),

  body("price")
    .exists({ checkFalsy: true })
    .withMessage("Price is required.")
    .isFloat({ gt: 0 })
    .withMessage("Price must be a positive number"),
];

export const getSubjectsValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Grade ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Grade ID must be a positive integer"),
];

export const removeValidator = () => [
  body("gradeId")
    .exists({ checkFalsy: true })
    .withMessage("Grade ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Grade ID must be a positive integer"),

  body("subjectId")
    .exists({ checkFalsy: true })
    .withMessage("Subject ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Subject ID must be a positive integer"),
];

export default {
  assignValidator,
  getSubjectsValidator,
  removeValidator,
};
