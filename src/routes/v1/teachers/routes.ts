import { Router } from "express";
import {
  deleteTeacherController,
  getAllTeachersController,
  getLoggedInTeacherController,
  getTeacherByIdController,
  updateTeacherController,
  updateTeacherProfileController,
  createTeacherController,
  getTeacherBySlugController, // import new controller
} from "@/controllers/v1/teacher";
import {
  createTeacherValidator,
  updateTeacherValidator,
} from "@/validators/v1/teacher";
import { uploadImageFileMiddleware } from "@/middlewares/multer.middleware";
import authMiddleware from "@/middlewares/auth.middleware";
import teacherMiddleware from "@/middlewares/teacher.middleware";

const router = Router();

// Admin CRUD routes
router.post("/", createTeacherValidator, createTeacherController);
router.get("/", getAllTeachersController);
router.get("/:id", getTeacherByIdController);
router.put("/:id", updateTeacherValidator, updateTeacherController);
router.delete("/:id", deleteTeacherController);

// New route: fetch by slug
router.get("/slug/:slug", getTeacherBySlugController);

// Teacher profile routes (for logged-in teacher)
router.get(
  "/profile",
  authMiddleware,
  teacherMiddleware,
  getLoggedInTeacherController
);

router.put(
  "/profile",
  authMiddleware,
  teacherMiddleware,
  uploadImageFileMiddleware().single("document"),
  updateTeacherValidator,
  updateTeacherProfileController
);

export default router;
