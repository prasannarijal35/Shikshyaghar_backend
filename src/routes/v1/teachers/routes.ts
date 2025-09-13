import { Router } from "express";
import {
  getTeacherByIdController,
  getTeacherBySlugController,
  getApprovedTeachersController,
} from "@/controllers/v1/teacher";
import { registerTeacherValidator } from "@/validators/v1/teacher";
import { uploadTeacherFiles } from "@/middlewares/multer.middleware";
import registerTeacherController from "@/controllers/v1/teacher/register.teacher.controller";
import getMyProfileController from "@/controllers/v1/teacher/getMyProfileController";
import updateMyProfileController from "@/controllers/v1/teacher/updateMyProfileController";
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

// Get teacher by slug
router.get("/slug/:slug", getTeacherBySlugController);

// Get teacher by ID
router.get("/:id", getTeacherByIdController);

// Get all approved teachers
router.get("/", getApprovedTeachersController);

// ================= PROTECTED ROUTES =================

// Require authentication for the following routes
router.use(authMiddleware);

// Teacher sees own profile
router.get("/me", getMyProfileController);

// Teacher updates own profile
router.put(
  "/me",
  uploadTeacherFiles.fields([
    { name: "profilePicture", maxCount: 1 },
    { name: "document", maxCount: 1 },
  ]),
  updateMyProfileController
);

export default router;
