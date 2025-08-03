import { body } from "express-validator";

const createTeacherValidator = [
  body("fullName").notEmpty().withMessage("Full name is required"),

  body("email").isEmail().withMessage("Valid email is required"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  body("phone").notEmpty().withMessage("Phone is required"),

  body("gender")
    .isIn(["male", "female", "other"])
    .withMessage("Gender must be one of 'male', 'female', or 'other'"),

  body("birthYear")
    .isInt({ min: 1900, max: new Date().getFullYear() })
    .withMessage("Valid birth year is required"),

  body("teachingExperience")
    .isInt({ min: 0 })
    .withMessage("Teaching experience must be a non-negative integer"),
];

export default createTeacherValidator;
