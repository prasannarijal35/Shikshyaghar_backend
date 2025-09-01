import express from "express";
import {
  createSubscriptionPayment,
  verifyKhalti,
} from "@/controllers/v1/payments";
import validate from "@/validators/Validate";

import { Role } from "@/enums";
import authMiddleware from "@/middlewares/auth.middleware";
import checkRole from "@/middlewares/checkRole.middleware";

const router = express.Router();

// POST: create subscription payment
router.post("/", authMiddleware, validate, createSubscriptionPayment);

// GET: verify Khalti payment
router.get("/verify", verifyKhalti);

export default router;
