import { body } from "express-validator";
import Role from "@/enums/role";

const registerTeacherValidator = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("Full name is required")
    .isLength({ min: 3 })
    .withMessage("Full name must be at least 3 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  body("role")
    .notEmpty()
    .withMessage("Role is required")
    .custom((value) => value === Role.TEACHER)
    .withMessage("Role must be 'teacher'"),

  body("phone").optional().isNumeric().withMessage("Phone must be a number"),

  body("gender")
    .optional()
    .isIn(["male", "female", "other"])
    .withMessage("Gender must be 'male', 'female', or 'other'"),

  body("birthYear")
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() })
    .withMessage("Birth year must be a valid year"),

  body("address").optional().isString().withMessage("Address must be a string"),

  body("bio").optional().isString().withMessage("Bio must be a string"),
  body("experience")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Experience must be a non-negative integer"),
  body("availability")
    .optional()
    .isString()
    .withMessage("Availability must be a string"),
  body("qualification")
    .optional()
    .isString()
    .withMessage("Qualification must be a string"),
];
export default registerTeacherValidator;
