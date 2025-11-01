import { Router } from "express";
import * as communityController from "@/controllers/v1/community";
import authMiddleware from "@/middlewares/auth.middleware";
import Validate from "@/validators/Validate";
import { sendMessageValidator } from "@/validators/v1/community/sendMessage.validator";
import { getMessagesValidator } from "@/validators/v1/community/getMessages.validator";

const router = Router();

// Send message to community
router.post(
  "/",
  authMiddleware,
  sendMessageValidator,
  Validate,
  communityController.sendMessage
);

// Get messages from community
router.get(
  "/:teacherSubjectId",
  authMiddleware,
  getMessagesValidator,
  Validate,
  communityController.getMessages
);

export default router;
