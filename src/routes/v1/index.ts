import { Router } from "express";
const router: Router = Router();

import StudentRoutes from "./students/routes";
import TeacherRoutes from "./teachers/routes";
import UserRoutes from "./users/routes";

router.use("/students", StudentRoutes);
router.use("/teachers", TeacherRoutes);
router.use("/users", UserRoutes);

export default router;
