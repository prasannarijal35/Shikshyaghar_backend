import { Request, Response } from "express";

import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { Subscription } from "@/models";

const getAll = async (req: Request, res: Response) => {
  try {
    const plans = await Subscription.findAll();

    new ApiResponse({
      status: 200,
      message: "Subscription plans retrieved successfully",
      data: plans,
    }).send(res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export default getAll;
