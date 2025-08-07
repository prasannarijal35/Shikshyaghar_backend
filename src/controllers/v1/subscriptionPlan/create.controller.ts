import { Request, Response } from "express";
import { Subscription } from "@/models";

export const createSubscription = async (req: Request, res: Response) => {
  try {
    const { studentId, teacherSubjectId, startDate, duration } = req.body;

    // Basic validation
    if (!studentId || !teacherSubjectId || !startDate || !duration) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Calculate endDate based on startDate + duration (days)
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(start.getDate() + Number(duration));

    const subscription = await Subscription.create({
      studentId,
      teacherSubjectId,
      startDate: start,
      endDate: end,
      duration,
      status: "active",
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
