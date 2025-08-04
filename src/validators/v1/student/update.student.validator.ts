import { body } from "express-validator";

const updateStudentValidator = [
  body("educationLevel")
    .optional()
    .isString()
    .withMessage("Education level must be a string"),

  body("bio").optional().isString().withMessage("Bio must be a string"),

  body("gradeId").optional().isInt().withMessage("Grade ID must be an integer"),
];

export default updateStudentValidator;
