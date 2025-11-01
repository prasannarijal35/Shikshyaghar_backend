// src/routes/v1/message/routes.ts

import { Router } from "express";
import * as messageController from "@/controllers/v1/message";
import authMiddleware from "@/middlewares/auth.middleware";
import Validate from "@/validators/Validate";
import { sendMessageValidator } from "@/validators/v1/message/sendMessage.validator";
import { getMessagesValidator } from "@/validators/v1/message/getMessages.validator";
import { markAsReadValidator } from "@/validators/v1/message/markAsRead.validator";

const router = Router();

// All message routes require authentication
router.use(authMiddleware);

// Get all conversations for current user
router.get("/conversations", messageController.getConversations);

// Send a message to another user
router.post("/", sendMessageValidator, Validate, messageController.sendMessage);

// Get messages between current user and another user
router.get(
  "/:userId",
  getMessagesValidator,
  Validate,
  messageController.getMessages
);

// Mark messages as read
router.post(
  "/mark-read",
  markAsReadValidator,
  Validate,
  messageController.markAsRead
);

export default router;
