import express from "express";
import {
  assignController,
  getAllController,
  removeController,
  getByIdController,
} from "@/controllers/v1/gradeSubject";
import validate from "@/validators/Validate";

const router = express.Router();

router.post("/", validate, assignController);
router.get("/", validate, getAllController);
router.delete("/:id", validate, removeController);
router.get("/:id", validate, getByIdController);

export default router;
