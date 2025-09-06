import {
  createLiveClass,
  deleteLiveClass,
  getAllLiveClasses,
  getStudentLiveClasses,
  getTeacherLiveClasses,
} from "@/controllers/v1/liveClass";
import { updateLiveClass } from "@/controllers/v1/liveClass/update.controller";
import { Role } from "@/enums";
import authMiddleware from "@/middlewares/auth.middleware";
import checkRole from "@/middlewares/checkRole.middleware";
import {
  createLiveClassValidation,
  deleteLiveClassValidator,
  getAllLiveClassesValidation,
  updateLiveClassValidator,
} from "@/validators/v1/class";

import { Router } from "express";
import validate from "@/validators/Validate";

const router = Router();

router.post(
  "/teacher",
  authMiddleware,
  checkRole(Role.TEACHER),
  createLiveClassValidation,
  validate,
  createLiveClass
);

router.get(
  "/admin",
  authMiddleware,
  checkRole(Role.ADMIN),
  getAllLiveClassesValidation,
  validate,
  getAllLiveClasses
);

router.get(
  "/teacher",
  authMiddleware,
  checkRole(Role.TEACHER),
  getAllLiveClassesValidation,
  validate,
  getTeacherLiveClasses
);

router.get(
  "/student",
  authMiddleware,
  checkRole(Role.STUDENT),
  getAllLiveClassesValidation,
  validate,
  getStudentLiveClasses
);

router.delete(
  "/:id",
  authMiddleware,
  checkRole(Role.ADMIN),
  deleteLiveClassValidator,
  validate,
  deleteLiveClass
);

router.put(
  "/:id",
  authMiddleware,
  checkRole(Role.ADMIN),
  updateLiveClassValidator,
  validate,
  updateLiveClass
);

export default router;
