import { Router } from "express";
const router = Router();
import subjectRoutes from "./subject/route";
import gradeRoutes from "./grade/route";
import gradeSubjectRoutes from "./gradeSubject/route";
router.use("/subject", subjectRoutes);
router.use("/gradeSubject", gradeSubjectRoutes);
router.use("/grade", gradeRoutes);

export default router;
