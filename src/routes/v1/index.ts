import { Router } from "express";
const router = Router();

import subjectRoutes from "./subject/routes";
import gradeRoutes from "./grade/routes";
import gradeSubjectRoutes from "./gradeSubject/routes";

import StudentRoutes from "./students/routes";
import TeacherRoutes from "./teachers/routes";
import UserRoutes from "./users/routes";
import teacherSubjectRoutes from "./teacherSubject/routes";
import subscriptionRoutes from "./subscription/routes";
import payment from "./payment/routes";
import liveClassRoutes from "./liveClass/routes";

router.use("/subjects", subjectRoutes);
router.use("/gradeSubjects", gradeSubjectRoutes);
router.use("/grades", gradeRoutes);
router.use("/students", StudentRoutes);
router.use("/teachers", TeacherRoutes);
router.use("/users", UserRoutes);

router.use("/teacherSubject", teacherSubjectRoutes);
router.use("/subscriptions", subscriptionRoutes);
router.use("/payments", payment);
router.use("/liveclass", liveClassRoutes);

export default router;
