// src/controllers/v1/message.ts
import { Request, Response } from "express";
import Message from "@/models/Message.model";
import { checkSubscription } from "@/utils";
import { Subscription } from "@/models";
import { SubscriptionStatus } from "@/enums";

// Send a message
export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { senderId, receiverId, message, senderRole } = req.body;
    // senderRole: "STUDENT" | "TEACHER"

    let subscription;

    if (senderRole === "STUDENT") {
      // Check subscription only for student
      subscription = await checkSubscription(senderId, receiverId);
      if (!subscription) {
        return res.status(403).json({
          message:
            "You do not have an active subscription with this teacher. Please subscribe first.",
        });
      }
    } else if (senderRole === "TEACHER") {
      // For teacher, check if student has active subscription
      subscription = await Subscription.findOne({
        where: { studentId: receiverId, status: SubscriptionStatus.ACTIVE },
        include: [
          {
            association: "teacherSubject",
            where: { teacherId: senderId },
          },
        ],
      });
      if (!subscription) {
        return res.status(403).json({
          message:
            "You can only message students who have an active subscription with you.",
        });
      }
    }

    const newMsg = await Message.create({
      senderId,
      receiverId,
      subscriptionId: subscription!.id,
      message,
    });

    req.app
      .get("io")
      .to(`user_${receiverId}`)
      .emit("newPrivateMessage", newMsg);

    return res.status(201).json({
      message: "Message sent successfully",
      data: newMsg,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error sending message", error });
  }
};

// Get chat history
export const getMessages = async (req: Request, res: Response) => {
  try {
    const { subscriptionId } = req.params;

    const messages = await Message.findAll({
      where: { subscriptionId: Number(subscriptionId) },
      order: [["createdAt", "ASC"]],
      include: [
        {
          model: Message.associations.sender.target,
          attributes: ["id", "fullName", "profilePicture"],
        },
        {
          model: Message.associations.receiver.target,
          attributes: ["id", "fullName", "profilePicture"],
        },
      ],
    });

    return res.status(200).json({
      message: "Messages retrieved successfully",
      data: messages,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching messages", error });
  }
};
