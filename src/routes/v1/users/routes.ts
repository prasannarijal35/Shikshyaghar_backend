import { Router } from "express";
const router: Router = Router();

import {
  getAllUsersController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from "@/controllers/v1/user";
import validate from "@/validators/v1/validate";
import { updateUserValidator } from "@/validators/v1/user";

router.get("/", getAllUsersController);
router.get("/:id", getUserByIdController);
router.put("/:id", updateUserValidator, validate, updateUserController);
router.delete("/:id", deleteUserController);

export default router;
