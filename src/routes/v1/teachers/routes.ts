import { Router } from "express";
import {
  getTeacherByIdController,
  getTeacherBySlugController,
  getApprovedTeachersController,
  getTeacherProfileByIdController,
  updateTeacherProfileController,
} from "@/controllers/v1/teacher";
import { registerTeacherValidator,updateTeacherValidator } from "@/validators/v1/teacher";
import { uploadTeacherFiles } from "@/middlewares/multer.middleware";
import registerTeacherController from "@/controllers/v1/teacher/register.teacher.controller";
import authMiddleware from "@/middlewares/auth.middleware";

const router = Router();

// ================= PUBLIC ROUTES =================

// Teacher registration
router.post(
  "/register",
  registerTeacherValidator,
  uploadTeacherFiles.fields([
    { name: "profilePicture", maxCount: 1 },
    { name: "document", maxCount: 1 },
  ]),
  registerTeacherController
);


router.put(
  "/me",authMiddleware,updateTeacherValidator,
  uploadTeacherFiles.fields([
    { name: "profilePicture", maxCount: 1 },
    { name: "document", maxCount: 1 },
  ]),
  updateTeacherProfileController
);

// Teacher fetches own profile (no ID needed)
router.get("/me",authMiddleware, getTeacherProfileByIdController);

// Public: Get all approved teachers
router.get("/", getApprovedTeachersController);

// Public: Get teacher by slug
router.get("/slug/:slug", getTeacherBySlugController);

// Public: Get teacher by ID
router.get("/:id", getTeacherByIdController);




export default router;
