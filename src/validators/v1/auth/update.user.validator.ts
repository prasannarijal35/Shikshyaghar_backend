import { body } from "express-validator";
import Role from "@/enums/role";

export const updateUserValidator = [
  body("role")
    .optional()
    .isIn([Role.STUDENT, Role.TEACHER])
    .withMessage("Role must be either 'student' or 'teacher'"),

  body("fullName")
    .optional()
    .notEmpty()
    .withMessage("Full name cannot be empty"),

  body("email")
    .optional()
    .isEmail()
    .withMessage("Please provide a valid email address"),

  body("password")
    .optional()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),

  body("address").optional().isString().withMessage("Address must be a string"),

  // Optional frontend-only fields
  body("phone").optional().isString().withMessage("Phone must be a string"),
  body("gender").optional().isString().withMessage("Gender must be a string"),
  body("birthYear")
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() })
    .withMessage("Enter a valid birth year"),
  body("teachingExperience")
    .optional()
    .isString()
    .withMessage("Teaching experience must be a string"),
  body("currentlyStudying")
    .optional()
    .isIn(["bachelor", "master", "phd", "other", ""])
    .withMessage("Invalid currentlyStudying value"),
];
