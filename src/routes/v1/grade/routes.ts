import express from "express";
import { createGrade, getAllGrades, removeGrade } from "@/controllers/v1/grade";
import validate from "@/validators/Validate";
import {
  createGradeValidator,
  deleteGradeValidator,
} from "@/validators/v1/grade/Grade.validator";
const router = express.Router();

router.post("/", createGradeValidator, validate, createGrade);
router.get("/", validate, getAllGrades);
router.delete("/:id", deleteGradeValidator, validate, removeGrade);

export default router;
