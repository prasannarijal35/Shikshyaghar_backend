import {
  getAllStudentsController,
  getStudentByIdController,
  updateStudentController,
} from "@/controllers/v1/student";
import { updateStudentValidator } from "@/validators/v1/student";
import validate from "@/validators/Validate";
import { Router } from "express";
const router: Router = Router();

router.get("/", getAllStudentsController);
router.get("/:id", getStudentByIdController);
router.put("/:id", updateStudentValidator, validate, updateStudentController);

export default router;
