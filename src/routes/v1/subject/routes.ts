import express from "express";
import validate from "@/validators/Validate";
import {
  createSubjectValidator,
  deleteSubjectValidator,
  getSubjectByIdValidator,
  getAllSubjectsValidator,
} from "@/validators/v1/subject/Subject.validator";
import { create, getAll, getById, remove } from "@/controllers/v1/subject";

const router = express.Router();

router.post("/", createSubjectValidator, validate, create);
router.get("/", getAllSubjectsValidator, validate, getAll);
router.delete("/:id", deleteSubjectValidator, validate, remove);
router.get("/:id", getSubjectByIdValidator, validate, getById);

export default router;
