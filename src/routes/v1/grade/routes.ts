import express from "express";
import {
  createGrade,
  getAllGrades,
  getById,
  updateGrade,
  removeGrade,
  getBySlug,
  getSubjectsByGradeSlug,
} from "@/controllers/v1/grade";
import validate from "@/validators/Validate";
import GradeValidator from "@/validators/v1/grade/Grade.validator";

const router = express.Router();

router.post("/", GradeValidator.createGradeValidator, validate, createGrade);

router.get("/", validate, getAllGrades);

router.get("/slug/:slug", validate, getBySlug);

router.get("/:id", GradeValidator.getGradeValidator, validate, getById);

router.put("/:id", GradeValidator.getGradeValidator, validate, updateGrade);

router.delete("/:id", GradeValidator.deleteGradeValidator, validate, removeGrade);

router.get("/slug/:slug/subjects", getSubjectsByGradeSlug);

export default router;
