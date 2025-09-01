import { body, param } from "express-validator";
import Grade from "@/models/Grade.model";
import { Op } from "sequelize";

const ALLOWED_GRADE_NAMES = ["8", "9", "10", "11", "12"];

// CREATE Grade Validator
export const createGradeValidator = [
  body("name")
    .exists({ checkFalsy: true })
    .withMessage("Grade name is required")
    .isIn(ALLOWED_GRADE_NAMES)
    .withMessage(`Grade name must be one of ${ALLOWED_GRADE_NAMES.join(", ")}`)
    .custom(async (name) => {
      const existing = await Grade.findOne({ where: { name } });
      if (existing) {
        throw new Error("This grade already exists");
      }
      return true;
    }),
];

// GET Grade Validator (by id)
export const getGradeValidator = [
  param("id")
    .isInt({ gt: 0 })
    .custom(async (id) => {
      const grade = await Grade.findByPk(id);
      if (!grade) {
        throw new Error("Grade not found");
      }
      return true;
    }),
];
export const deleteGradeValidator = [
  param("id")
    .isInt({ gt: 0 })
    .withMessage("Grade ID must be a positive integer")
    .custom(async (id) => {
      const grade = await Grade.findByPk(id);
      if (!grade) {
        throw new Error("Grade not found");
      }
      return true;
    }),
];
