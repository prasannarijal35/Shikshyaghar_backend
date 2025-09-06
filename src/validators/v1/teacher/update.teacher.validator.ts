import { body } from "express-validator";

const setupTeacherValidator = [
  body("bio")
    .notEmpty()
    .withMessage("Bio is required")
    .isString()
    .withMessage("Bio must be a string"),

  body("experience")
    .notEmpty()
    .withMessage("Experience is required")
    .isInt({ min: 0 })
    .withMessage("Experience must be a non-negative number"),

  body("availability")
    .notEmpty()
    .withMessage("Availability is required")
    .isString()
    .withMessage("Availability must be a string"),

  body("qualification")
    .notEmpty()
    .withMessage("Qualification is required")
    .isString()
    .withMessage("Qualification must be a string"),

  body("documentUrl")
    .optional()
    .isString()
    .withMessage("Document URL must be a string"),
];
export default setupTeacherValidator;
