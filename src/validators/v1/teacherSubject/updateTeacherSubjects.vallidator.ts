import { body } from "express-validator";

const updateTeacherSubjectValidator = [
  body("teacherId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("teacherId must be a positive integer"),

  body("gradeSubjectId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("gradeSubjectId must be a positive integer"),

  body("startTime")
    .optional()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/)
    .withMessage("startTime must be in HH:mm or HH:mm:ss format"),

  body("duration")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("duration must be a positive number"),

  body("meetingLink") // updated field name to match model
    .optional()
    .isURL()
    .withMessage("meetingLink must be a valid URL"),

  body("description")
    .optional()
    .isString()
    .withMessage("description must be a string"),

  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("price must be a non-negative number"),
];

export default updateTeacherSubjectValidator;
