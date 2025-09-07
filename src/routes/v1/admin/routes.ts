import { Router } from "express";
import getPendingTeachersController from "@/controllers/v1/admin/getPendingTeachersController";
import approveTeacherController from "@/controllers/v1/admin/approveTeacherController";
import rejectTeacherController from "@/controllers/v1/admin/rejectTeacherController";
import getTeacherByIdController from "@/controllers/v1/admin/getTeacherByIdController";
import authMiddleware from "@/middlewares/auth.middleware";
import { Role } from "@/enums";
import checkRole from "@/middlewares/checkRole.middleware";

const router = Router();

router.use(authMiddleware, checkRole(Role.ADMIN));

router.get("/teachers/pending", getPendingTeachersController);
router.get("/teachers/:teacherId", getTeacherByIdController);
router.put("/teachers/:teacherId/approve", approveTeacherController);
router.put("/teachers/:teacherId/reject", rejectTeacherController);

export default router;
