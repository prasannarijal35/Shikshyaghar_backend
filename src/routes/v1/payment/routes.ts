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

router.post(
  "/payments",
  authMiddleware,
  checkRole(Role.STUDENT),
  validate,
  createSubscriptionPayment
);

router.get("payments/verify", verifyKhalti);

export default router;
