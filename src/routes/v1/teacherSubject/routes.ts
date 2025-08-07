import express from "express";
import {
  create,
  getAll,
  update,
  remove,
} from "@/controllers/v1/teacherSubject";
import validate from "@/validators/Validate";

const router = express.Router();

router.post("/", validate, create);
router.get("/", validate, getAll);
router.delete("/:id", validate, remove);
router.get("/:id", validate, update);

export default router;
