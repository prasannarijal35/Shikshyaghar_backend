import { Request, Response } from "express";

import { subscriptionPlan } from "@/models/subscriptions";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const update = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { name, description, durationInDays, price, status } = req.body;

    if (!id || isNaN(id) || id <= 0) {
      throw new ApiError({
        status: 400,
        message: "Valid subscription plan ID is required.",
      });
    }

    if (!name || !durationInDays || !price) {
      throw new ApiError({
        status: 400,
        message: "Name, durationInDays, and price are required.",
      });
    }

    const plan = await subscriptionPlan.findByPk(id);
    if (!plan) {
      throw new ApiError({
        status: 404,
        message: "Subscription plan not found.",
      });
    }

    await plan.update({
      name,
      description,
      durationInDays,
      price,
      status: status || plan.status,
    });

    new ApiResponse({
      status: 200,
      message: "Subscription plan updated successfully",
      data: plan,
    }).send(res);
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.status).json({ message: error.message });
    }
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export default update;
