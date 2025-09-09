import express from "express";
import {
  assignController,
  getAllController,
  removeController,
  getByIdController,
  updateController, 
} from "@/controllers/v1/gradeSubject";
import validate from "@/validators/Validate";

const router = express.Router();


router.post("/", validate, assignController);

router.get("/", validate, getAllController);

router.get("/:id", validate, getByIdController);

router.put("/:id", validate, updateController); // ✅ new route for update

router.delete("/:id", validate, removeController);

export default router;
