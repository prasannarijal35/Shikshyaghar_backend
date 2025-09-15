import express from "express";
import {
  createMultipleTeacherSubjects,
  getAllTeacherSubjects,
  updateTeacherSubjects,
  remove,
  getTeacherSubjectsDetailsByTeacherId,
  getById,
} from "@/controllers/v1/teacherSubject";

import validate from "@/validators/Validate";
import {
  createTeacherSubjectsValidator,
  updateTeacherSubjectsValidator,
  getAllTeacherSubjectsValidator,
  getTeacherSubjectsByTeacherValidator,
} from "@/validators/v1/teacherSubject";

const router = express.Router();

router.post(
  "/",
  createTeacherSubjectsValidator,
  validate,
  createMultipleTeacherSubjects
);
router.get(
  "/",
  getAllTeacherSubjectsValidator,
  validate,
  getAllTeacherSubjects
);
router.delete("/:id", validate, remove);
router.put(
  "/:id",
  updateTeacherSubjectsValidator,
  validate,
  updateTeacherSubjects
);
router.get(
  "/teacher/:teacherId/details",
  getTeacherSubjectsByTeacherValidator,
  validate,
  getTeacherSubjectsDetailsByTeacherId
);
router.get("/:id", getById);
export default router;
