import express from "express";
import {
  createMultipleTeacherSubjects,
  getAllTeacherSubjects,
  updateTeacherSubjects,
  remove,
  getTeacherSubjectsDetailsByTeacherId,
} from "@/controllers/v1/teacherSubject";
import {
  createTeacherSubjectsValidator,
  validateUpdateTeacherSubjects,
} from "@/validators/v1/teacherSubject";
import validate from "@/validators/Validate";

const router = express.Router();

router.post(
  "/",
  createTeacherSubjectsValidator,
  validate,
  createMultipleTeacherSubjects
);
router.get("/", validate, getAllTeacherSubjects);
router.delete("/:id", validate, remove);
router.put(
  "/:id",
  validateUpdateTeacherSubjects,
  validate,
  updateTeacherSubjects
);
router.get(
  "/teacher/:teacherId/details",
  validate,
  getTeacherSubjectsDetailsByTeacherId
);
export default router;
