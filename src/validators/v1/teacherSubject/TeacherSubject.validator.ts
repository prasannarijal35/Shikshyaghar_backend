import { body } from "express-validator";

const createTeacherSubjectValidator = [
  body("teacherId")
    .exists({ checkFalsy: true })
    .withMessage("teacherId is required")
    .isInt({ gt: 0 })
    .withMessage("teacherId must be a positive integer"),

  body("gradeSubjectId")
    .exists({ checkFalsy: true })
    .withMessage("gradeSubjectId is required")
    .isInt({ gt: 0 })
    .withMessage("gradeSubjectId must be a positive integer"),

  body("startTime")
    .exists({ checkFalsy: true })
    .withMessage("startTime is required")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/)
    .withMessage("startTime must be in HH:mm or HH:mm:ss format"),

  body("duration")
    .exists({ checkFalsy: true })
    .withMessage("duration is required")
    .isInt({ gt: 0 })
    .withMessage("duration must be a positive number"),

  // Updated to camelCase to match JSON input
  body("meetingLink")
    .exists({ checkFalsy: true })
    .withMessage("meetingLink is required")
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

export default createTeacherSubjectValidator;
