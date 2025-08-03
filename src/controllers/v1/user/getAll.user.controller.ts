import { Request, Response, NextFunction } from "express";
import ApiResponse from "@/utils/apiResponse";
import { User } from "@/models";

const getAllUsersController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const users = await User.findAll();
    new ApiResponse({
      status: 200,
      data: users,
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default getAllUsersController;
