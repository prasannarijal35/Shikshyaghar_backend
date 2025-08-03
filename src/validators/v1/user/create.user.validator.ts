import { body } from "express-validator";

export const createUserValidator = [
  body("role")
    .isIn(["student", "teacher"])
    .withMessage("Role must be student or teacher"),
  body("fullName").notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("phone").notEmpty().withMessage("Phone is required"),
  body("gender")
    .isIn(["male", "female", "other"])
    .withMessage("Gender must be valid"),
  body("birthYear")
    .isInt({ min: 1900, max: new Date().getFullYear() })
    .withMessage("Valid birth year is required"),
  body("currentlyStudying").optional().isString(),
  body("teachingExperience").optional().isInt({ min: 0 }),
];
