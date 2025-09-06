import { Router } from "express";
import validate from "@/validators/Validate";
import { loginValidator, registerUserValidator } from "@/validators/v1/auth";
import {
  loginUserController,
  registerUserController,
} from "@/controllers/v1/auth";

const router = Router();

// Register new user (student or teacher)
router.post(
  "/register",
  registerUserValidator,
  validate,
  registerUserController
);

// Login user
router.post("/login", loginValidator, validate, loginUserController);

export default router;
