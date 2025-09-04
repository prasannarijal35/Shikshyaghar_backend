import { body } from "express-validator";
import Role from "@/enums/role";

export const registerUserValidator = [
  body("email").isEmail().withMessage("Valid email is required").trim(),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("fullName").notEmpty().withMessage("Full name is required").trim(),
  body("role")
    .isIn([Role.STUDENT, Role.TEACHER])
    .withMessage("Role must be student or teacher"),
  body("address").optional().isString().withMessage("Address must be a string"),

  // Numbers (allow undefined / empty)
  body("phone")
    .optional({ nullable: true })
    .isInt({ min: 0 })
    .withMessage("Phone must be a positive number"),
  body("birthYear")
    .optional({ nullable: true })
    .isInt({ min: 1900, max: new Date().getFullYear() })
    .withMessage("Enter a valid birth year"),
  body("teachingExperience")
    .optional({ nullable: true })
    .isInt({ min: 0 })
    .withMessage("Teaching experience must be a positive number"),

  // Strings / enums
  body("gender").optional().isString().withMessage("Gender must be a string"),
  body("currentlyStudying")
    .optional()
    .isIn(["bachelor", "master", "phd", "other", ""])
    .withMessage("Invalid currentlyStudying value"),
];
