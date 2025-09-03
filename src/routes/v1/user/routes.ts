import { Router } from "express";
const router = Router();

import {
  getAllUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from "@/controllers/v1/user"; // make sure these controllers only handle user management now
import validate from "@/validators/Validate";
import { updateUserValidator } from "@/validators/v1/auth";

// Get all users
router.get("/", getAllUsersController);

// Get single user by id
router.get("/:id", getUserByIdController);

// Update user
router.put("/:id", updateUserValidator, validate, updateUserController);

// Delete user
router.delete("/:id", deleteUserController);

export default router;
