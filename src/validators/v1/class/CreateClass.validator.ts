import { body, param, ValidationChain } from "express-validator";
export const createLiveClassValidation: ValidationChain[] = [
  body("meetingLink")
    .notEmpty()
    .withMessage("Zoom link is required")
    .isURL()
    .withMessage("Zoom link must be a valid URL"),

  body("startTime")
    .notEmpty()
    .withMessage("Start time is required")
    .isISO8601()
    .withMessage("Start time must be a valid ISO date")
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error("Start time must be in the future");
      }
      return true;
    }),

  body("duration")
    .notEmpty()
    .withMessage("Duration is required")
    .isInt({ min: 1 })
    .withMessage("Duration must be a positive number (minutes)"),

  body("teacherSubjectId")
    .notEmpty()
    .withMessage("Teacher subject ID is required")
    .isInt({ min: 1 })
    .withMessage("Teacher subject ID must be a positive integer"),
];

export const updateLiveClassValidator = [
  param("id").isInt({ gt: 0 }).withMessage("Invalid live class ID"),

  body("teacherSubjectId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("teacherSubjectId must be a positive integer"),

  body("startTime")
    .optional()
    .isISO8601()
    .toDate()
    .withMessage("startTime must be a valid ISO date string"),

  body("duration")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("duration must be a positive integer"),

  body("meetingLink")
    .optional()
    .isURL()
    .withMessage("zoomLink must be a valid URL"),
];
