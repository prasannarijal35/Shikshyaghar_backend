import { Router } from "express";
import validate from "@/validators/Validate";

import {
  createSubscription,
  getAll,
  updateSubscription,
  remove,
  getByIdStudent,
  getByTeacherId,
  updateSubscriptionByAdmin,
} from "@/controllers/v1/subscription";

import {
  createSubscriptionValidator,
  updateSubscriptionValidator,
} from "@/validators/v1/subscription";

import authMiddleware from "@/middlewares/auth.middleware";
import updateSubscriptionByTeacher from "@/controllers/v1/subscription/updateByTeacher.controller";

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
router.get("/", getAll);

// Get subscriptions for a particular student
router.get("/student", authMiddleware, getByIdStudent);

router.get("/teacher", authMiddleware, getByTeacherId);
// Update subscription
router.put(
  "/student/:id",
  authMiddleware,
  updateSubscriptionValidator,
  validate,
  updateSubscription
);
// Teacher updating their own student's subscription
router.put(
  "/teacher/:id",
  authMiddleware,
  validate,
  updateSubscriptionByTeacher
);
router.put("/admin/:id", authMiddleware, validate, updateSubscriptionByAdmin);

// Delete subscription
router.delete("/:id", authMiddleware, validate, remove);

export default router;
