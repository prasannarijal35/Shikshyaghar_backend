import { body, param } from "express-validator";
import Grade from "@/models/Grade.model";

// CREATE Grade Validator
const createGradeValidator = [
  body("name")
    .exists({ checkFalsy: true })
    .withMessage("Grade name is required")
    .custom(async (name) => {
      // Only allow grades 8 to 12
      const allowedGrades = ["8", "9", "10", "11", "12"];
      if (!allowedGrades.includes(name)) {
        throw new Error("Only grades 8 to 12 are allowed");
      }

      // Check if grade already exists
      const existing = await Grade.findOne({ where: { name } });
      if (existing) {
        throw new Error("This grade already exists");
      }

      return true;
    }),
];

// GET Grade Validator (by id)
const getGradeValidator = [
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

// DELETE Grade Validator
const deleteGradeValidator = [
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

// Export all as default object
export default {
  createGradeValidator,
  getGradeValidator,
  deleteGradeValidator,
};
