import { Request, Response } from "express";
import { Subscription } from "@/models";
import { ApiResponse, ApiError } from "@/utils";

const createSubscription = async (req: Request, res: Response) => {
  try {
    const student = req.user;
    const { teacherSubjectId, duration } = req.body;

    if (!student || !teacherSubjectId || !duration) {
      throw new ApiError({ status: 400, message: "Missing required fields" });
    }

    const subscription = await Subscription.create({
      studentId: student.id,
      teacherSubjectId,
      duration,
    });

    new ApiResponse({
      status: 201,
      data: subscription,
      message: "Subscription created successfully",
    }).send(res);
  } catch (error) {
    console.error("Create Subscription Error:", error);
    throw new ApiError({
      status: 500,
      message: "Failed to create subscription",
    });
  }
};

export default createSubscription;
