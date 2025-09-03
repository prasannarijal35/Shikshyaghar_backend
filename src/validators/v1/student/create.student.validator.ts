import { body } from "express-validator";

const createStudentValidator = [
  body("fullName").notEmpty().withMessage("Full name is required").trim(),
  body("email").isEmail().withMessage("Valid email is required").trim(),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("address").optional().isString().withMessage("Address must be a string"),
  body("educationLevel")
    .notEmpty()
    .withMessage("Education level is required")
    .isString()
    .withMessage("Education level must be a string")
    .trim(),
  body("bio").optional().isString().withMessage("Bio must be a string").trim(),
  body("gradeId")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Grade ID must be a positive integer"),
  // Frontend fields
  body("phone").optional().isString().withMessage("Phone must be a string"),
  body("gender").optional().isString().withMessage("Gender must be a string"),
  body("birthYear")
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() })
    .withMessage("Enter a valid birth year"),
  body("currentlyStudying")
    .optional()
    .isIn(["bachelor", "master", "phd", "other", ""])
    .withMessage("Invalid currentlyStudying value"),
];

export default createStudentValidator;
