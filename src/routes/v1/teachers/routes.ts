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
  registerTeacherValidator,
  updateTeacherValidator,
} from "@/validators/v1/teacher";
import { uploadTeacherFiles } from "@/middlewares/multer.middleware";
import authMiddleware from "@/middlewares/auth.middleware";

import registerTeacherController from "@/controllers/v1/teacher/create.teacher.controller";

const router = Router();

// Admin CRUD routes
router.post(
  "/register",
  registerTeacherValidator,
  uploadTeacherFiles.fields([
    { name: "profilePicture", maxCount: 1 },
    { name: "document", maxCount: 1 },
  ]),
  registerTeacherController
);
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

  getLoggedInTeacherController
);

// router.put(
//   "/profile",
//   authMiddleware,
//   teacherMiddleware,
//   uploadImageFileMiddleware().single("document"),
//   updateTeacherValidator,
//   updateTeacherProfileController
// );

export default router;
