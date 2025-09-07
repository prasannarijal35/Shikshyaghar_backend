import { body } from "express-validator";

const registerStudentValidator = [
  body("email").isEmail().withMessage("Valid email is required").trim(),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("fullName").notEmpty().withMessage("Full name is required").trim(),
];
export default registerStudentValidator;
