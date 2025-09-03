// src/routes/v1/liveClassRoutes.ts
import { Router } from "express";

import authMiddleware from "@/middlewares/auth.middleware";
import checkRole from "@/middlewares/checkRole.middleware";
import { Role } from "@/enums";
import { createLiveClass } from "@/controllers/v1/liveClass/create.controller";
import { getLiveClassesForStudent } from "@/controllers/v1/liveClass";

const router = Router();

// Teachers can create a live class
router.post(
  "/",
  //  authMiddleware, checkRole(Role.TEACHER),
  createLiveClass
);

// Students can see their upcoming classes
router.get(
  "/student",
  authMiddleware,
  checkRole(Role.STUDENT),
  getLiveClassesForStudent
);

export default router;
