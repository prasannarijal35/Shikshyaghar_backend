import { Router } from "express";
import {
  getAllStudentsController,
  getStudentByIdController,
  getMyStudentProfileController,
} from "@/controllers/v1/student";
import { updateStudentValidator } from "@/validators/v1/student";
import validate from "@/validators/Validate";
import authMiddleware from "@/middlewares/auth.middleware";
import { uploadStudentProfile } from "@/middlewares/multer.middleware";
import updateMyStudentProfileController from "@/controllers/v1/student/update.student.controller";

const router = Router();

router.get("/me", authMiddleware, getMyStudentProfileController);
router.put(
  "/me",
  authMiddleware,
  uploadStudentProfile.single("profilePicture"),
  updateStudentValidator,
  validate,
  updateMyStudentProfileController
);

// Admin/general routes (no auth needed)
router.get("/", getAllStudentsController);
router.get("/:id", getStudentByIdController);

export default router;
