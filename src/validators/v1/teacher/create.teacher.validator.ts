import { body } from "express-validator";

const createTeacherValidator = [
  body("fullName").notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("address").optional().isString().withMessage("Address must be a string"),
  body("bio").optional().isString().withMessage("Bio must be a string"),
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
];

export default createTeacherValidator;
