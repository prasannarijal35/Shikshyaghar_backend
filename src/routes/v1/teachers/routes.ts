import {
  createTeacherController,
  deleteTeacherController,
  getAllTeachersController,
  getTeacherByIdController,
  updateTeacherController,
} from "@/controllers/v1/teacher";
import uploadImageAndPdfMiddleware from "@/middlewares/multer.middleware";
import {
  createTeacherValidator,
  updateTeacherValidator,
} from "@/validators/v1/teacher";
import { Router } from "express";
import { validate } from "uuid";
const router: Router = Router();

router.post("/", createTeacherValidator, createTeacherController);
router.put(
  "/teacher/:id",
  uploadImageAndPdfMiddleware().fields([
    { name: "image", maxCount: 1 },
    { name: "documentFile", maxCount: 1 },
  ]),
  updateTeacherController
);
router.get("/", getAllTeachersController);
router.get("/:id", getTeacherByIdController);
router.put("/:id", updateTeacherValidator, validate, updateTeacherController);
router.delete("/:id", deleteTeacherController);

export default router;
