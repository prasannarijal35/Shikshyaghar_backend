import { Router } from "express";
const router = Router();

import {} from "@/controllers/v1/user";
import validate from "@/validators/Validate";
import { loginValidator, registerUserValidator } from "@/validators/v1/auth";
import {
  loginUserController,
  registerUserController,
} from "@/controllers/v1/auth";

// Register new user
router.post(
  "/register",
  registerUserValidator,
  validate,
  registerUserController
);

// Login user
router.post("/login", loginValidator, validate, loginUserController);

export default router;
