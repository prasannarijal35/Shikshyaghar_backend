import express from "express";
import {
  createGrade,
  getAllGrades,
  getById,
  updateGrade,
  removeGrade,
} from "@/controllers/v1/grade"; // all grade controllers
import validate from "@/validators/Validate";
import GradeValidator from "@/validators/v1/grade/Grade.validator"; // default import

const router = express.Router();

// Create a new grade
router.post("/", GradeValidator.createGradeValidator, validate, createGrade);

// Get all grades
router.get("/", validate, getAllGrades);

// Get a single grade by ID
router.get("/:id", GradeValidator.getGradeValidator, validate, getById);

// Update a grade by ID
router.put("/:id", GradeValidator.getGradeValidator, validate, updateGrade);

// Delete a grade by ID
router.delete("/:id", GradeValidator.deleteGradeValidator, validate, removeGrade);

export default router;
