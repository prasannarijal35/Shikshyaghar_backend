import {
  createStudentController,
  deleteStudentController,
  getAllStudentsController,
  getStudentByIdController,
  updateStudentController,
} from "@/controllers/v1/student";
import {
  createStudentValidator,
  updateStudentValidator,
} from "@/validators/v1/student";
import validate from "@/validators/v1/validate";
import { Router } from "express";
const router: Router = Router();

router.post("/", createStudentValidator, validate, createStudentController);
router.get("/", getAllStudentsController);
router.get("/:id", getStudentByIdController);
router.put("/:id", updateStudentValidator, validate, updateStudentController);
router.delete("/:id", deleteStudentController);

export default router;
