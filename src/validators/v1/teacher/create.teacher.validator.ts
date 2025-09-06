import { body } from "express-validator";

// For first-time setup or updating teacher profile
const teacherProfileValidator = [
  body("bio").optional().isString().withMessage("Bio must be a string"),
  body("experience")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Experience must be a positive number"),
  body("availability")
    .optional()
    .isString()
    .withMessage("Availability must be a string"),
  body("qualification")
    .optional()
    .isString()
    .withMessage("Qualification must be a string"),
  body("documentUrl")
    .optional()
    .isString()
    .withMessage("Document URL must be a string"),
];
export default teacherProfileValidator;
