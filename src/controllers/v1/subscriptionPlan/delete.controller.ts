import { Request, Response } from "express";
import { subscriptionPlan } from "@/models/subscriptions";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const remove = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      throw new ApiError({
        status: 400,
        message: "Subscription plan ID is required.",
      });
    }

    const plan = await subscriptionPlan.findByPk(id);

    if (!plan) {
      throw new ApiError({
        status: 404,
        message: "Subscription plan not found.",
      });
    }

    await plan.destroy();

    new ApiResponse({
      status: 200,
      message: "Subscription plan deleted successfully",
    }).send(res);
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.status).json({ message: error.message });
    }
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export default remove;
