import { body } from "express-validator";

const updateStudentValidator = [
  body("educationLevel")
    .optional()
    .isString()
    .withMessage("Education level must be a string"),
  body("bio").optional().isString().withMessage("Bio must be a string"),
  body("gradeId").optional().isInt().withMessage("Grade ID must be an integer"),

  // Optional frontend fields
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

export default updateStudentValidator;
