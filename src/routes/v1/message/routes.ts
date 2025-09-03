// src/routes/messageRoutes.ts
import { getMessages } from "@/controllers/v1/message";
import { Router } from "express";

const router = Router();

router.get("/:subscriptionId", getMessages);

export default router;
