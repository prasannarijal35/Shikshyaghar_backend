import { body } from "express-validator";
import Role from "@/enums/role";

export const registerUserValidator = [
  body("email").isEmail().withMessage("Valid email is required"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  body("fullName").notEmpty().withMessage("Full name is required"),

  body("role")
    .isIn([Role.STUDENT, Role.TEACHER])
    .withMessage("Role must be student or teacher"),

  body("address").optional().isString().withMessage("Address must be a string"),
];
