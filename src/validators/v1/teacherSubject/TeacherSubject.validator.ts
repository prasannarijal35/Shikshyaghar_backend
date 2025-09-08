// src/validators/teacherSubjectValidator.ts
import { body } from "express-validator";

const createTeacherSubjectsValidator = [
  // Validate teacherId
  body("teacherId")
    .exists({ checkNull: true })
    .withMessage("teacherId is required")
    .isInt({ gt: 0 })
    .withMessage("teacherId must be a positive integer"),

  // Validate assignments array
  body("assignments")
    .exists({ checkNull: true })
    .withMessage("assignments array is required")
    .isArray({ min: 1 })
    .withMessage("assignments must be a non-empty array"),

  // Validate each assignment
  body("assignments.*.gradeSubjectId")
    .exists({ checkNull: true })
    .withMessage("gradeSubjectId is required")
    .isInt({ gt: 0 })
    .withMessage("gradeSubjectId must be a positive integer"),

  body("assignments.*.startTime")
    .exists({ checkNull: true })
    .withMessage("startTime is required")
    .isISO8601()
    .withMessage("startTime must be a valid ISO8601 date"),

  body("assignments.*.duration")
    .exists({ checkNull: true })
    .withMessage("duration is required")
    .isInt({ gt: 0 })
    .withMessage("duration must be a positive integer (minutes)"),

  body("assignments.*.meetinglink")
    .exists({ checkNull: true })
    .withMessage("meetinglink is required")
    .isURL()
    .withMessage("meetinglink must be a valid URL"),

  body("assignments.*.price")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("price must be a positive number"),

  body("assignments.*.description")
    .optional()
    .isString()
    .withMessage("description must be a string"),
];
export default createTeacherSubjectsValidator;
