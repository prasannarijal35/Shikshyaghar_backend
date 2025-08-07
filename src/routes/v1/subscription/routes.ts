import { Router } from "express";
import { createSubscription } from "@/controllers/v1/subscription";
import { getAll } from "@/controllers/v1/subscription";
import { update } from "@/controllers/v1/subscription";
import { remove } from "@/controllers/v1/subscription";

import {
  createSubscriptionValidator,
  updateSubscriptionValidator,
} from "@/validators/v1/subscription";
import validate from "@/validators/v1/validate";

const router: Router = Router();

router.post("/", createSubscriptionValidator, validate, createSubscription);
router.get("/", getAll);
router.put("/:id", updateSubscriptionValidator, validate, update);
router.delete("/:id", validate, remove);

export default router;
