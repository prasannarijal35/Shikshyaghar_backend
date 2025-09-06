import { body } from "express-validator";
import { TeacherStatus } from "@/enums";

const updateTeacherValidator = [
  // User fields
  body("fullName")
    .optional()
    .isString()
    .withMessage("Full name must be a string"),

  body("password")
    .optional()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),

  body("address").optional().isString().withMessage("Address must be a string"),

  // Teacher fields
  body("bio").optional().isString().withMessage("Bio must be a string"),

  body("experience")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Experience must be a non-negative number"),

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

  body("status")
    .optional()
    .isIn(Object.values(TeacherStatus))
    .withMessage(
      `Status must be one of: ${Object.values(TeacherStatus).join(", ")}`
    ),
];
export default updateTeacherValidator;
