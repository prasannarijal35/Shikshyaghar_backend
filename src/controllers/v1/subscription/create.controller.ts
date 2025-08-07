import { Request, Response } from "express";
import { Subscription } from "@/models";
import { SubscriptionStatus } from "@/enums";
const createSubscription = async (req: Request, res: Response) => {
  try {
    const { studentId, teacherSubjectId, startDate, duration } = req.body;

    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(start.getDate() + Number(duration));

    const subscription = await Subscription.create({
      studentId,
      teacherSubjectId,
      startDate: start,
      endDate: end,
      duration,
      status: SubscriptionStatus.ACTIVE,
    });

    return res.status(201).json({
      message: "Subscription created successfully",
      subscription,
    });
  } catch (error) {
    console.error("Create subscription error:", error);
    return res.status(500).json({ message: "Server error", error });
  }
};
export default createSubscription;
