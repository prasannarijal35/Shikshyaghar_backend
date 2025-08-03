import { body } from "express-validator";

const updateTeacherValidator = [
  body("fullName").optional().notEmpty(),
  body("email").optional().isEmail(),
  body("password").optional().isLength({ min: 6 }),
  body("phone").optional().notEmpty(),
  body("gender").optional().isIn(["male", "female", "other"]),
  body("birthYear")
    .optional()
    .isInt({ min: 1900, max: new Date().getFullYear() }),
  body("teachingExperience").optional().isInt({ min: 0 }),
];
export default updateTeacherValidator;
