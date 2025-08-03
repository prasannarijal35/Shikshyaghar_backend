import { Request, Response, NextFunction } from "express";
import { User } from "@/models";
import ApiResponse from "@/utils/apiResponse";
import ApiError from "@/utils/apiError";

const deleteUserController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      throw new ApiError({ status: 404, message: "User not found" });
    }

    await user.destroy();

    new ApiResponse({
      message: "User deleted successfully",
    }).send(res);
  } catch (error) {
    next(error);
  }
};

export default deleteUserController;
