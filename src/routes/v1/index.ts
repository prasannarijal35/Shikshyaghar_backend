import { Router } from "express";
const router = Router();

import subjectRoutes from "./subject/route";
import gradeRoutes from "./grade/route";
import gradeSubjectRoutes from "./gradeSubject/route";
import subscriptionPlanRoutes from "./subscriptionPlans/route";

router.use("/subject", subjectRoutes);
router.use("/gradeSubject", gradeSubjectRoutes);
router.use("/grade", gradeRoutes);

import StudentRoutes from "./students/routes";
import TeacherRoutes from "./teachers/routes";
import UserRoutes from "./users/routes";

router.use("/students", StudentRoutes);
router.use("/teachers", TeacherRoutes);
router.use("/users", UserRoutes);

router.use("/subscriptionPlans", subscriptionPlanRoutes);

export default router;
