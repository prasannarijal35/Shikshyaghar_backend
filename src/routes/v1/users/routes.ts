import { Router } from "express";
const router: Router = Router();

import {
  getAllUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
  loginUserController,
  registerUserController,
} from "@/controllers/v1/user";
import validate from "@/validators/Validate";
import {
  registerUserValidator,
  updateUserValidator,
  loginValidator,
} from "@/validators/v1/user";

router.post("/", registerUserValidator, validate, registerUserController);
router.post("/login", loginValidator, validate, loginUserController);
router.get("/", getAllUsersController);
router.get("/:id", getUserByIdController);
router.put("/:id", updateUserValidator, validate, updateUserController);
router.delete("/:id", deleteUserController);

export default router;
