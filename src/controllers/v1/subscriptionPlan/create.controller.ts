import { Request, Response } from "express";

import { subscriptionPlan } from "@/models/subscriptions";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const create = async (req: Request, res: Response) => {
  try {
    const { name, description, durationInDays, price, status } = req.body;

    if (!name || !durationInDays || !price) {
      throw new ApiError({
        status: 400,
        message: "Name, durationInDays, and price are required.",
      });
    }

    const plan = await subscriptionPlan.create({
      name,
      description,
      durationInDays,
      price,
      status: status || "active",
    });

    return new ApiResponse({
      status: 201,
      message: "Subscription plan created successfully",
      data: plan,
    }).send(res);
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.status).json({ message: error.message });
    }
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export default create;
