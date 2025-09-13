import { Router } from "express";
const router = Router();

import authRoutes from "./auth/routes";
import userRoutes from "./user/routes";
import subjectRoutes from "./subject/routes";
import gradeRoutes from "./grade/routes";
import gradeSubjectRoutes from "./gradeSubject/routes";
import StudentRoutes from "./students/routes";
import TeacherRoutes from "./teachers/routes";
import teacherSubjectRoutes from "./teacherSubject/routes";
import subscriptionRoutes from "./subscription/routes";
import payment from "./payment/routes";
import liveClassRoutes from "./liveClass/routes";
import adminRoutes from "./admin/routes";
import blogRoutes from "./blog/routes";
import reviewRoutes from "./review/routes";

router.use("/auth", authRoutes);

router.use("/users", userRoutes);

router.use("/subjects", subjectRoutes);
router.use("/gradeSubjects", gradeSubjectRoutes);
router.use("/grades", gradeRoutes);
router.use("/students", StudentRoutes);
router.use("/teachers", TeacherRoutes);
router.use("/teacherSubjects", teacherSubjectRoutes);
router.use("/subscriptions", subscriptionRoutes);
router.use("/payments", payment);
router.use("/liveclasses", liveClassRoutes);
router.use("/blogs",blogRoutes);
router.use("/reviews",reviewRoutes);

router.use("/admin", adminRoutes);


export default router;
