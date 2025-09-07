import { Router } from "express";
import validate from "@/validators/Validate";
import { loginValidator, registerStudentValidator } from "@/validators/v1/auth";
import {
  loginUserController,
  registerStudentController,
} from "@/controllers/v1/auth";

const router = Router();

// Register new student
router.post(
  "/register",
  registerStudentValidator,
  validate,
  registerStudentController
);

// Login user (student or teacher)
router.post("/login", loginValidator, validate, loginUserController);

export default router;
