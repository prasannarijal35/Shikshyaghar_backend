// src/controllers/messageController.ts
import { Request, Response } from "express";
import { Message, Subscription } from "@/models";

const getMessages = async (req: Request, res: Response) => {
  const { subscriptionId } = req.params;
  try {
    const subscription = await Subscription.findByPk(subscriptionId);
    if (!subscription)
      return res.status(404).json({ error: "Subscription not found" });

    const messages = await Message.findAll({
      where: { subscriptionId },
      order: [["createdAt", "ASC"]],
    });

    return res.json(messages);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};
export default getMessages;
