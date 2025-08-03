import { Request, Response, NextFunction } from "express";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";
import { User } from "@/models";

const createUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.create(req.body);
    new ApiResponse({
      status: 201,
      message: "User created successfully",
      data: user,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default createUserController;
