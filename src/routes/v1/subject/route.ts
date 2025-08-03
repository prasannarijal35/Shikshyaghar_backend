import express from "express";
import { create, getAll, remove, getById } from "@/controllers/v1/subject";
import validate from "@/validators/Validate";

const router = express.Router();

router.post("/", validate, create);
router.get("/", validate, getAll);
router.delete("/:id", validate, remove);
router.get("/:id", validate, getById);

export default router;
