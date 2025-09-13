import {
  createReviewController,
  updateReviewController,
  getReviewByTeacherIdController,
  getAllReviewsController,
  getReviewByIdController,
  deleteReviewController,
} from "@/controllers/v1/review";
import {
  createReviewValidator,
  getReviewByIdValidator,
  getReviewsByTeacherValidator,
  deleteReviewValidator,
  updateReviewValidator,
} from "@/validators/v1/review";
import validate from "@/validators/Validate";
import authMiddleware from "@/middlewares/auth.middleware"; // <-- import auth
import { Router } from "express";

const router: Router = Router();

router.post("/", authMiddleware, validate, createReviewController);
router.put("/:id", authMiddleware, validate, updateReviewController); 
router.delete("/:id", authMiddleware, validate, deleteReviewController); 

router.get("/", validate, getAllReviewsController);
router.get("/:id", validate, getReviewByIdController);
router.get("/teacher/:teacherId", validate, getReviewByTeacherIdController);

export default router;
