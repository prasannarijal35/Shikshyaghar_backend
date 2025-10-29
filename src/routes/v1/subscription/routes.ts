import { Router } from "express";
import validate from "@/validators/Validate";

import {
  createSubscription,
  getAll,
  updateSubscription,
  remove,
  getByIdStudent,
  getByTeacherId,
} from "@/controllers/v1/subscription";

import {
  createSubscriptionValidator,
  updateSubscriptionValidator,
} from "@/validators/v1/subscription";

import authMiddleware from "@/middlewares/auth.middleware";

const router: Router = Router();

// Create subscription
router.post(
  "/",
  authMiddleware,
  createSubscriptionValidator,
  validate,
  createSubscription
);

// Get all subscriptions (admin/teacher view)
router.get("/", authMiddleware, getAll);

// Get subscriptions for a particular student
router.get("/student", authMiddleware, getByIdStudent);

router.get("/teacher", authMiddleware, getByTeacherId);
// Update subscription
router.put(
  "/:id",
  authMiddleware,
  updateSubscriptionValidator,
  validate,
  updateSubscription
);

// Delete subscription
router.delete("/:id", authMiddleware, validate, remove);

export default router;
