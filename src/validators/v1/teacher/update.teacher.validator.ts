import { body } from "express-validator";

const updateTeacherValidator = [
  body("bio").optional().isString().withMessage("Bio must be a string"),
  body("experience")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Experience must be a non-negative integer"),
  body("rate")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Rate must be a non-negative integer"),
  body("availability")
    .optional()
    .isString()
    .withMessage("Availability must be a string"),
];

export default updateTeacherValidator;
