import { Router } from "express";
import validate from "@/validators/Validate";

import {
  createSubscription,
  getAll,
  updateSubscription,
  remove,
} from "@/controllers/v1/subscription";

import {
  createSubscriptionValidator,
  updateSubscriptionValidator,
} from "@/validators/v1/subscription";
import authMiddleware from "@/middlewares/auth.middleware";

const router: Router = Router();

// All routes tha t require authentication use authMiddleware
router.post(
  "/",
  authMiddleware,
  createSubscriptionValidator,
  validate,
  createSubscription
);

router.get("/", authMiddleware, getAll);

router.put(
  "/:id",
  authMiddleware,
  updateSubscriptionValidator,
  validate,
  updateSubscription
);

router.delete("/:id", authMiddleware, validate, remove);

export default router;
