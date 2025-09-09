import express from "express";
import validate from "@/validators/Validate";
import {
  createSubjectValidator,
  deleteSubjectValidator,
  getSubjectByIdValidator,
  getAllSubjectsValidator,
} from "@/validators/v1/subject/Subject.validator";
import { create, getAll, getById, remove, update } from "@/controllers/v1/subject";

const router = express.Router();

router.post("/", createSubjectValidator, validate, create);
router.get("/", getAllSubjectsValidator, validate, getAll);
router.get("/:id", getSubjectByIdValidator, validate, getById);
router.put("/:id",  validate, update); // <-- Added update route
router.delete("/:id", deleteSubjectValidator, validate, remove);

export default router;
