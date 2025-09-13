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
import authMiddleware from "@/middlewares/auth.middleware"; // your auth middleware

const router = Router();

// Public routes
router.post(
  "/register",
  registerTeacherValidator,
  uploadTeacherFiles.fields([
    { name: "profilePicture", maxCount: 1 },
    { name: "document", maxCount: 1 },
  ]),
  registerTeacherController
);

router.get("/slug/:slug", getTeacherBySlugController);
router.get("/:id", getTeacherByIdController);
router.get("/", getApprovedTeachersController);

// Protected routes (teacher dashboard)
router.use(authMiddleware); // all routes below require authentication

router.get("/me", getMyProfileController); // teacher sees own profile
router.put(
  "/me",
  uploadTeacherFiles.fields([
    { name: "profilePicture", maxCount: 1 },
    { name: "document", maxCount: 1 },
  ]),
  updateMyProfileController
); // teacher updates own profile

export default router;
