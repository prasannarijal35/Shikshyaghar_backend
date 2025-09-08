import { Router } from "express";
import getPendingTeachersController from "@/controllers/v1/admin/teachers/getPendingTeachersController";
import getAllTeachersController from "@/controllers/v1/admin/teachers/getAllTeachersController";
import approveTeacherController from "@/controllers/v1/admin/teachers/approveTeacherController";
import rejectTeacherController from "@/controllers/v1/admin/rejectTeacherController";
import getTeacherByIdController from "@/controllers/v1/admin/teachers/getTeacherByIdController";
import authMiddleware from "@/middlewares/auth.middleware";
import { Role } from "@/enums";
import checkRole from "@/middlewares/checkRole.middleware";
import deleteTeacherController from "@/controllers/v1/admin/teachers/deleteTeachercontroller";
import getAllStudentsController from "@/controllers/v1/admin/students/getAllStudentsController";
import { deleteStudentController } from "@/controllers/v1/admin/students";

const router = Router();

router.use(authMiddleware, checkRole(Role.ADMIN));

// Pending teachers
router.get("/teachers/pending", getPendingTeachersController);

// All teachers
router.get("/teachers", getAllTeachersController);

// Individual teacher
router.get("/teachers/:teacherId", getTeacherByIdController);

// Approve / Reject
router.put("/teachers/:teacherId/approve", approveTeacherController);
router.put("/teachers/:teacherId/reject", rejectTeacherController);
router.delete("/teachers/:teacherId", deleteTeacherController);

router.get("/students", getAllStudentsController);
router.delete("/students/:id", deleteStudentController);
export default router;
