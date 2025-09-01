import { body } from "express-validator";

const createSubscriptionValidator = [
  body("teacherSubjectId")
    .exists()
    .withMessage("teacherSubjectId is required")
    .isInt({ gt: 0 })
    .withMessage("teacherSubjectId must be a positive integer"),

  body("duration")
    .exists()
    .withMessage("duration is required")
    .isInt({ min: 1, max: 12 })
    .withMessage("duration must be between 1 and 12 months"),
];

export default createSubscriptionValidator;
