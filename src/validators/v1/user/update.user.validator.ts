import { body } from "express-validator";

export const updateUserValidator = [
  body("role").optional().isIn(["student", "teacher"]),
  body("fullName").optional().notEmpty(),
  body("email").optional().isEmail(),
  body("password").optional().isLength({ min: 6 }),
  body("phone").optional().notEmpty(),
  body("gender").optional().isIn(["male", "female", "other"]),
  body("birthYear")
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() }),
  body("currentlyStudying").optional().isString(),
  body("teachingExperience").optional().isInt({ min: 0 }),
];
