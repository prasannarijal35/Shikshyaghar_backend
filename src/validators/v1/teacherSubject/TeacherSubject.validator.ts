import { body, param } from "express-validator";

// Create TeacherSubject Validator
export const createTeacherSubjectValidator = () => [
  body("teacherId")
    .exists({ checkNull: true, checkFalsy: true })
    .withMessage("teacherId is required")
    .isInt({ gt: 0 })
    .withMessage("teacherId must be a positive integer")
    .toInt()
    .bail(),

  body("subjectId")
    .exists({ checkNull: true, checkFalsy: true })
    .withMessage("subjectId is required")
    .isInt({ gt: 0 })
    .withMessage("subjectId must be a positive integer")
    .toInt()
    .bail(),

  body("gradeId")
    .exists({ checkNull: true, checkFalsy: true })
    .withMessage("gradeId is required")
    .isInt({ gt: 0 })
    .withMessage("gradeId must be a positive integer")
    .toInt()
    .bail(),
];

// Update TeacherSubject Validator
export const updateTeacherSubjectValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Assignment ID is required")
    .isInt({ gt: 0 })
    .withMessage("Assignment ID must be a positive integer")
    .toInt()
    .bail(),

  body("teacherId")
    .exists({ checkNull: true, checkFalsy: true })
    .withMessage("teacherId is required")
    .isInt({ gt: 0 })
    .withMessage("teacherId must be a positive integer")
    .toInt()
    .bail(),

  body("subjectId")
    .exists({ checkNull: true, checkFalsy: true })
    .withMessage("subjectId is required")
    .isInt({ gt: 0 })
    .withMessage("subjectId must be a positive integer")
    .toInt()
    .bail(),

  body("gradeId")
    .exists({ checkNull: true, checkFalsy: true })
    .withMessage("gradeId is required")
    .isInt({ gt: 0 })
    .withMessage("gradeId must be a positive integer")
    .toInt()
    .bail(),
];

// Delete TeacherSubject Validator
export const deleteTeacherSubjectValidator = () => [
  param("id")
    .exists({ checkFalsy: true })
    .withMessage("Assignment ID is required")
    .isInt({ gt: 0 })
    .withMessage("Assignment ID must be a positive integer")
    .toInt()
    .bail(),
];

export default {
  createTeacherSubjectValidator,
  updateTeacherSubjectValidator,
  deleteTeacherSubjectValidator,
};
