// src/routes/messageRoutes.ts

import { getMessages, sendMessage } from "@/controllers/v1/message";
import { Router } from "express";

const router = Router();

router.get("/:subscriptionId", sendMessage);
router.post("/:subscriptionId", getMessages);

export default router;
