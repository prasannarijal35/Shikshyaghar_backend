import { Router } from "express";
import {
  getTeacherByIdController,
  updateTeacherController,
  getTeacherBySlugController,
  getApprovedTeachersController,
} from "@/controllers/v1/teacher";
import {
  registerTeacherValidator,
  updateTeacherValidator,
} from "@/validators/v1/teacher";
import { uploadTeacherFiles } from "@/middlewares/multer.middleware";
import registerTeacherController from "@/controllers/v1/teacher/register.teacher.controller";

const router = Router();

// Register teacher
router.post(
  "/register",
  registerTeacherValidator,
  uploadTeacherFiles.fields([
    { name: "profilePicture", maxCount: 1 },
    { name: "document", maxCount: 1 },
  ]),
  registerTeacherController
);

// Routes
router.get("/slug/:slug", getTeacherBySlugController); // ✅ Move above /:id
router.get("/:id", getTeacherByIdController);
router.get("/", getApprovedTeachersController);
router.put("/:id", updateTeacherValidator, updateTeacherController);

export default router;
