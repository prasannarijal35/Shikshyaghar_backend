import { body, param } from "express-validator";

// ---------------- Common Validators ---------------- //
const teacherIdValidator = body("teacherId")
  .exists({ checkFalsy: true })
  .withMessage("teacherId is required")
  .isInt({ gt: 0 })
  .withMessage("teacherId must be a positive integer");

const gradeSubjectIdValidator = body("gradeSubjectId")
  .exists({ checkFalsy: true })
  .withMessage("gradeSubjectId is required")
  .isInt({ gt: 0 })
  .withMessage("gradeSubjectId must be a positive integer");

const priceValidator = body("price")
  .optional()
  .isFloat({ min: 0 })
  .withMessage("price must be a positive number");

const startTimeValidator = body("startTime")
  .exists({ checkFalsy: true })
  .withMessage("startTime is required")
  .isISO8601()
  .withMessage("startTime must be a valid ISO date");

const durationValidator = body("duration")
  .exists({ checkFalsy: true })
  .withMessage("duration is required")
  .isInt({ gt: 0 })
  .withMessage("duration must be a positive integer (minutes)");

const meetinglinkValidator = body("meetinglink")
  .exists({ checkFalsy: true })
  .withMessage("meetinglink is required")
  .isString()
  .withMessage("meetinglink must be a string");

// ID param validator (for get, update, delete)
const idParamValidator = param("id")
  .exists({ checkFalsy: true })
  .withMessage("id parameter is required")
  .isInt({ gt: 0 })
  .withMessage("id must be a positive integer");

// ---------------- Create Validator ---------------- //
export const createTeacherSubjectValidator = [
  teacherIdValidator,
  gradeSubjectIdValidator,
  priceValidator,
  startTimeValidator,
  durationValidator,
  meetinglinkValidator,
];

// ---------------- Update Validator ---------------- //
// All fields optional except id param
export const updateTeacherSubjectValidator = [
  idParamValidator,
  body("teacherId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("teacherId must be a positive integer"),
  body("gradeSubjectId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("gradeSubjectId must be a positive integer"),
  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("price must be a positive number"),
  body("startTime")
    .optional()
    .isISO8601()
    .withMessage("startTime must be a valid ISO date"),
  body("duration")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("duration must be a positive integer (minutes)"),
  body("meetinglink")
    .optional()
    .isString()
    .withMessage("meetinglink must be a string"),
];

// ---------------- Get/Delete Validators ---------------- //
export const getTeacherSubjectValidator = [idParamValidator];
export const deleteTeacherSubjectValidator = [idParamValidator];

// ---------------- Export ---------------- //
export default {
  createTeacherSubjectValidator,
  updateTeacherSubjectValidator,
  getTeacherSubjectValidator,
  deleteTeacherSubjectValidator,
};
